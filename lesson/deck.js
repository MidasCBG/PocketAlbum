'use strict';
const sections=[
 [1,'오늘 만들 작품과 준비물'],[4,'CD 크기와 도안 이해하기'],[9,'포켓앨범으로 디자인하기'],
 [13,'작품 제출과 인쇄'],[15,'CD 키링 조립하기'],[16,'NFC 태그 기록하기'],[23,'작품 완성과 감상'],[24,'교사용 자료']
];
const files={
  "sizes": "sizes-9ca0593d15.webp",
  "example": "example-f3191e3f34.webp",
  "mini": "mini-d05987d0aa.webp",
  "template": "template-7026eb162a.webp",
  "home": "home-e7f0fa8f58.webp",
  "design": "design-c3354e4734.webp",
  "canvas": "canvas-4b11fbb173.webp",
  "tools": "tools-84ee634b05.webp",
  "submit": "submit-fc444fe846.webp",
  "print": "print-688dcbe061.webp",
  "nfc": "nfc-2297b8751c.webp",
  "site": "site-e4759d2804.png",
  "apple": "apple-599b02610f.png",
  "android": "android-032ef944e5.png"
};
const urls={
 site:'https://midascbg.github.io/PocketAlbum/',
 android:'https://play.google.com/store/apps/details?id=com.wakdev.wdnfc&hl=ko',
 apple:'https://apps.apple.com/kr/app/nfc-tools/id1252962749',
 tools:'https://www.wakdev.com/en/knowledge-base/how-to-guides/how-to-write-a-link-url-on-an-nfc-chip.html'
};
const link=(url,label)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+label+' ↗</a>';
const img=(id,alt)=>'<button class="pic '+id+'" data-zoom aria-label="'+alt+' 확대"><img src="./'+files[id]+'" alt="'+alt+'"><span aria-hidden="true">＋</span></button>';
const rows=(...list)=>'<ol>'+list.map(([t,d])=>'<li><b>'+t+'</b>'+d+'</li>').join('')+'</ol>';
const duo=(a,b)=>'<div class="duo">'+a+b+'</div>';
const cards=(...list)=>'<div class="cards">'+list.map(([t,d,visual],i)=>'<section>'+(visual||'<i>'+('0'+(i+1))+'</i>')+'<b>'+t+'</b>'+d+'</section>').join('')+'</div>';
const qr=(id,text)=>'<div class="qr">'+img(id,text+' QR 코드')+link(urls[id],text)+'</div>';
const disc='<div class="disc"><em></em></div>';
const cover='<div class="sleeve"><div class="sun"></div><strong>MY DAYS</strong></div>';
const front='<div class="fold"><div>A<small>안쪽 그림</small></div><div>B<small>겉표지</small></div></div>';
const back=(mini=false)=>'<div class="fold back '+(mini?'tiny':'')+'"><div></div><div>②<small>뒷면 중심</small></div><div></div><div></div>'+(mini?'':'<div></div>')+'</div>';
const diagram=html=>'<button class="diagram" data-zoom aria-label="도안 확대">'+html+'</button>';
const phone=(top,action)=>'<div class="phone"><small>'+top+'</small><strong>'+action+'</strong></div>';
const appIcon=img('nfc','NFC Tools 앱 아이콘');
const slides=[
 ['나를 담은 작은 CD','좋아하는 음악과 이미지로 나만의 NFC 키링을 만들어요.',
 '<div class="art" aria-hidden="true">'+cover+disc+'</div>'],
 ['내 키링에서는 어떤 음악이 들릴까요?','친구에게 들려주고 싶은 음악 한 곡을 떠올려 보세요.',
 duo(img('example','손바닥 위에 놓인 완성 키링 두 개'),rows(['나만의 앨범 만들기','음악의 느낌을 CD와 앞뒤 표지에 담아요.'],['음악 링크 연결하기','스마트폰을 키링에 가까이 대고 알림을 눌러 음악을 열어요.'])),
 'NFC 태그에는 음악을 들을 수 있는 인터넷 주소(URL)를 기록해요.'],
 ['준비물을 확인해요','음악 한 곡과 앨범에 넣을 그림이나 사진 세 장을 골라요.',
 cards(['내가 고를 것','음악 공유 링크<br>직접 만들었거나 사용해도 되는 그림과 사진'],['책상 위에 놓을 것','투명 CD 케이스와 CD판<br>NFC 태그 스티커<br>인쇄한 도안과 가위'],['함께 쓸 것','선생님 컴퓨터와 프린터<br>NFC 읽기·쓰기가 되는 스마트폰과 NFC Tools 앱']),
 '키링 하나에 케이스와 NFC 태그가 하나씩 필요해요. '+link('../#supplies','재료 구입처')],
 ['내 키링은 어떤 크기인가요?','실제 케이스와 같은 종류를 포켓앨범에서 골라요.',
 duo(img('sizes','미니와 초미니 케이스 크기 비교'),rows(['미니 CD','케이스 53 × 44.6 mm<br>CD 지름 38 mm'],['초미니 CD','케이스 35 × 31 mm<br>CD 지름 25 mm'])),
 '종류에 따라 도안 크기가 달라져요. 인쇄하기 전에 한 번 더 확인해요.'],
 ['도안 세 개는 어디에 들어갈까요?','도안을 눌러 자르는 선과 접는 선을 살펴보세요.',
 duo(img('template','미니 CD와 앞면, 뒷면 도안'),rows(['CD','동그란 CD판 위에 붙여요.'],['커버 앞면','여닫는 뚜껑 안에 끼워요.'],['커버 뒷면','케이스 바닥에 끼워요.'])),
 '빨간 실선을 따라 자르고 회색 점선을 따라 접어요.'],
 ['앞면에는 두 가지 그림이 보여요','가운데 점선을 따라 접었을 때 두 그림이 바깥을 향하도록 해요.',
 duo(diagram(front+'<small>미니 한 칸 41.5 mm · 초미니 한 칸 27.5 mm</small>'),rows(['A　뚜껑을 열면','음악을 들을 친구에게 전하고 싶은 메시지나 그림을 넣어요.'],['B　뚜껑을 닫으면','앨범 제목과 대표 사진이 보이도록 꾸며요.'])),
 '종이에 A와 B를 써서 먼저 접어 보세요. 실제 케이스에 맞게 방향을 정해요.'],
 ['뒷면 그림은 가운데에 놓아요','좁은 칸에는 접어도 어색하지 않은 색이나 무늬를 넣어요.',
 duo(diagram(back()+'<small>미니 CD　69 × 37 mm</small>'),diagram(back(true)+'<small>초미니 CD　41 × 24 mm</small>')),
 '왼쪽부터 미니는 5 · 49 · 5 · 5 · 5 mm, 초미니는 3 · 32 · 3 · 3 mm로 나뉘어요.'],
 ['케이스에 종이부터 끼워 봐요','스티커를 붙이기 전에 종이의 위아래와 앞뒤를 살펴봐요.',
 cards(['뚜껑을 닫으면','B가 바깥으로 보여요.','<div class="case">B</div>'],['뚜껑을 열면','A와 CD가 보여요.','<div class="case open">A '+disc+'</div>'],['뒤집어 보면','②의 그림이 똑바로 보여요.','<div class="case flipped">②</div>']),
 '제품마다 종이를 끼우는 방향이 다를 수 있어요. 실제 케이스로 확인해요.'],
 ['포켓앨범을 열어요','QR 코드를 스캔하거나 아래 주소를 열고 ‘나만의 CD 만들기’를 눌러요.',
 duo(img('home','포켓앨범 첫 화면'),qr('site','midascbg.github.io/PocketAlbum/')),
 '로그인 없이 시작해요. '+link('../#design','나만의 CD 만들기')],
 ['키링 종류와 디자인 영역을 골라요','왼쪽 메뉴에서 실제 키링과 같은 크기를 먼저 선택해요.',
 duo(img('design','키링 유형과 디자인 영역 선택 화면'),rows(['키링 유형','미니 CD 또는 초미니 CD를 골라요.'],['디자인 영역','CD부터 시작해서 커버 앞면과 뒷면 순으로 꾸며요.'])),
 '처음이라면 작업을 시작하기 전에 ‘예시 디자인’으로 연습해 보세요.'],
 ['그림을 넣고 위치를 맞춰요','‘이미지 넣기’를 누르고 그림을 끌어서 움직여요.',
 duo('<div class="pair">'+img('canvas','CD 이미지 편집 화면')+img('tools','크기와 회전 조절 도구')+'</div>',rows(['크기와 회전','조절 막대를 움직여 그림을 맞춰요. 다른 사진을 쓰려면 ‘이미지 교체’를 눌러요.'],['디자인 확정','얼굴이나 글자가 원 밖이나 가운데 구멍에 잘리지 않았는지 확인해요.'])),
 '그림이 마음에 들면 ‘디자인 확정’을 눌러요.'],
 ['앞면과 뒷면도 완성해요','두 커버에도 이미지를 넣고 점선을 살펴봐요.',
 duo(diagram(front+'<small>앞면 · 제목은 접는 선에서 떨어뜨려요.</small>'),diagram(back()+'<small>뒷면 · 중요한 그림은 가운데에 놓아요.</small>')),
 'CD와 커버 앞면, 뒷면에서 각각 ‘디자인 확정’을 눌러 3/3이 되었는지 확인해요.'],
 ['완성한 도안을 선생님께 보내요','번호와 이름, 완성한 도안이 선생님께 전송돼요.',
 duo(img('submit','번호와 이름 및 수합 코드를 넣는 화면'),rows(['번호와 이름 입력','1번은 1 또는 01로 적어도 돼요.'],['수합 코드 입력','사진 속 예시 대신 선생님이 알려 주신 여섯 자리를 입력해요.'],['제출','‘제출 완료’가 표시될 때까지 기다려요.'])),
 '보내기 어려울 때는 PNG로 저장해서 선생님께 전달해요.'],
 ['실제 크기로 모아서 인쇄해요','선생님은 ‘모아서 인쇄하기’에서 ‘수합방 만들기’를 눌러 주세요.',
 duo(img('print','작품을 모은 A4 인쇄 미리보기'),rows(['코드 보여 주기','여섯 자리 코드를 눌러 확대해요. 수합하는 동안 이 탭을 열어 두세요.'],['바로 인쇄','작품을 선택하고 A4, 실제 크기 100%로 인쇄해요. ‘용지에 맞춤’은 꺼 주세요.'],['다른 기기에서 인쇄','A4 PDF나 PNG로 저장하세요.'])),
 '첫 장의 CD 지름을 자로 재어 미니 38 mm, 초미니 25 mm인지 확인하세요.'],
 ['자르고 접고 케이스에 넣어요','먼저 모양을 맞춰 보고, NFC 태그를 붙인 뒤 조립을 마무리해요.',
 cards(['자르기','빨간 실선을 따라 세 도안을 오려요.'],['접기','회색 점선을 따라 접고 그림 방향을 확인해요.'],['끼우기','앞면은 뚜껑에, 뒷면은 바닥에 넣고 CD판을 끼워 봐요.'],['확인하기','뚜껑이 잘 닫히고 그림이 바르게 보이나요?']),
 '억지로 끼우지 않아요. 가운데 구멍을 뚫거나 케이스를 분리할 때는 선생님과 함께해요.'],
 ['NFC 스티커는 어디에 붙일까요?','CD판 뒷면에 붙이는 예시예요. 아직 보호지는 떼지 마세요.',
 cards(['CD판 앞면','인쇄한 둥근 그림이 보여요.',disc],['CD판 뒷면','태그와 CD판의 구멍을 맞춰 봐요.','<div class="tag"></div>'],['케이스 안','그림이 위를 향하도록 CD판을 끼워 봐요.','<div class="case">'+disc+'</div>']),
 '스티커의 크기와 두께가 맞는지, 케이스 안에서도 잘 읽히는지 먼저 시험해요.'],
 ['음악 링크를 기록하는 순서','스마트폰과 NFC 스티커를 준비하고 네 단계를 살펴봐요.',
 cards(['링크 복사','내가 고른 음악의 공유 주소를 복사해요.'],['주소 입력','NFC Tools의 쓰기 메뉴에서 URL을 추가해요.'],['태그에 쓰기','쓰기를 누르고 휴대폰을 태그 가까이에 대요.'],['시험하기','태그를 다시 읽고 원하는 음악이 열리는지 확인해요.']),
 '태그를 다시 쓸 수 있도록 잠금 기능은 사용하지 않아요.'],
 ['NFC Tools 앱을 준비해요','학교와 보호자의 안내에 따라 내 스마트폰에 맞는 앱을 설치해요.',
 '<div class="apps">'+appIcon+qr('android','안드로이드 · Google Play')+qr('apple','아이폰 · App Store')+'</div>',
 '안드로이드는 설정에서 NFC를 켜요. NFC를 쓸 수 없으면 선생님 기기로 실습해요.'],
 ['음악 링크를 복사하고 쓰기를 열어요','친구도 열 수 있는 음악이나 영상의 공개 링크를 골라요.',
 cards(['공유 링크 복사','음악 페이지에서 공유 버튼을 눌러요.',phone('공유','링크 복사')],['쓰기 선택','NFC Tools에서 쓰기 탭을 열어요.',phone('NFC Tools','Write　쓰기')],['레코드 추가','목록에서 주소 항목을 골라요.',phone('Add a record','URL / URI')]),
 '앱 화면을 간단히 그린 예시예요. 버전과 언어에 따라 메뉴 이름이 다를 수 있어요.'],
 ['주소를 넣고 태그에 기록해요','복사한 음악 주소를 붙여 넣고 처음부터 끝까지 확인해요.',
 cards(['주소 확인','https://가 두 번 들어가지 않았는지 확인해요.',phone('URL / URI','OK　확인')],['쓰기 실행','등록한 링크를 확인한 뒤 쓰기를 눌러요.',phone('URL / URI　✓','Write　쓰기')],['태그 가까이 대기','기록 완료 알림이 나올 때까지 움직이지 않아요.',phone('NFC 태그','기록 완료 ✓')]),
 '아이폰은 윗부분, 안드로이드는 뒷면에서 태그가 읽히는 위치를 찾아보세요.'],
 ['원하는 음악이 열리나요?','보호지를 떼기 전 한 번, 조립을 마친 뒤 한 번 더 시험해요.',
 duo(rows(['주소 읽기','NFC Tools의 읽기(Read)로 기록한 주소를 확인해요.'],['링크 열기','태그를 다시 대고 나타난 알림을 눌러 음악 페이지를 열어요.']),'<section class="note"><b>잘 안 된다면</b>① NFC가 켜져 있는지 확인해요.<br>② 휴대폰 케이스를 빼고 위치를 바꿔요.<br>③ 주소와 쓰기 결과를 확인해요.<br>④ 다른 태그나 선생님 기기로 시험해요.</section>'),
 '링크를 열려면 인터넷이 필요해요. 음악이 바로 나오지 않으면 재생 버튼을 눌러요.'],
 ['이제 NFC 스티커를 붙여요','링크가 제대로 열렸다면 CD판을 꺼내 뒷면에 붙여요.',
 cards(['위치 맞추기','보호지를 떼기 전에 구멍과 가장자리를 맞춰요.'],['보호지 떼기','접착면에 손이 닿지 않게 가장자리부터 떼어 내요.'],['붙이기','CD판 뒷면에 맞춰 가볍게 눌러 붙여요.'],['다시 읽기','CD판을 넣고 뚜껑을 닫은 뒤 스마트폰으로 읽어요.']),
 '태그의 안테나를 자르거나 구부리지 않아요. 크기가 맞지 않으면 선생님께 알려 주세요.'],
 ['나만의 포켓앨범 완성!','친구에게 앨범을 보여 주고 음악을 함께 들어 봐요.',
 duo(img('example','완성한 미니 CD 키링'),'<div class="checks">'+['CD와 앞뒤 표지를 모두 꾸몄나요?','케이스를 열고 닫을 때 그림이 똑바로 보이나요?','스마트폰에서 내가 고른 음악이 열리나요?'].map(t=>'<label><input type="checkbox">'+t+'</label>').join('')+'</div>'),
 '“내 앨범 제목은 ______이야. 이 음악을 듣고 ______이 떠올라서 이렇게 꾸몄어.”'],
 ['수업 전 확인 사항과 자료 출처','실제 제품 한 세트로 먼저 만들어 보고 학생들에게 안내해 주세요.',
 duo(rows(['실측과 접지','100%로 시험 인쇄하고 앞뒤 방향과 CD 지름을 확인하세요.'],['NFC 부착','뒷면 부착은 예시입니다. 접착면과 구멍, 두께가 맞는지 확인하고 조립 전후에 링크를 시험하세요.']),'<section class="note refs"><b>제작 참고 자료</b>'+[link(urls.site,'포켓앨범')+' · 제공 사진과 도안',link('https://item.gmarket.co.kr/Item?goodsCode=4694592834','현승코리아 케이스'),link('https://maniland.co.kr/product/detail.html?product_no=978','마니랜드 원형 태그'),link('https://wimouniv.com/mini-cd','Wimo Universe 제작 안내'),link(urls.tools,'NFC Tools 주소 기록 안내'),link('https://blog.naver.com/beagnb/224154687861','참고 블로그')+' (본문 미확인)'].join('<br>')+'</section>'),
 '접지와 부착 그림은 설명용입니다. 선생님이 직접 확인한 제품 구조를 기준으로 지도해 주세요.']
];
