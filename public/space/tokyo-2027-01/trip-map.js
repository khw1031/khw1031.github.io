// 도쿄 가족여행 일정 · 날마다 한 줄 흐름(대안은 단계 아래) · 지도는 흐름 아래
(function () {
  const P = {
    narita:   { n: "나리타 공항 →", ll: [35.7005, 139.8155], ic: "✈️", k: "far" },
    tokyost:  { n: "도쿄역", ll: [35.6812, 139.7671], ic: "🚉", k: "spot" },
    hotel:    { n: "더 프린스 파크 타워 도쿄", ll: [35.65536, 139.74709], ic: "🏨", k: "home" },
    zojoji:   { n: "조조지", ll: [35.65728, 139.74834], ic: "⛩️", k: "spot" },
    tower:    { n: "도쿄타워", ll: [35.65845, 139.74554], ic: "🗼", k: "spot" },
    necchuya: { n: "큐슈 넷추야 하마마쓰초 (다이몬)", ll: [35.65665, 139.75422], ic: "🍲", k: "food" },
    akabane:  { n: "아카바네바시역 (오에도선)", ll: [35.65490, 139.74370], ic: "🚇", k: "spot" },
    ootoya:   { n: "오오토야 신바시 (프레사인 2층)", ll: [35.66826, 139.75757], ic: "🐟", k: "food" },
    parco:    { n: "포켓몬센터 시부야 · 닌텐도 도쿄", ll: [35.66193, 139.69875], ic: "🎮", k: "poke" },
    toyosu:   { n: "도요스 공원 · 블루보틀 도요스 공원점", ll: [35.65364, 139.79331], ic: "☕", k: "spot" },
    markeys:  { n: "마키즈(MARKEY'S) 아리아케 가든점 (4층)", ll: [35.63813, 139.79305], ic: "👕", k: "shop" },
    royalg:   { n: "로얄 가든 카페 & 태번 도요스 (라라포트 도요스 3 1층)", ll: [35.65477, 139.79478], ic: "🍝", k: "food" },
    scramble: { n: "스크램블 교차로", ll: [35.65950, 139.70050], ic: "🚦", k: "spot" },
    sky:      { n: "시부야 스카이 (스크램블 스퀘어)", ll: [35.65847, 139.70226], ic: "🌇", k: "spot" },
    uobei:    { n: "우오베이 회전초밥 (도겐자카)", ll: [35.65943, 139.69792], ic: "🍣", k: "food" },
    bills:    { n: "빌즈 오모테산도 (오모카도 7층)", ll: [35.66860, 139.70560], ic: "🥞", k: "food" },
    meiji:    { n: "메이지신궁", ll: [35.67484, 139.69963], ic: "⛩️", k: "spot" },
    yoyogi:   { n: "요요기역 (A3 엘리베이터)", ll: [35.68397, 139.70165], ic: "🚇", k: "spot" },
    decks:    { n: "레고랜드 디스커버리 센터 (데크스 3층)", ll: [35.62920, 139.77580], ic: "🧱", k: "spot" },
    beach:    { n: "오다이바 해변공원 · 레인보우 브리지", ll: [35.63030, 139.77850], ic: "🌉", k: "spot" },
    aqua:     { n: "아쿠아시티 · 데크스 바다 쪽 데크", ll: [35.62790, 139.77300], ic: "🌅", k: "spot" },
    ykkaihin: { n: "유리카모메 오다이바카이힌코엔역", ll: [35.62960, 139.77860], ic: "🚝", k: "spot" },
    shimbashi:{ n: "신바시역", ll: [35.66620, 139.75830], ic: "🚉", k: "spot" },
    nunoya:   { n: "사라시나 누노야 소바 (다이몬)", ll: [35.65670, 139.75530], ic: "🍜", k: "food" },
    tsukiji:  { n: "스시쿠니 (쓰키지)", ll: [35.66510, 139.77130], ic: "🍣", k: "food" },
    market:   { n: "쓰키지 장외시장 · 터렛 커피", ll: [35.66620, 139.77050], ic: "☕", k: "food" },
    zoo:      { n: "우에노 동물원 (벤텐몬)", ll: [35.71534, 139.76890], ic: "🦁", k: "spot" },
    kahaku:   { n: "국립과학박물관 공룡", ll: [35.71590, 139.77669], ic: "🦕", k: "spot" },
    yodobashi:{ n: "요도바시 아키바 6층 장난감·가챠", ll: [35.69900, 139.77450], ic: "🧸", k: "spot" },
    retro:    { n: "레트로 게임·디카 가게들 (아빠)", ll: [35.70030, 139.77140], ic: "📷", k: "spot" },
    sumida:   { n: "스미다 수족관 (도쿄 소라마치 5~6층)", ll: [35.70993, 139.80959], ic: "🐧", k: "spot" },
    maach:    { n: "마치 에큐트 간다 만세이바시", ll: [35.69719, 139.76990], ic: "🚃", k: "spot" },
    pokest:   { n: "포켓몬 스토어 도쿄역 (1번가 1층)", ll: [35.68190, 139.76843], ic: "🎁", k: "poke" },
    marunaka: { n: "마루노우치 나카도리 일루미네이션", ll: [35.67900, 139.76350], ic: "✨", k: "spot" },
    takechan: { n: "타케짱 꼬치튀김 (미타)", ll: [35.64800, 139.74680], ic: "🍢", k: "food" },
    painmaison:{ n: "팡메종 긴자 소금빵", ll: [35.67200, 139.77000], ic: "🥖", k: "food" },
    dx:       { n: "포켓몬센터 도쿄 DX (다카시마야)", ll: [35.68076, 139.77352], ic: "🎮", k: "poke" },
    tsujihan: { n: "츠지한 무로마치점 (코레도 무로마치 1)", ll: [35.68650, 139.77350], ic: "🐟", k: "food" },
    megatokyo:{ n: "포켓몬센터 메가토쿄 (이케부쿠로 선샤인시티)", ll: [35.72910, 139.71960], ic: "🎮", k: "poke" },
    kiddy:    { n: "키디랜드 하라주쿠 (캐릭터 상품 4층 건물)", ll: [35.66880, 139.70580], ic: "🧸", k: "shop" },
    hermes:   { n: "에르메스 오모테산도점", ll: [35.66600, 139.70880], ic: "💍", k: "shop" },
    donki:    { n: "MEGA 돈키호테 시부야 본점", ll: [35.66070, 139.69820], ic: "🛒", k: "shop" },
    charst:   { n: "도쿄 캐릭터 스트리트 (도쿄역 1번가 지하 1층)", ll: [35.68030, 139.76860], ic: "🧸", k: "spot" },
    kitte:    { n: "KITTE 가든 (KITTE 마루노우치 6층 옥상)", ll: [35.67960, 139.76480], ic: "🌃", k: "spot" },
    tsubame:  { n: "츠바메 그릴 다이마루 도쿄점 (12층)", ll: [35.68170, 139.76790], ic: "🍖", k: "food" },
    daiichi:  { n: "리무진 정류장 (第一ホテル東京)", ll: [35.66872, 139.75737], ic: "🚌", k: "spot" },
  };
  const MODE = {
    walk:   { ic: "🚶", c: "#2a9d8f", w: 5, d: "2 10" },
    subway: { ic: "🚇", c: "#3a86ff", w: 6, d: "12 10" },
    jr:     { ic: "🚆", c: "#06a77d", w: 6, d: "12 10" },
    taxi:   { ic: "🚕", c: "#f77f00", w: 6, d: "12 10" },
    nex:    { ic: "🚄", c: "#d62828", w: 6, d: "16 10" },
    bus:    { ic: "🚌", c: "#8338ec", w: 6, d: "16 10" },
    yuri:   { ic: "🚝", c: "#00b4d8", w: 6, d: "12 10" },
  };
  const TB = (u) => ["타베로그", u];

  const DAYS = [
    { id: "d1", label: "1/3(일)", sub: "도착 · 도쿄타워", color: "#f4a261", steps: [
      { t: "13:40", p: "narita", ti: "나리타 공항 도착 (파라타 WE503)", ds: "입국 · 짐 찾기 · N'EX 표는 공항역 JR 매표소나 여권 지정석 발매기에서 그날 삼(12/22 주인), 편도 3,140엔 · 4세는 어른 1명당 2명까지 무료" },
      { m: "nex", ti: "N'EX 약 1시간 → 도쿄역" },
      { t: "15:30", p: "tokyost", ti: "도쿄역", ds: "짐 + 유모차 2대라 택시 2대나 큰 차", tags: [["chk", "큰 차 정하기"]] },
      { m: "taxi", ti: "택시 약 15분" },
      { t: "16:15", p: "hotel", ti: "체크인 · 짐 풀기", ds: "디럭스 트윈 · 도쿄타워 뷰" },
      { m: "walk", ti: "걸어서 3분 (평지)" },
      { t: "16:40", p: "zojoji", ti: "조조지 마당에서 해 지는 도쿄타워", g: "4.5 (13,243)", ds: "본당 앞은 돌계단이라 유모차는 마당에 · 1/3 정월 참배는 10~15:30이 가장 붐비고 16시 뒤는 덜하다는 후기 · 체크인 뒤 해 지기 전 시간이 남으면 호텔 옆 시바공원 4호지 놀이터(도쿄타워가 보이는 놀이터, 구글 3.9 (23))에 15분", tags: [["pram", "유모차: 마당까지"]] },
      { m: "walk", ti: "걸어서 5분 (완만한 오르막)" },
      { t: "17:10", p: "tower", ti: "도쿄타워 메인 덱 야경", g: "4.5 (104,547)", ds: "만 4세 600엔 · 유모차로 풋타운 전관과 메인 덱까지 감(공식) · 빌려주는 유모차는 4세 미만이라 아이들은 못 탐 · 1/3 영업시간은 확인 못 함", links: [["유모차 안내", "https://www.tokyotower.co.jp/access/child/"]], tags: [["pram", "유모차: 메인 덱까지"], ["hist", "1958년 완공 · 철재 일부가 한국전쟁 미군 전차 고철"]] },
      { m: "walk", ti: "걸어서 약 12분 (1km쯤, 시바공원 옆 평지) → 다이몬" },
      { t: "18:00", p: "necchuya", ti: "저녁: 큐슈 넷추야 하마마쓰초 (규슈 요리 이자카야)", ds: "호텔에서 걸어서 약 10분 · 모쓰나베·멘타이코·닭튀김 · 가게 전체 금연 · 아이 동반 환영 · 4인 테이블 14개 · 일요일 12:00~23:00, 정기 휴일 없음 · 1인 평균 3,500엔쯤 · 다이몬 마이애미 빌딩 2층 · 1/3 연휴 영업시간은 아직 안 올라옴(가게 03-3459-8330)", g: "4.2 (625)",
        alt: ["신파치쇼쿠도 다이몬 4.0 (1,329) · 생선구이 정식 1,000엔대 · 금연 · 매일 7~23시 · 같은 골목", "먼치스 버거 섁 4.5 (2,936) · 동네 수제버거 · 금연 · 일요일 저녁 17:30~20:30 · 호텔 남쪽 걸어서 10분", "아자부 나가사카 사라시나 본점 4.0 (793) · 1789년부터 이어온 소바집 · 일요일 11~21:30 · 1.2km쯤이라 갈 때 택시"],
        tags: [["rsv", "예약 가능(핫페퍼·그루나비)"], ["chk", "1/3 영업 12/28쯤 확인"]], links: [["그루나비", "https://r.gnavi.co.jp/e620720/"]] },
      { m: "walk", ti: "걸어서 약 10분 → 호텔" },
    ]},
    { id: "d2", label: "1/4(월)", sub: "오오토야 아침 · 도요스 공원 · 마키즈 · 메이지신궁 · 키디랜드 · 에르메스 · 밤 스크램블 · 돈키호테", color: "#3a86ff", steps: [
      { t: "08:10", p: "hotel", ti: "출발", ds: "택시 2대나 큰 차" },
      { m: "taxi", ti: "택시 약 10분 (1.7km) → 신바시" },
      { t: "08:20", p: "ootoya", ti: "아침: 오오토야 신바시 아침 정식 (10시 전)", g: "3.5 (947)", alt: ["신파치쇼쿠도 다이몬 4.0 (1,329) · 생선구이 정식 · 매일 7시~ · 호텔에서 걸어서 10분", "빵과 에스프레소와 오모테산도 4.0 (1,301) · 빵집 · 8시~ · 원래 안"], ds: "주인이 고른 곳(12/20) · 아침 정식 1,000엔(음료 바 포함) · 6:30~10:00, 주문 마감 9:30 · 정식은 날마다 1가지: 시마홋케 숯불구이 · 모로미 치킨 숯불구이 · 소고기 감자조림 중 하나라 생선이 아닐 수 있음 · 금연 · 2층 · 아이 의자 있음(구글) · 카드·교통카드 결제 · 호텔 남쪽 다마치점은 10시에 열어 아침이 없음 · 1월 첫 주에 아침 먹었다는 후기 있음", tags: [["chk", "생선은 날마다 다름"]], links: [["매장", "https://store.ootoya.com/detail/27371/"], ["아침 메뉴", "https://www.ootoya.com/menu_list/view/27371/1598"]] },
      { m: "taxi", ti: "09:15 출발 · 택시 약 15분 → 도요스" },
      { t: "09:30", p: "toyosu", ti: "도요스 공원 놀이터 + 블루보틀 커피", g: "블루보틀 4.6 (787) · 공원 4.3 (1,556)", ds: "주인이 고른 곳(12/20) · 블루보틀은 공원 안 매장, 매일 8:00~19:00, 실내 46석·반야외 48석, 카드·교통카드 결제(공식·구글) · 공원은 무료, 유아 그네·모래놀이터·잔디밭, 바다 쪽 전망(이용 후기 기사) · 연말연시 영업 공지는 못 찾음", tags: [["chk", "방한복 · 핫팩 챙기기"]], links: [["블루보틀", "https://store.bluebottlecoffee.jp/pages/toyosupark"], ["공원 소개", "https://kids.rurubu.jp/article/66944/"]] },
      { m: "taxi", ti: "10:20 출발 · 택시 약 7분 (2km) → 아리아케 가든" },
      { t: "10:30", p: "markeys", ti: "아이 옷: 마키즈(MARKEY'S) 아리아케 가든점", g: "2.6 (7)", alt: ["마키즈 다이칸야마 어드레스 디세점 5.0 (12) · 11~20시 · 시부야에서 택시 5분 · 1/4 영업 공지는 못 찾음", "몰 마키즈(MOL MARKEY'S) 라라포트 도요스 1 노스포트 2층 · 점심집 옆 · 여자아이 옷 셀렉트숍이라 아기옷은 적을 수 있음"], ds: "12/20 주인: 마키즈 아기옷 쇼핑 · 마키즈 본 매장(아기·아이 옷, 아메카지 셀렉트숍) · 몰 4층, 10:00~21:00 · 아리아케 가든은 1/2부터 평소 영업이고 연말연시 휴업·단축 매장 표에 마키즈 없음(12/19 기준) · 같은 층에 아이 신발 IFME와 다른 아이 가게 · 구글 평점은 리뷰 7개라 참고만", tags: [["chk", "1/4 평소 영업"]], links: [["매장", "https://ariake.shopping-sumitomo-rd.com/shop/986/"], ["연말연시 영업", "https://ariake.shopping-sumitomo-rd.com/wp-content/uploads/2026/11/2026-2027%E5%B9%B4%E6%9C%AB%E5%B9%B4%E5%A7%8B%E4%BC%91%E6%A5%AD%E6%99%82%E7%9F%AD%E5%BA%97%E8%88%97%E3%81%BE%E3%81%A8%E3%82%81%EF%BC%881219%E6%9B%B4%E6%96%B0.pdf"], ["마키즈 매장 목록", "https://www.markeys.co.jp/shop/"]] },
      { m: "taxi", ti: "11:15 출발 · 택시 약 7분 → 라라포트 도요스 3" },
      { t: "11:30", p: "royalg", ti: "점심: 로얄 가든 카페 & 태번 도요스", g: "3.8 (213)", ds: "주인이 고른 곳(12/20) · 1/4(월)은 평소대로 11:00~22:00(공식 연말연시 표) · 121석(실내 85 · 테라스 36) · 아이 메뉴·아이 의자 있음(구글) · 웹으로 자리 예약 가능(11:30으로)", tags: [["rsv", "예약 가능"]], links: [["공식", "https://www.royal-gardencafe.com/store-menu/toyosu.html"], ["연말연시 영업", "https://www.royal-gardencafe.com/news/373.html"]] },
      { m: "taxi", ti: "12:40 출발 · 택시 약 35분 → 하라주쿠 쪽 입구" },
      { t: "13:15", p: "meiji", ti: "메이지신궁", g: "4.7 (55,840)", ds: "하라주쿠 쪽 입구 → 본전 → 같은 입구로 나옴. 자갈길이지만 양쪽에 포장 띠, 다리 경사로 주의 · 해 질 무렵 문을 닫으니 먼저 들름", tags: [["pram", "포장 띠로"], ["hist", "1920년 · 메이지 천황 재위 중 을사늑약(1905)·한일 병합(1910)"]] },
      { m: "walk", ti: "하라주쿠 쪽 입구에서 오모테산도 길 따라 걸어서 약 10분 (평지)" },
      { t: "14:15", p: "kiddy", ti: "캐릭터 상품: 키디랜드 하라주쿠", ds: "12/21 주인: 포켓몬 대신 캐릭터 상품·아기자기한 것 · 스누피·산리오·리락쿠마 등 캐릭터 가게가 층마다 모인 4층 건물(오모테산도 길) · 평소 11:00~20:00, 1/4 영업은 확인 못 함 · 미피 가게는 2026-04에 바로 옆 오모카도(도큐플라자 오모테산도) 4층 키디랜드 오모카도점으로 옮김", alt: ["키디랜드 오모카도점 (도큐플라자 오모테산도 4층) · 미피·소니엔젤·스미스키 · 11:00~20:00 · 걸어서 3분", "포켓몬센터 시부야 + 닌텐도 도쿄 (파르코 6층) · 원래 안 · 포켓몬은 1/6 DX 한 곳만 가기로 해서 뺌"], tags: [["pram", "좁은 층 있음"], ["chk", "1/4 영업 12/28 확인"]], links: [["오모카도점 소식", "https://www.atpress.ne.jp/news/5581436"]] },
      { m: "walk", ti: "오모테산도 길 걸어서 약 5분" },
      { t: "15:05", p: "hermes", ti: "에르메스 반지: 에르메스 오모테산도점", ds: "12/21 주인: 에르메스 반지 · 2021년에 연 2층 매장(신궁마에 5-7-20) · 11:00~19:00, 정기 휴일은 자료마다 수·목으로 달라 월요일(1/4)은 열림 · 1/4 연초 영업과 반지 재고는 확인 못 함 · 2026-11-01부터 일본 면세는 세금 포함 값으로 사고 출국 때 나리타 공항 면세 단말에서 여권과 물건을 보여 준 뒤 돌려받음 → 여권 지참, 영수증·물건은 부치지 말고 들고 탐 · 한국 입국 때 1인 미화 800달러 넘으면 자진신고(관세 30% 감면)", alt: ["에르메스 니혼바시 미쓰코시 본점 · 1/6 츠지한 바로 맞은편 · 10:00~ · 원하는 반지가 여기 없을 때", "에르메스 긴자 미쓰코시 · 10:00~20:00 · 1/6 아침 팡메종 근처"], tags: [["chk", "1/4 영업·재고 12/28 확인"], ["chk", "여권"]], links: [["면세 바뀐 점(관광청)", "https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00021.html"]] },
      { m: "taxi", ti: "15:45 출발 · 택시 약 10분 → 시부야 스크램블 스퀘어" },
      { t: "16:00", p: "sky", ti: "시부야 스카이 · 해 질 녘 → 야경 (선택)", g: "4.6 (28,832)", ds: "1/4 해 짐 16:41 · 옥상에서 스크램블 교차로가 내려다보임 · 웹 표 어른 3,400엔(15시 이후 입장) · 미취학 아이 무료(아이 표는 당일 창구에서만) · 1/4 표는 12/21부터 웹 판매(2주 전) · 해 질 녘 시간이 먼저 팔림 · 옥상은 시설이 빌려주는 유모차만(46층 안내, 수량 적음), 아기띠 권장 · 1/4은 평소 영업(단축은 12/31·1/2·1/3)", alt: ["파르코에서 더 놀기 · 아이들이 지치면 시부야 스카이를 빼고 파르코에서 더 놀다가 스크램블 교차로로", "미야시타 파크 4.2 (5,678) · 파르코에서 걸어서 가는 옥상 공원 · 엘리베이터 있음 · 무료 · 4세 놀이시설은 확인 못 함"], tags: [["rsv", "12/21부터 웹 예매"], ["pram", "옥상은 대여 유모차만"]], links: [["표", "https://www.shibuya-scramble-square.com/sky/ticket/"]] },
      { m: "walk", ti: "걸어서 5분" },
      { t: "17:20", p: "scramble", ti: "스크램블 교차로 (밤)", g: "4.5 (25,810)", ds: "해 진 뒤 전광판이 켜진 교차로를 직접 건너 보기 · 유모차는 사람 물결이 지나간 다음 신호에 · 12/20 주인: 밤에 보기" },
      { m: "walk", ti: "걸어서 5분 (도겐자카 쪽)" },
      { t: "17:45", p: "uobei", ti: "저녁: 우오베이 회전초밥", g: "4.3 (9,422)", alt: ["돈카츠 마이센 히카리에점 4.1 (851) · 히카리에 6층 · 매일 11~21시", "츠루동탄 우동 스크램블 스퀘어 13층 4.1 (1,637) · 매일 11~23시 · 웹 예약"], ds: "터치 패널로 주문하면 초밥이 레일을 타고 자리까지 옴 · 아이 메뉴 있음(구글) · 매일 11~23시 · 예약 안 됨, 줄 · 좌석이 좁다는 후기 · 줄이 길면 대안으로(츠루동탄은 웹 예약) · 유모차 자리는 확인 못 함", tags: [["chk", "줄"]] },
      { m: "walk", ti: "걸어서 약 5분 (우다가와초)" },
      { t: "18:45", p: "donki", ti: "돈키호테: MEGA 돈키호테 시부야 본점", ds: "12/21 주인: 돈키호테 · 24시간 영업 · 과자·약·화장품·캐릭터 잡화 · 스크램블 교차로에서 걸어서 5분 · 밤에는 붐비고 통로가 좁아 유모차는 한 사람이 밖에서 기다리는 편이 나음 · 일본 면세는 출국 때 환급이라 먹는 것·화장품을 일본에서 뜯으면 못 돌려받음", alt: ["MEGA 돈키호테 시부야 별관 (도겐자카, 10:00~다음 날 05:00)", "돈키호테 긴자 본관 · 1/6 아침 긴자에서 갈 때"], tags: [["pram", "통로 좁음"]], links: [["소개(도쿄 관광 공식)", "https://www.gotokyo.org/kr/spot/1879/index.html"]] },
      { m: "taxi", ti: "19:30 출발 · 택시 약 20분 (2대나 큰 차)" },
      { t: "19:50", p: "hotel", ti: "호텔" },
    ]},
    { id: "d3", label: "1/5(화)", sub: "쓰키지 · 우에노 · 스미다 수족관 · 도쿄역 불빛", color: "#06a77d", steps: [
      { t: "08:30", p: "hotel", ti: "출발", ds: "아카바네바시역 나카노하시 출구 엘리베이터" },
      { m: "subway", ti: "오에도선 → 쓰키지시조 (3정거장, A1 출구 걸어서 5분)" },
      { t: "09:00", p: "tsukiji", ti: "아침 겸 점심: 스시쿠니 해산물 덮밥", g: "4.3 (1,500)", alt: ["가사가와 해산물 덮밥 4.5 (490) · 매일 7:00~", "마구로야 쿠로긴 4.5 (1,037) · 참치 덮밥 · 매일 8~13시"], ds: "블로그 식당 · 원조 우니동 · 아이는 계란·연어알·참치 고른 미니 덮밥 · 유모차 입장 · 4인 테이블 4개 · 수요일 휴무", tags: [["rsv", "전화 예약 03-3545-8234 (8~14시)"], ["pram", "유모차 OK"], ["chk", "연초 영업 확인"]], links: [TB("https://tabelog.com/tokyo/A1313/A131301/13108127/")] },
      { m: "walk", ti: "걸어서 2분" },
      { t: "10:00", p: "market", ti: "쓰키지 장외시장 · 터렛 커피", g: "장외시장 4.2 (56,568) · 터렛 커피 4.6 (2,312)", ds: "블로그에 나온 곳 · 다마고야키 꼬치(마루타케) · 걸으며 먹기 금지라 가게 앞에서 · 터렛 커피는 작아서 포장(평일 7~17시)", tags: [["pram", "골목이 붐빔"]], links: [["터렛 커피", "https://tabelog.com/tokyo/A1313/A131301/13162482/"], ["시장 달력", "https://www.tsukiji.or.jp/calendar/?date=2027-01"]] },
      { m: "subway", ti: "오에도선 쓰키지시조 → 우에노오카치마치 약 20분 (A6 엘리베이터)" },
      { t: "11:15", p: "zoo", ti: "우에노 동물원", g: "4.2 (41,417)", alt: ["국립과학박물관에서 길게 · 비가 오면 동물원을 줄이고 바로 옆 박물관 실내에서 오래"], ds: "1/5 엶(1/4는 휴원, 공식) · 벤텐몬으로 평지 입장 · 서원 → 이솝 다리 끝 엘리베이터 → 동원 · 판다 없음 · 미취학 무료 · 유모차 대여 500엔(4세까지)", tags: [["pram", "모노레일 폐지 · 셔틀 11~16시"], ["hist", "공원 남쪽 사이고 동상: 1873 정한론"]], links: [["연말연시 공지", "https://www.tokyo-zoo.net/ueno/news/14309/index.html"]] },
      { m: "walk", ti: "걸어서 5분" },
      { t: "13:00", p: "kahaku", ti: "점심: 국립과학박물관 무세이온 + 공룡", g: "4.5 (30,329)", ds: "12/20 후기 점검: 이케부쿠로 메가토쿄를 빼고 여기서 점심 · 박물관 식당 무세이온 공룡 파르페 · 지구관 지하 1층 공룡 화석 · 고등학생 이하 무료 · 1/5 개관(공식 달력, 1/4는 휴관)", links: [["무세이온", "https://www.seiyoken.co.jp/restaurant/kahaku/index.html"]] },
      { m: "taxi", ti: "14:10 출발 · 택시 약 11~15분 (3.8km) → 스카이트리 타운" },
      { t: "14:30", p: "sumida", ti: "스미다 수족관 (약 1시간 30분)", g: "4.2 (12,442)", ds: "12/21 주인: 아키하바라(게임보이·요도바시)를 빼고 넣음 · 펭귄·해파리 · 1/5 10:00~20:00, 입장은 닫기 1시간 전까지(공식 달력) · 어른 2,700엔, 3세 이상 900엔이라 4명 7,200엔 · 실내라 비가 와도 됨 · 관내가 어둡고 붐빌 때가 있다는 후기", alt: ["아사쿠사 길거리 음식 · 나카미세도리 4.3 (16,194) · 박물관에서 택시 약 10분 · 가게쓰도 본점 멜론빵 4.4 (3,086), 기무라야 본점 닌교야키 4.1 (346) · 걸으며 먹기 금지라 가게 앞에서 · 인기 빵은 오후에 다 팔릴 수 있음 · 끝나면 긴자선으로 도쿄역까지 약 26분 · 1월 초 오후 혼잡과 유모차 사정은 확인 못 함"], tags: [["pram", "유모차 OK(경사로·엘리베이터)"]], links: [["영업시간", "https://www.sumida-aquarium.com/about/access/"], ["요금", "https://www.sumida-aquarium.com/about/price/"], ["유모차 안내", "https://www.sumida-aquarium.com/about/support/"]] },
      { m: "subway", ti: "16:05 출발 · 한조몬선 오시아게에서 도쿄역 쪽으로 약 35분 (걷기 포함) · 또는 택시 약 20분" },
      { t: "16:45", p: "charst", ti: "캐릭터 상품: 도쿄 캐릭터 스트리트", g: "4.2 (11,819)", ds: "12/21 주인: 캐릭터 상품·아기자기한 것으로 선택에서 일정으로 바꿈 · 도쿄역 야에스 지하 중앙 개찰구 바로 앞 지하 상가에 캐릭터 가게가 모여 있음 · 평소 10:00~20:30, 1월 초 영업은 확인 못 함", links: [["소개", "https://www.gotokyo.org/jp/spot/660/index.html"]] },
      { m: "walk", ti: "역 안 자유 통로로 마루노우치 쪽까지 걸어서 약 10분" },
      { t: "17:25", p: "marunaka", ti: "마루노우치 나카도리 일루미네이션 (걸으며 30분)", g: "4.6 (257)", ds: "무료 · 2026-11-12~2027-02-14 · 16:00~23:00 점등 · 유라쿠초~오테마치 약 1.2km 가로수가 샴페인 골드 · 해 진 뒤(16:40쯤)라 바로 켜져 있음 · 남쪽 끝 히비야 나카도리도 2/28까지 16:00~23:00 점등", tags: [["chk", "방한복"]], links: [["공식", "https://www.marunouchi.com/lp/brightholiday2026/"], ["히비야", "https://www.hibiya.tokyo-midtown.com/xmas/"]] },
      { m: "walk", ti: "걸어서 약 5분 (도쿄역 남쪽)" },
      { t: "17:55", p: "kitte", ti: "KITTE 가든에서 도쿄역 야경 (선택)", g: "4.5 (1,198)", ds: "12/20 후기 점검으로 더함 · KITTE 마루노우치 6층 옥상 정원, 무료 · 빨간 벽돌 도쿄역과 선로가 내려다보임 · 엘리베이터로 올라감 · 날씨가 나쁘면 닫음 · 영업시간은 자료마다 달라 확인 못 함" },
      { m: "walk", ti: "역 안 자유 통로로 야에스 쪽 다이마루까지 걸어서 약 10분" },
      { t: "18:20", p: "tsubame", ti: "저녁: 츠바메 그릴 (함박스테이크)", g: "4.0 (464)", alt: ["타케짱 꼬치튀김 (미타) 4.0 (218) · 블로그 식당 · 카운터 8석 + 테이블 20석 · 화~금 16:30~ · 현금·QR 결제 · 미타선을 한 번 더 타야 함", "바르바코아 클라시코 신마루빌딩 6층 4.4 (1,643) · 브라질 슈하스코 · 화 17~23시", "폴 보퀴즈 · 도쿄역 다이마루 12층(츠바메 그릴과 같은 층)"], ds: "12/20 후기 점검으로 바꿈: 타케짱은 아이·유모차 사정을 확인 못 했고 미타까지 지하철을 한 번 더 타야 해서, 도쿄역에서 먹고 택시로 호텔 · 1930년 신바시에서 시작한 양식집 · 함박스테이크·그라탱 · 매일 11~22시 · 아이 의자를 내줬다는 후기 · 예약 안 받는다는 자료(타베로그), 전화 03-5221-7421 · 키즈 메뉴는 확인 못 함", tags: [["chk", "줄"]], links: [TB("https://tabelog.com/tokyo/A1302/A130201/13152354/"), ["공식", "https://www.tsubame-grill.co.jp/"]] },
      { m: "taxi", ti: "택시 약 15분 (2대나 큰 차)" },
      { t: "19:35", p: "hotel", ti: "호텔 · 에어부산 모바일 체크인(19:05부터)", ds: "4명 붙은 자리로 좌석 지정" },
    ]},
    { id: "d4", label: "1/6(수)", sub: "긴자 · 니혼바시 · 귀국", color: "#8338ec", steps: [
      { t: "08:00", p: "hotel", ti: "팡메종 온라인 순번 등록", ds: "8시에 QR로 온라인 순번을 받고, 차례가 오면 매장 앞에 다시 줄을 선다는 후기(날짜 불명) · 번호가 너무 늦으면 대안 기무라야로", tags: [["chk", "순번 보고 출발"]] },
      { t: "09:00", p: "hotel", ti: "체크아웃 · 짐 맡김", ds: "다이몬역까지 걸어서 약 10분 (A1 엘리베이터)" },
      { m: "subway", ti: "아사쿠사선 다이몬 → 히가시긴자 약 5분 (A7 출구)" },
      { t: "09:30", p: "painmaison", ti: "팡메종 긴자 소금빵", g: "4.3 (2,940)", alt: ["긴자 기무라야 4.2 (2,848) · 1869년 단팥빵 원조 · 10시~", "센트레 더 베이커리 4.2 (3,418) · 식빵 · 긴자 1초메"], ds: "블로그 식당 · 8:30~19:00 · 화요일 휴무 · 줄이 길어 포장 · 아이 동반 가능", tags: [["chk", "줄"]], links: [TB("https://tabelog.com/tokyo/A1301/A130101/13265877/"), ["공식", "https://shiopan-maison.com/"]] },
      { m: "subway", ti: "아사쿠사선 히가시긴자 → 니혼바시 약 3분" },
      { t: "10:30", p: "dx", ti: "포켓몬센터 도쿄 DX (포켓몬은 여기 한 곳)", g: "4.5 (4,442)", ds: "12/21: 포켓몬은 한 곳만 간다면 여기 · 도쿄 한가운데서 가장 큰 축에 들고 포켓몬 카페가 같은 층이며 츠지한 가는 길이라 따로 시간이 안 듦 · 역 B1 출구 앞 엘리베이터 → 다카시마야 본관 지하 1층 → 8층 연결 통로 → 동관 5층 · 포켓몬 카페는 취소분이 나올 때만 · 1/6은 다카시마야 평소 영업(공식) · 츠지한 줄 때문에 10:30에 열자마자 40분쯤 보고 11:10에 나옴", poke: 1, tags: [["pram", "엘리베이터 길 있음"]], links: [["카페 예약", "https://reserve.pokemon-cafe.jp/"]] },
      { m: "walk", ti: "주오도리 따라 걸어서 약 10분 (평지)" },
      { t: "11:20", p: "tsujihan", ti: "점심: 츠지한 해산물 덮밥 + 도미 국물 오차즈케", g: "무로마치점 4.5 (857)", alt: ["가네코 한노스케 본점 4.2 (5,647) · 튀김덮밥 · 줄 김", "다마이 본점 4.5 (2,257) · 붕장어 덮밥 · 수 11:00~14:30"], ds: "11:20 전에 줄 서기(12/20 후기 점검: 무로마치점은 14석이라 11:45면 점심 줄이 가장 김) · 덮밥을 먹다가 마지막에 도미 육수를 부어 오차즈케로 · 예약 안 받음 · 무로마치점은 카운터 6 + 테이블 8석(본점은 카운터 12석·현금만이라 유모차 2대엔 무로마치점) · 우메 1,350 · 다케 1,850 · 마쓰 2,500엔 · 키즈 메뉴 없음, 아이는 나눠 먹기 · 1/5 스시쿠니와 메뉴가 겹침 · 유모차 2대는 밖에 접어 둬야 할 수 있음(추측)", tags: [["chk", "줄"]], links: [["공식", "https://www.tsujihan-jp.com/"]] },
      { m: "taxi", ti: "12:20쯤 출발 · 택시 약 15분" },
      { t: "12:40", p: "hotel", ti: "짐 찾고 로비에서 쉬기", ds: "점심이 일찍 끝나 12:45 전에 오면 호텔 앞 12:55 리무진(→ T1 15:15)을 바로 타도 됨" },
      { m: "taxi", ti: "13:40 출발 · 택시 약 10분 (2대나 큰 차) → 신바시" },
      { t: "14:05", p: "daiichi", ti: "리무진 버스 → 나리타 T1 (14:05 편)", alt: ["호텔 앞 정류장 12:55 편 → T1 15:15 · 택시 없이 호텔에서 바로 탐 · 점심이 일찍 끝날 때", "第一ホテル東京 15:05 편 → T1 16:55 · 원래 안, 출발 2시간 10분 전"], ds: "12/20 후기 점검으로 한 편 앞당김: 15:05 편은 출발 2시간 10분 전 도착이라 빠듯함 · 14:05 편은 15:55쯤 T1, 출발 3시간 전 · 1/6 시간표 공식 확인(12/20) · 어른 3,600엔, 어린이 1,800엔 · 짐 부치기 전에 면세 키오스크 · 19:05 BX266 · 표는 그날 삼(12/22 주인): 공식은 호텔 승차도 웹 예약을 권하고 당일은 그 호텔에 문의(현금 가능) · 자리가 없으면 택시로 도쿄역 → N'EX", tags: [["chk", "표는 그날 사기"]], links: [["1/6 시간표", "https://www.limousinebus.co.jp/ja/timetable/detail/Narita-Ginza/?dir=2&d=2027-01-06"]] },
      { m: "bus", ti: "리무진 약 1시간 50분" },
      { t: "15:55", p: "narita", ti: "나리타 T1 → 19:05 에어부산 BX266" },
    ]},
  ];

  const root = document.getElementById("gm");
  if (!root || !window.L) return;
  const tabs = document.getElementById("gm-tabs");
  const mapHead = root.querySelector(".gm-map-head");
  const tl = document.getElementById("gm-tl");
  const map = L.map(root.querySelector(".gm-map"), { zoomControl: true, scrollWheelZoom: false, zoomSnap: 0.25 });
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);
  const mapEl = root.querySelector(".gm-map");
  const zoomCls = () => mapEl.classList.toggle("gm-near", map.getZoom() >= 15);
  map.on("zoomend", zoomCls);

  let layer = L.layerGroup().addTo(map);
  let walker = null, raf = 0;
  const markers = {};

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const linkHtml = (ls) => (ls || []).map(([a, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(a)}</a>`).join(" · ");

  function pin(key, num, color, dim) {
    const p = P[key];
    const cls = ["gm-pin", p.k === "poke" ? "poke" : "", p.k === "food" ? "food" : "", p.k === "home" ? "home" : "", p.k === "far" ? "far" : "", dim ? "dim" : ""].join(" ");
    const html = `<div class="b" style="--day:${color}">${p.ic}${num ? `<span class="n">${num}</span>` : ""}<span class="lb">${esc(p.n)}</span></div>`;
    return L.marker(p.ll, { icon: L.divIcon({ className: cls, html, iconSize: [34, 34], iconAnchor: [17, 17] }), riseOnHover: true });
  }

  // 장소 사이 구간. to = 도착 항목 번호, mi = 이동 항목 번호
  function segments(day) {
    const out = []; let prev = null, mode = null, mi = -1;
    day.steps.forEach((s, i) => {
      if (s.m) { mode = s.m; mi = i; return; }
      if (prev && mode && prev !== s.p) out.push({ a: P[prev].ll, b: P[s.p].ll, m: mode, to: i, mi });
      prev = s.p; mode = null; mi = -1;
    });
    return out;
  }

  function curve(a, b) {
    const pts = [], n = 40;
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const c = [mx - dy * 0.18, my + dx * 0.18];
    for (let i = 0; i <= n; i++) { const t = i / n; pts.push([(1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1]]); }
    return pts;
  }

  function drawDay(day, faint) {
    for (const sg of segments(day)) {
      const M = MODE[sg.m], pts = curve(sg.a, sg.b);
      sg.pts = pts;
      L.polyline(pts, { color: "#2b2d42", weight: M.w + 4, opacity: faint ? 0.15 : 0.45, interactive: false }).addTo(layer);
      L.polyline(pts, { color: faint ? day.color : M.c, weight: M.w, opacity: faint ? 0.45 : 0.9, dashArray: M.d, interactive: false }).addTo(layer);
      if (!faint) {
        const mid = pts[Math.floor(pts.length / 2)];
        L.marker(mid, { icon: L.divIcon({ className: "gm-mode", html: `<div>${M.ic}</div>`, iconSize: [24, 24], iconAnchor: [12, 12] }), interactive: false, keyboard: false }).addTo(layer);
      }
    }
  }

  let hiLine = null;
  function clearMove() {
    cancelAnimationFrame(raf);
    if (walker) { layer.removeLayer(walker); walker = null; }
    if (hiLine) { layer.removeLayer(hiLine); hiLine = null; }
  }

  // 고른 구간을 한 번만 따라간다. 끝나면 done()
  function travel(sg, done) {
    clearMove();
    const M = MODE[sg.m], pts = sg.pts;
    hiLine = L.polyline(pts, { color: "#ffd166", weight: M.w + 8, opacity: 0.85, interactive: false }).addTo(layer);
    hiLine.bringToBack();
    const who = sg.m === "walk" ? "👨‍👩‍👧‍👦" : M.ic;
    walker = L.marker(pts[0], { icon: L.divIcon({ className: "gm-walker", html: `<div class="w">${who}</div>`, iconSize: [36, 36], iconAnchor: [18, 30] }), interactive: false, keyboard: false, zIndexOffset: 2000 }).addTo(layer);
    map.flyToBounds(L.latLngBounds(pts), { padding: [70, 70], maxZoom: 16, duration: 0.6 });
    const dur = Math.min(3200, 1200 + pts.length * 30);
    const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
    let t0 = 0;
    const start = () => {
      const step = (ts) => {
        if (!t0) t0 = ts;
        const f = Math.min(1, (ts - t0) / dur), x = ease(f) * (pts.length - 1), i = Math.floor(x), r = x - i;
        const p = i >= pts.length - 1 ? pts[pts.length - 1] : [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * r, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * r];
        walker.setLatLng(p);
        if (f < 1) raf = requestAnimationFrame(step); else if (done) done();
      };
      raf = requestAnimationFrame(step);
    };
    setTimeout(start, 650);
  }

  function popupHtml(s, day) {
    return `<div style="--day:${day.color}"><span style="color:${day.color}">${esc(day.label)} ${esc(s.t || "")}</span><br><b>${esc(s.ti)}</b>${s.ds ? `<br>${esc(s.ds)}` : ""}${s.links ? `<br>${linkHtml(s.links)}` : ""}</div>`;
  }

  // 대안 한 줄의 앞쪽 이름만 (평점 "4.0 (1,329)"은 뗀다)
  const altName = (a) => a.split(" · ")[0].replace(/\s+[\d.]+\s*\([\d,]+\)$/, "");

  // 날마다 한 줄 흐름: 시각 · 장소 · 이동, 단계 바로 아래 대안, 자세한 것은 접어 둔다
  function renderTimeline(day) {
    root.style.setProperty("--day", day.color);
    tl.style.setProperty("--day", day.color);
    let num = 0; const seen = {};
    const items = day.steps.map((s, i) => {
      if (s.m) { const M = MODE[s.m]; return `<li class="fl-move" style="--mc:${M.c}"><span class="fl-mi">${M.ic}</span><span class="fl-mt">${esc(s.ti)}</span></li>`; }
      const p = P[s.p]; let n = "";
      if (p.k !== "home" && p.k !== "far") { if (!seen[s.p]) seen[s.p] = ++num; n = seen[s.p]; }
      const cls = ["fl-step", p.k === "poke" ? "poke" : "", p.k === "food" ? "food" : "", p.k === "home" ? "home" : ""].join(" ");
      const quick = (s.tags || []).filter(([c]) => c !== "hist");
      const tags = (s.g ? `<span class="tg g">구글 ★${esc(s.g)}</span>` : "") + quick.map(([c, x]) => `<span class="tg ${c}">${esc(x)}</span>`).join("");
      const hist = (s.tags || []).filter(([c]) => c === "hist").map(([c, x]) => `<span class="tg ${c}">${esc(x)}</span>`).join("");
      const alt = s.alt ? `<div class="fl-alt"><b>대안</b> ${s.alt.map((a) => esc(altName(a))).join(" · ")}</div>` : "";
      const more = s.ds || s.links || s.alt || hist;
      const detail = more ? `<details class="fl-more"><summary>자세히</summary>${s.ds ? `<div class="ds">${esc(s.ds)}</div>` : ""}${hist ? `<div>${hist}</div>` : ""}${s.alt ? `<div class="alt"><b>대안 자세히</b>${s.alt.map((a) => `<span>${esc(a)}</span>`).join("")}</div>` : ""}${s.links ? `<div class="lk">${linkHtml(s.links)}</div>` : ""}</details>` : "";
      return `<li class="${cls}" data-i="${i}"><div class="fl-t">${esc(s.t || "")}</div><div class="fl-dot">${p.ic}${n ? `<em>${n}</em>` : ""}</div><div class="fl-bd"><div class="fl-ti">${esc(s.ti)}</div>${tags ? `<div class="fl-tags">${tags}</div>` : ""}${alt}<div class="fl-act"><button type="button" class="fl-map" data-i="${i}">🗺 지도</button>${detail}</div></div></li>`;
    }).join("");
    tl.innerHTML = `<div class="gm-tl-head"><h3>${esc(day.label)} · ${esc(day.sub)}</h3><span>대안은 문을 닫았거나 지칠 때 갈 곳 · 지도는 아래</span></div><ol class="fl">${items}</ol>`;
    mapHead.innerHTML = `🗺 ${esc(day.label)} 지도 <small>번호는 위 일정 순서</small>`;
    const segs = day.segs;
    const arrive = (i) => {
      const s = day.steps[i];
      Object.values(markers).forEach((m) => m.getElement() && m.getElement().classList.remove("hl"));
      const mk = markers[s.p];
      if (mk) { if (mk.getElement()) mk.getElement().classList.add("hl"); mk.setPopupContent(popupHtml(s, day)).openPopup(); }
    };
    tl.querySelectorAll(".fl-map").forEach((el) => el.addEventListener("click", () => {
      const i = +el.dataset.i;
      tl.querySelectorAll(".fl-step.on").forEach((x) => x.classList.remove("on"));
      el.closest(".fl-step").classList.add("on");
      map.closePopup();
      root.scrollIntoView({ behavior: "smooth", block: "start" });
      const sg = segs.find((g) => g.to === i);
      if (sg) { travel(sg, () => arrive(sg.to)); return; }
      clearMove();
      const s = day.steps[i];
      map.flyTo(P[s.p].ll, 16, { duration: 0.8 }); setTimeout(() => arrive(i), 850);
    }));
  }

  function show(id) {
    clearMove(); layer.clearLayers(); for (const k in markers) delete markers[k];
    tabs.querySelectorAll(".gm-tab").forEach((b) => b.classList.toggle("on", b.dataset.id === id));
    if (id === "all") {
      root.style.setProperty("--day", "#ef476f");
      DAYS.forEach((d) => drawDay(d, true));
      const used = new Set(); DAYS.forEach((d) => d.steps.forEach((s) => s.p && used.add(s.p)));
      used.forEach((k) => { if (k === "narita") return; const mk = pin(k, 0, "#ef476f", false).addTo(layer); mk.bindPopup(`<b>${esc(P[k].n)}</b>`); markers[k] = mk; });
      map.fitBounds(L.latLngBounds([...used].filter((k) => k !== "narita").map((k) => P[k].ll)), { padding: [30, 30] });
      clearMove();
      tl.style.setProperty("--day", "#ef476f");
      mapHead.innerHTML = `🗺 전체 지도 <small>4일 동선</small>`;
      tl.innerHTML = `<div class="gm-tl-head"><h3>전체 동선</h3><span>날짜를 누르면 그날 흐름이 나옵니다</span></div>` +
        `<ol class="fl fl-all">${DAYS.map((d) => `<li class="fl-step" data-d="${d.id}" style="--day:${d.color}"><div class="fl-t">${esc(d.label)}</div><div class="fl-dot" style="background:${d.color};color:#fff">${esc(d.label.slice(0, 3))}</div><div class="fl-bd"><div class="fl-ti">${esc(d.sub)}</div><div class="ds">${esc(d.steps.filter((s) => s.p && P[s.p].k !== "home").map((s) => P[s.p].n).filter((v, i, a) => a.indexOf(v) === i).join(" → "))}</div></div></li>`).join("")}</ol>`;
      tl.querySelectorAll(".fl-step[data-d]").forEach((el) => el.addEventListener("click", () => show(el.dataset.d)));
      return;
    }
    const day = DAYS.find((d) => d.id === id);
    DAYS.filter((d) => d !== day).forEach((d) => drawDay(d, true));
    drawDay(day, false);
    day.segs = segments(day);
    day.segs.forEach((g) => { g.pts = curve(g.a, g.b); });
    const seen = {}; let num = 0; const keys = [];
    day.steps.forEach((s) => {
      if (!s.p || seen[s.p] !== undefined) return;
      const p = P[s.p]; const n = p.k === "home" || p.k === "far" ? 0 : ++num; seen[s.p] = n; keys.push(s.p);
      const mk = pin(s.p, n, day.color, false).addTo(layer);
      mk.bindPopup(popupHtml(s, day)); markers[s.p] = mk;
    });
    if (!seen.hotel && seen.hotel !== 0) { const mk = pin("hotel", 0, day.color, false).addTo(layer); mk.bindPopup(`<b>${esc(P.hotel.n)}</b>`); }
    map.fitBounds(L.latLngBounds(keys.filter((k) => k !== "narita").map((k) => P[k].ll).concat([P.hotel.ll])), { padding: [30, 30], maxZoom: 16 });
    renderTimeline(day);
  }

  tabs.innerHTML = `<button class="gm-tab gm" data-id="all" style="--day:#ef476f">전체</button>` +
    DAYS.map((d) => `<button class="gm-tab gm" data-id="${d.id}" style="--day:${d.color}">${esc(d.label)}</button>`).join("");
  tabs.querySelectorAll(".gm-tab").forEach((b) => b.addEventListener("click", () => {
    show(b.dataset.id);
    if (tabs.getBoundingClientRect().top < 0 || tl.getBoundingClientRect().top < 0) tabs.scrollIntoView({ block: "start" });
  }));
  show("d1");
  zoomCls();
})();
