// 도쿄 가족여행 게임풍 지도 · 날짜별 경로와 타임라인
(function () {
  const P = {
    narita:   { n: "나리타 공항 →", ll: [35.7005, 139.8155], ic: "✈️", k: "far" },
    tokyost:  { n: "도쿄역", ll: [35.6812, 139.7671], ic: "🚉", k: "spot" },
    hotel:    { n: "더 프린스 파크 타워 도쿄", ll: [35.65536, 139.74709], ic: "🏨", k: "home" },
    zojoji:   { n: "조조지", ll: [35.65728, 139.74834], ic: "⛩️", k: "spot" },
    tower:    { n: "도쿄타워", ll: [35.65845, 139.74554], ic: "🗼", k: "spot" },
    monja:    { n: "몬자 오에도 사카이 (쓰키시마)", ll: [35.66330, 139.78260], ic: "🍳", k: "food" },
    akabane:  { n: "아카바네바시역 (오에도선)", ll: [35.65490, 139.74370], ic: "🚇", k: "spot" },
    panes:    { n: "빵과 에스프레소와 (오모테산도)", ll: [35.67050, 139.70850], ic: "🥐", k: "food" },
    parco:    { n: "포켓몬센터 시부야 · 닌텐도 도쿄", ll: [35.66193, 139.69875], ic: "🎮", k: "poke" },
    hikarie:  { n: "디즈니 하베스트 마켓 (히카리에 7층)", ll: [35.65918, 139.70369], ic: "🍛", k: "food" },
    scramble: { n: "스크램블 교차로", ll: [35.65950, 139.70050], ic: "🚦", k: "spot" },
    miyashita:{ n: "미야시타 파크", ll: [35.66196, 139.70193], ic: "🌳", k: "spot" },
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
    maach:    { n: "마치 에큐트 간다 만세이바시", ll: [35.69719, 139.76990], ic: "🚃", k: "spot" },
    pokest:   { n: "포켓몬 스토어 도쿄역 (1번가 1층)", ll: [35.68190, 139.76843], ic: "🎁", k: "poke" },
    marunaka: { n: "마루노우치 나카도리 일루미네이션", ll: [35.67900, 139.76350], ic: "✨", k: "spot" },
    takechan: { n: "타케짱 꼬치튀김 (미타)", ll: [35.64800, 139.74680], ic: "🍢", k: "food" },
    painmaison:{ n: "팡메종 긴자 소금빵", ll: [35.67200, 139.77000], ic: "🥖", k: "food" },
    dx:       { n: "포켓몬센터 도쿄 DX (다카시마야)", ll: [35.68076, 139.77352], ic: "🎮", k: "poke" },
    tsujihan: { n: "츠지한 무로마치점 (코레도 무로마치 1)", ll: [35.68650, 139.77350], ic: "🐟", k: "food" },
    megatokyo:{ n: "포켓몬센터 메가토쿄 (이케부쿠로 선샤인시티)", ll: [35.72910, 139.71960], ic: "🎮", k: "poke" },
    yomiuri:  { n: "요미우리랜드 주얼루미네이션 →", ll: [35.63800, 139.68000], ic: "✨", k: "far" },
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
      { t: "13:40", p: "narita", ti: "나리타 공항 도착 (파라타 WE503)", ds: "입국 · 짐 찾기 · N'EX 승차권. 4세는 어른 1명당 2명까지 무료" },
      { m: "nex", ti: "N'EX 약 1시간 → 도쿄역" },
      { t: "15:30", p: "tokyost", ti: "도쿄역", ds: "짐 + 유모차 2대라 택시 2대나 큰 차", tags: [["chk", "큰 차 정하기"]] },
      { m: "taxi", ti: "택시 약 15분" },
      { t: "16:15", p: "hotel", ti: "체크인 · 짐 풀기", ds: "디럭스 트윈 · 도쿄타워 뷰" },
      { m: "walk", ti: "걸어서 3분 (평지)" },
      { t: "16:40", p: "zojoji", ti: "조조지 마당에서 해 지는 도쿄타워", ds: "본당 앞은 돌계단이라 유모차는 마당에", tags: [["pram", "유모차: 마당까지"]] },
      { m: "walk", ti: "걸어서 5분 (완만한 오르막)" },
      { t: "17:10", p: "tower", ti: "도쿄타워 메인 덱 야경", ds: "만 4세 600엔. 유모차는 1층에 맡기라고 안내함", tags: [["hist", "1958년 완공 · 철재 일부가 한국전쟁 미군 전차 고철"]] },
      { m: "walk", ti: "걸어서 5분 → 아카바네바시역" },
      { t: "17:55", p: "akabane", ti: "아카바네바시역 (엘리베이터는 나카노하시 출구)", ds: "오에도선으로 갈아타지 않고 쓰키시마까지 · 가게는 쓰키시마역 8번 출구에서 1분" },
      { m: "subway", ti: "오에도선 약 10분" },
      { t: "18:15", p: "monja", ti: "저녁: 몬자야키 · 오에도 사카이 (쓰키시마)", ds: "도쿄 서민 음식 몬자 골목 · 6인 박스석 · 아이·유아 환영(이유식 가져가도 됨) · 저녁 1인 평균 4,000엔쯤 · 연말연시도 평소대로 영업(그루나비) · 철판이 뜨거워 아이는 안쪽에", tags: [["rsv", "예약 (온라인·전화 050-5485-6501)"]],
        links: [["그루나비", "https://r.gnavi.co.jp/gawm900/"]] },
      { m: "taxi", ti: "택시 약 15분 → 호텔 (2대나 큰 차)" },
    ]},
    { id: "d2", label: "1/4(월)", sub: "메이지신궁 · 시부야 · 요미우리랜드", color: "#3a86ff", steps: [
      { m: "taxi", ti: "07:35 출발 · 택시 약 20분 (2대나 큰 차) → 오모테산도" },
      { t: "08:00", p: "panes", ti: "아침: 빵과 에스프레소와 (오모테산도 본점)", ds: "동네 줄 서는 빵집 · 문 여는 8시에 가면 덜 붐빔 · 두툼한 식빵 토스트·빵 · 가게가 작아 유모차는 접거나 테라스 쪽 · 1/4 영업과 아이 자리는 확인 못 함(작년 공지: 1/1부터 평소대로)", tags: [["chk", "영업 확인"]], links: [["공식", "https://bread-espresso.jp/"]] },
      { m: "taxi", ti: "택시 5분 → 하라주쿠 쪽 입구" },
      { t: "08:50", p: "meiji", ti: "메이지신궁 (아침이라 한적함)", ds: "하라주쿠 쪽 입구 → 본전 → 같은 입구로 나옴. 자갈길이지만 양쪽에 포장 띠, 다리 경사로 주의", tags: [["pram", "포장 띠로"], ["hist", "1920년 · 메이지 천황 재위 중 을사늑약(1905)·한일 병합(1910)"]] },
      { m: "taxi", ti: "택시 5~10분 (다케시타 출구 쪽은 가파름)" },
      { t: "10:00", p: "parco", ti: "포켓몬센터 시부야 + 닌텐도 도쿄", ds: "파르코 6층 · 문 열 때 가야 유모차가 편함 · 붐비면 번호표", tags: [["pram", "엘리베이터 7대"]], poke: 1 },
      { m: "walk", ti: "걸어서 10~15분" },
      { t: "11:30", p: "hikarie", ti: "점심: 디즈니 하베스트 마켓", ds: "히카리에 7층 · 키즈 플레이트 1,320엔 · 119석", tags: [["rsv", "예약 권장"]], links: [["TableCheck", "https://www.tablecheck.com/shops/disney-harvest-market/reserve"], ["공식", "https://d-harvestmarket.com/"]] },
      { m: "walk", ti: "걸어서 5분" },
      { t: "12:30", p: "scramble", ti: "스크램블 교차로", ds: "위에서 내려다보면 아이들이 더 신기해함" },
      { m: "walk", ti: "걸어서 5분" },
      { t: "12:50", p: "miyashita", ti: "미야시타 파크 옥상 공원 (쉬어 가기)", ds: "무료 · 놀이기구는 없음 · 잔디밭(약 1,000㎡)은 손질 중이면 못 들어감(2026-05 기사) · 스타벅스·벤치 · 유모차 길은 확인 못 함 · 아이들이 심심해하면 일찍 출발", tags: [["chk", "방한복 · 핫팩 챙기기"]] },
      { m: "taxi", ti: "14:20 출발 · 택시 약 50~60분 (추정 · 큰 차)" },
      { t: "15:20", p: "yomiuri", ti: "요미우리랜드 · 입장권만 · 밝을 때 한 바퀴 → 16시 점등", ds: "놀이기구는 안 탐(12/20 주인) · 입장권 어른 1,800엔 · 만 4세 1,000엔(온라인 1,600 · 800엔, よみランCLUB 가입 필요) · 1/4 10:00~20:30 · 16시부터 점등 · 16:41 해 짐 · 포켓몬 151마리 키워드 랠리 · 포케파크 표 없어도 됨 · 언덕 위 야외라 밤에 영하 가까이", tags: [["pram", "원내 경사로 OK · 유모차 대여 500엔"], ["chk", "두꺼운 방한복 · 핫팩"]], links: [["공식", "https://www.yomiuriland.com/jewellumination/"], ["요금", "https://www.yomiuriland.com/charge/"]] },
      { t: "18:00", p: "yomiuri", ti: "포켓몬 분수 쇼 (나미노 풀) → 원내에서 저녁", ds: "12/28~2/27 포켓몬 오리지널 버전 · 18:00 · 19:00 · 20:00 · 무료 · 포켓몬 151마리 키워드 랠리(완주하면 스티커)", poke: 1, links: [["포켓몬 행사", "https://www.yomiuriland.com/sp/2026/pokemon-yomiuriland/"], ["분수 쇼 시각", "https://www.yomiuriland.com/jewellumination/fountain/"]] },
      { t: "19:00", p: "yomiuri", ti: "19시 분수 쇼 보고 출발", ds: "아이들이 지치면 18시 쇼만 보고 일찍 출발" },
      { m: "taxi", ti: "택시 약 50~60분 (추정 · 2대나 큰 차)" },
      { t: "20:15", p: "hotel", ti: "호텔" },
    ]},
    { id: "d3", label: "1/5(화)", sub: "쓰키지 · 우에노 · 아키하바라", color: "#06a77d", steps: [
      { t: "08:30", p: "hotel", ti: "출발", ds: "아카바네바시역 나카노하시 출구 엘리베이터" },
      { m: "subway", ti: "오에도선 → 쓰키지시조 (3정거장, A1 출구 걸어서 5분)" },
      { t: "09:00", p: "tsukiji", ti: "아침 겸 점심: 스시쿠니 해산물 덮밥", ds: "블로그 식당 · 원조 우니동 · 아이는 계란·연어알·참치 고른 미니 덮밥 · 유모차 입장 · 4인 테이블 4개 · 수요일 휴무", tags: [["rsv", "전화 예약 03-3545-8234 (8~14시)"], ["pram", "유모차 OK"], ["chk", "연초 영업 확인"]], links: [TB("https://tabelog.com/tokyo/A1313/A131301/13108127/")] },
      { m: "walk", ti: "걸어서 2분" },
      { t: "10:00", p: "market", ti: "쓰키지 장외시장 · 터렛 커피", ds: "블로그에 나온 곳 · 다마고야키 꼬치(마루타케) · 걸으며 먹기 금지라 가게 앞에서 · 터렛 커피는 작아서 포장(평일 7~17시)", tags: [["pram", "골목이 붐빔"]], links: [["터렛 커피", "https://tabelog.com/tokyo/A1313/A131301/13162482/"], ["시장 달력", "https://www.tsukiji.or.jp/calendar/?date=2027-01"]] },
      { m: "subway", ti: "오에도선 쓰키지시조 → 우에노오카치마치 약 20분 (A6 엘리베이터)" },
      { t: "11:15", p: "zoo", ti: "우에노 동물원", ds: "벤텐몬으로 평지 입장 · 서원 → 이솝 다리 끝 엘리베이터 → 동원 · 판다 없음 · 미취학 무료", tags: [["pram", "모노레일 폐지 · 셔틀 11~16시"], ["hist", "공원 남쪽 사이고 동상: 1873 정한론"]] },
      { m: "walk", ti: "걸어서 5분" },
      { t: "13:00", p: "kahaku", ti: "간식 · 공룡 (선택)", ds: "박물관 식당 무세이온 공룡 파르페 · 지구관 지하 1층 공룡 화석 · 고등학생 이하 무료", links: [["무세이온", "https://www.seiyoken.co.jp/restaurant/kahaku/index.html"]] },
      { m: "jr", ti: "JR 야마노테선 우에노 → 이케부쿠로 약 20분 (추정) · 또는 택시" },
      { t: "14:00", p: "megatokyo", ti: "포켓몬센터 메가토쿄 + 피카추 스위츠", ds: "선샤인시티 알파 2층 · 10~20시 · 2026-08-24 재개장 · 1/4~6 무료 게임 체험회 『ぽこ あ ポケモン』(4명까지 함께 · 15분쯤 · 접수 16:00까지) · 피카추 스위츠는 예약 없는 테이크아웃, 유모차 OK · 시간이 남으면 같은 건물 선샤인 수족관(1/5 10~18시, 어른 2,600엔 · 만 4세 800엔)", poke: 1, tags: [["pram", "히가시이케부쿠로역 4번 출구가 엘리베이터 길 · 지하 통로 3분"]], links: [["매장", "https://shop.pokemon.co.jp/ja/shop/pokemoncenter-megatokyo/"], ["행사 달력", "https://shop.pokemon.co.jp/ja/shop/pokemoncenter-megatokyo/events/202611/000684.html"], ["피카추 스위츠", "https://www.pokemon-cafe.jp/ja/pikachu_sweets/"], ["수족관", "https://sunshinecity.jp/aquarium/ticket/"]] },
      { m: "jr", ti: "JR 야마노테선 이케부쿠로 → 아키하바라 약 25분 (추정)" },
      { t: "15:45", p: "yodobashi", ti: "엄마·아이들: 요도바시 6층 장난감·가챠", ds: "역과 바로 이어진 큰 매장이라 유모차 편함", tags: [["pram", "넓음"]] },
      { m: "walk", ti: "걸어서 3~5분" },
      { t: "15:45", p: "retro", ti: "아빠: 게임보이 · 레트로 디카", ds: "스루가야 게임관(시세) → BEEP(화요일 영업) → 슈퍼 포테이토 → 하드오프 1호점(정크 디카)", links: [["게임보이 체크리스트", "./shopping/"]] },
      { m: "jr", ti: "JR 아키하바라 → 도쿄역 약 5분 (추정) · 마루노우치 쪽 출구" },
      { t: "17:00", p: "marunaka", ti: "마루노우치 나카도리 일루미네이션 (걸으며 30분)", ds: "무료 · 2026-11-12~2027-02-14 · 16:00~23:00 점등 · 유라쿠초~오테마치 약 1.2km 가로수가 샴페인 골드 · 해 진 뒤(16:40쯤)라 바로 켜져 있음 · 남쪽 끝 히비야 나카도리도 2/28까지 16:00~23:00 점등", tags: [["chk", "방한복"]], links: [["공식", "https://www.marunouchi.com/lp/brightholiday2026/"], ["히비야", "https://www.hibiya.tokyo-midtown.com/xmas/"]] },
      { m: "subway", ti: "도에이 미타선 오테마치 → 미타 약 10분 (추정)" },
      { t: "18:15", p: "takechan", ti: "저녁: 타케짱 꼬치튀김", ds: "블로그 식당 · 미타역 A3 2분 · 오사카식 쿠시아게 · 서서 먹는 카운터 8석 + 테이블 20석 · 금연 · 화~금 16:30~ · 카드 안 됨(현금·QR 결제) · 안 되면 다이마루 12층 츠바메 그릴·폴 보퀴즈", tags: [["rsv", "예약 (테이블로)"], ["chk", "연초 영업·아이 동반 확인"]], links: [TB("https://tabelog.com/tokyo/A1314/A131402/13007193/"), ["예약(핫페퍼)", "https://www.hotpepper.jp/strJ000120126/"], ["X 공지", "https://x.com/takechan_mita"]] },
      { m: "taxi", ti: "택시 5분" },
      { t: "19:30", p: "hotel", ti: "호텔 · 에어부산 모바일 체크인(19:05부터)", ds: "4명 붙은 자리로 좌석 지정" },
    ]},
    { id: "d4", label: "1/6(수)", sub: "긴자 · 니혼바시 · 귀국", color: "#8338ec", steps: [
      { t: "08:00", p: "hotel", ti: "팡메종 온라인 순번 등록", ds: "8시부터 접수한다는 후기가 있음 · 방법은 확인 필요", tags: [["chk", "순번 방법 확인"]] },
      { t: "09:00", p: "hotel", ti: "체크아웃 · 짐 맡김", ds: "다이몬역까지 걸어서 약 10분 (A1 엘리베이터)" },
      { m: "subway", ti: "아사쿠사선 다이몬 → 히가시긴자 약 5분 (A7 출구)" },
      { t: "09:30", p: "painmaison", ti: "팡메종 긴자 소금빵", ds: "블로그 식당 · 8:30~19:00 · 화요일 휴무 · 줄이 길어 포장 · 아이 동반 가능", tags: [["chk", "줄"]], links: [TB("https://tabelog.com/tokyo/A1301/A130101/13265877/"), ["공식", "https://shiopan-maison.com/"]] },
      { m: "subway", ti: "아사쿠사선 히가시긴자 → 니혼바시 약 3분" },
      { t: "10:30", p: "dx", ti: "포켓몬센터 도쿄 DX", ds: "역 B1 출구 앞 엘리베이터 → 다카시마야 본관 지하 1층 → 8층 연결 통로 → 동관 5층 · 포켓몬 카페는 취소분이 나올 때만", poke: 1, tags: [["pram", "엘리베이터 길 있음"]], links: [["카페 예약", "https://reserve.pokemon-cafe.jp/"]] },
      { m: "walk", ti: "주오도리 따라 걸어서 약 10분 (평지)" },
      { t: "11:45", p: "tsujihan", ti: "점심: 츠지한 해산물 덮밥 + 도미 국물 오차즈케", ds: "덮밥을 먹다가 마지막에 도미 육수를 부어 오차즈케로 · 예약 안 받음, 줄 · 무로마치점은 테이블 8석(본점은 카운터 12석·현금만이라 유모차 2대엔 무로마치점) · 우메 1,350 · 다케 1,850 · 마쓰 2,500엔 · 키즈 메뉴 없음, 아이는 나눠 먹기 · 1/5 스시쿠니와 메뉴가 겹침", tags: [["chk", "줄"]], links: [["공식", "https://www.tsujihan-jp.com/"]] },
      { m: "taxi", ti: "택시 15분" },
      { t: "13:20", p: "hotel", ti: "짐 찾고 로비에서 쉬기" },
      { m: "taxi", ti: "택시 10분 (2대나 큰 차)" },
      { t: "15:05", p: "daiichi", ti: "리무진 버스 → 나리타 T1", ds: "16:55쯤 도착 · 짐 부치기 전에 면세 키오스크 · 19:05 BX266", tags: [["rsv", "리무진 예약"]] },
      { m: "bus", ti: "리무진 약 1시간 50분" },
      { t: "16:55", p: "narita", ti: "나리타 T1 → 19:05 에어부산 BX266" },
    ]},
  ];

  const root = document.getElementById("gm");
  if (!root || !window.L) return;
  const tabs = root.querySelector(".gm-tabs");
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

  function renderTimeline(day) {
    root.style.setProperty("--day", day.color);
    tl.style.setProperty("--day", day.color);
    let num = 0; const seen = {};
    const items = day.steps.map((s, i) => {
      if (s.m) { const M = MODE[s.m]; return `<li class="gm-step move" data-i="${i}"><div class="ic">${M.ic}</div><div class="bd"><div class="ti">${esc(s.ti)}</div></div></li>`; }
      const p = P[s.p]; let n = "";
      if (p.k !== "home" && p.k !== "far") { if (!seen[s.p]) seen[s.p] = ++num; n = seen[s.p]; }
      const cls = ["gm-step", p.k === "poke" ? "poke" : "", p.k === "food" ? "food" : ""].join(" ");
      const tags = (s.tags || []).map(([c, x]) => `<span class="tg ${c}">${esc(x)}</span>`).join("");
      return `<li class="${cls}" data-i="${i}" data-p="${s.p}"><div class="ic">${p.ic}<em>${n || (p.k === "home" ? "H" : "")}</em></div><div class="bd"><div class="t">${esc(s.t || "")}</div><div class="ti">${esc(s.ti)}</div>${s.ds ? `<div class="ds">${esc(s.ds)}</div>` : ""}${tags ? `<div>${tags}</div>` : ""}${s.links ? `<div class="lk">${linkHtml(s.links)}</div>` : ""}</div></li>`;
    }).join("");
    tl.innerHTML = `<div class="gm-tl-head"><h3>${esc(day.label)} · ${esc(day.sub)}</h3><span>항목을 누르면 그 구간을 따라 이동합니다</span></div><ol class="gm-steps">${items}</ol>`;
    const segs = day.segs;
    const arrive = (i) => {
      const s = day.steps[i];
      Object.values(markers).forEach((m) => m.getElement() && m.getElement().classList.remove("hl"));
      const mk = markers[s.p];
      if (mk) { if (mk.getElement()) mk.getElement().classList.add("hl"); mk.setPopupContent(popupHtml(s, day)).openPopup(); }
    };
    tl.querySelectorAll(".gm-step[data-i]").forEach((el) => el.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      const i = +el.dataset.i;
      tl.querySelectorAll(".gm-step.on").forEach((x) => x.classList.remove("on"));
      el.classList.add("on");
      map.closePopup();
      root.scrollIntoView({ behavior: "smooth", block: "start" });
      const sg = segs.find((g) => g.to === i || g.mi === i);
      if (sg) { travel(sg, () => arrive(sg.to)); return; }
      clearMove();
      const s = day.steps[i];
      if (s.p) { map.flyTo(P[s.p].ll, 16, { duration: 0.8 }); setTimeout(() => arrive(i), 850); }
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
      tl.innerHTML = `<div class="gm-tl-head"><h3>전체 동선</h3><span>날짜를 누르면 그날 경로와 순서가 나옵니다</span></div>` +
        `<ol class="gm-steps">${DAYS.map((d) => `<li class="gm-step" data-d="${d.id}" style="--day:${d.color}"><div class="ic" style="background:${d.color};color:#fff">${esc(d.label.slice(0, 3))}</div><div class="bd"><div class="t">${esc(d.label)}</div><div class="ti">${esc(d.sub)}</div><div class="ds">${esc(d.steps.filter((s) => s.p && P[s.p].k !== "home").map((s) => P[s.p].n).filter((v, i, a) => a.indexOf(v) === i).join(" → "))}</div></div></li>`).join("")}</ol>`;
      tl.querySelectorAll(".gm-step[data-d]").forEach((el) => el.addEventListener("click", () => show(el.dataset.d)));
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

  tabs.innerHTML = `<button class="gm-tab gm" data-id="all" style="--day:#ef476f">전체<small>4일</small></button>` +
    DAYS.map((d) => `<button class="gm-tab gm" data-id="${d.id}" style="--day:${d.color}">${esc(d.label)}<small>${esc(d.sub)}</small></button>`).join("");
  tabs.querySelectorAll(".gm-tab").forEach((b) => b.addEventListener("click", () => show(b.dataset.id)));
  show("d1");
  zoomCls();
})();
