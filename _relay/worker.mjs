import { DurableObject } from "cloudflare:workers";
export default {
 async fetch(req,env){
   const url=new URL(req.url);
   const code=url.pathname.match(/^\/relay\/([1-9]\d{5})$/)?.[1];
   if(!code)return new Response('Not found',{status:404});
   if(env.RELAY_ENABLED!=='yes')return new Response('Offline',{status:503});
   const local=env.TEST_LOCAL==='yes' && url.host==='127.0.0.1:18253';
   const allowedOrigin=local?url.origin:'https://midascbg.github.io';
   if((!local && url.protocol!=='https:')||req.method!=='GET'||req.headers.get('Origin')!==allowedOrigin||
      req.headers.get('Upgrade')?.toLowerCase()!=='websocket')return new Response(null,{status:403});
   const ip=req.headers.get('CF-Connecting-IP')||'local';
   if(!(await env.ATTEMPTS.limit({key:'album:'+ip})).success)
     return new Response(null,{status:429});
   const id=env.ROOMS.idFromName(code);
   return env.ROOMS.get(id).fetch(req);
 }
};
function peer(ws){
 return {
  read:()=>ws.deserializeAttachment()||{},
  write:x=>ws.serializeAttachment(x),
  send:m=>ws.send(m),
  live:()=>ws.readyState===1,
  end:()=>ws.close(1000,'Done')
 };
}
export class Room extends DurableObject {
 async fetch(){
   if(this.ctx.getWebSockets().length>=65)return new Response(null,{status:429});
   const [client,server]=Object.values(new WebSocketPair());
   this.ctx.acceptWebSocket(server);
   server.serializeAttachment({expiry:Date.now()+12000});
   await this.schedule();
   return new Response(null,{status:101,webSocket:client});
 }
 list(){return this.ctx.getWebSockets().map(peer)}
 async schedule(){
   const times=this.list().filter(p=>p.live()).map(p=>p.read().expiry||p.read().until).filter(Boolean);
   if(!times.length)return;
   const due=Math.min(...times);
   const old=await this.ctx.storage.getAlarm();
   if(old===null||old>due)await this.ctx.storage.setAlarm(due);
 }
 async webSocketMessage(ws,message){
   const p=peer(ws);
   try{
     const state=p.read();
     if((state.expiry&&state.expiry<=Date.now())||(!state.role&&typeof message!=='string'))return p.end();
     relay(()=>this.list(),p,message);
   }catch{p.end()}
 }
 webSocketClose(ws){
   if(ws.readyState<2)ws.close(1000,'Done');
   const remaining=()=>this.ctx.getWebSockets().filter(x=>x!==ws).map(peer);
   if(peer(ws).read().role==='host'){
     for(const p of remaining())if(p.live())p.end();
   }else if(remaining().some(p=>p.live()&&p.read().role==='host')){
     relay(remaining,peer(ws),null);
   }
 }
 webSocketError(ws){this.webSocketClose(ws)}
 async alarm(){
   const now=Date.now();
   for(const p of this.list())if(p.live()&&p.read().expiry<=now)p.end();
   if(this.list().some(p=>p.live()&&p.read().role==='host'))relay(()=>this.list(),null,null,now);
   await this.schedule();
 }
}

// Same message protocol for the loopback test server and the optional Worker.
// Only connection identifiers, queue state and a public key are attached to sockets.
function relay(peers,s,packet,now=Date.now()){
  const all=()=>peers().filter(p=>p.live());
  const host=()=>all().find(p=>p.read().role==='host');
  const tell=(p,a)=>p.send(JSON.stringify(a));
  function end(p,error){if(error)tell(p,{error});p.end()}
  function advance(){
    const h=host();
    if(!h || h.read().until<=now){
      for(const p of all())end(p,'closed');
      return;
    }
    if(all().some(p=>p.read().role==='sending'||p.read().role==='sent'))return;
    const next=all().find(p=>p.read().role==='wait');
    if(next){
      next.write({...next.read(),role:'sending',expiry:Math.min(next.read().expiry,now+45000)});
      tell(next,{key:h.read().key});
    }
  }
  if(packet===null){advance();return}
  const state=s.read();
  const obj=typeof packet==='string'&&packet.length<1500?JSON.parse(packet):{};
  if(!state.role){
    if(obj.action==='create'){
      if(host())return end(s,'taken');
      if(typeof obj.key!=='string'||!/^[A-Za-z0-9+/=]{380,460}$/.test(obj.key))return end(s,'invalid');
      const until=now+3600000;
      s.write({role:'host',key:obj.key,until});
      tell(s,{until,now});return;
    }
    if(obj.action!=='submit'||!host())return end(s,'closed');
    if(all().length>65)return end(s,'busy');
    s.write({role:'wait',expiry:now+115000,id:crypto.randomUUID()});
    advance();return;
  }
  if(!host()||host().read().until<=now)return advance();
  if(state.role==='host'){
    if(obj.action==='close'){for(const p of all())end(p,'closed');return}
    const source=all().find(p=>p.read().role==='sent'&&p.read().id===obj.id);
    if(source){
      source.write({role:'done'});
      tell(source,{receipt:typeof obj.receipt==='string'?obj.receipt:'',error:obj.error==='conflict'?'conflict':obj.error?'failed':undefined});
      source.end();
    }
    advance();return;
  }
  if(state.role!=='sending'||typeof packet==='string'||packet.byteLength<290||packet.byteLength>20*1024*1024)return end(s,'invalid');
  s.write({...state,role:'sent',expiry:Math.min(state.expiry,now+30000)});
  const binary=new Uint8Array(36+packet.byteLength);
  binary.set(new TextEncoder().encode(state.id));
  binary.set(new Uint8Array(packet),36);
  host().send(binary);
}
