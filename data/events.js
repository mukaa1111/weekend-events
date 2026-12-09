// 행사 데이터. 중괄호 한 묶음이 행사 1건입니다.
// 날짜는 "연-월-일" 형식. 하루짜리 행사는 start와 end를 같게 적습니다.
//
// region   : "대전" | "근교" | "전국"
// cost     : "무료" | "유료" | "일부 유료"
// tags     : "과학"(과학·만들기·코딩) "야외"(운동·야외·자연) "예술"(예술·공연·전시) "축제"(축제·역사·도서관)
// big      : true 이면 "미리 체크할 큰 행사"에 들어갑니다
// verified : false 이면 "확인 필요" 표시 (공식 페이지에서 날짜를 직접 확인하지 못한 정보)
// indoor   : true(실내) | false(야외) | "both"(실내+야외). 비 와도 갈 수 있는지 기준. 필터 "비 와도 OK"와 비 예보 추천에 씁니다
// travel   : (선택) "차 40분"처럼 대전에서 가는 시간. 비워 두면 화면이 city 이름으로 기준표(세종 40분, 청주 1시간, 서울 KTX 1시간 …)를 써서 보여줍니다
// image    : 공식 포스터 이미지 주소 (https://…, 있을 때만). 카드 왼쪽 섬네일로 보이고, 안 열리면 분야 아이콘이 대신 보입니다
// applyStart / deadline : 접수 시작일 / 접수 마감일 ("연-월-일", 있을 때만). applyTime : 접수 시작 시각 ("10:00"). applyNote : 접수 방법 한 줄
//   → 7일 안에 마감·시작하는 것은 화면 맨 위 "예약 서두르기"와 텔레그램 알림에 나옵니다
// closed   : (선택) true 이면 "지금은 신청할 수 없음"(인원 마감·매진·접수 종료). 화면에서 맨 아래 "접수가 끝난 행사"로 접히고 추천에서 빠집니다.
//            적지 않으면 화면이 알아서 판단합니다: 예약이 필요한데 deadline이 지났으면 마감으로 봅니다.
//            deadline이 지났어도 현장 접수가 되면 closed: false 라고 적습니다.
// closedNote : (선택) 마감 사유 한 줄. 예) "두 회차 모두 인원 마감 (11/9 확인)"
//
// 마지막 수집: 2026-12-10

// 화면 맨 위 "마지막 수집" 표시에 쓰는 값. 수집할 때마다 날짜·시각(한국 시간)을 갱신합니다.
window.LAST_UPDATED = "2026-12-10 07:30";

// 화면 맨 위 "이번 주말 추천 3곳". 수집할 때마다 다음 토·일 기준으로 다시 고릅니다 (텔레그램 추천 3곳과 같은 것).
//   weekend : 그 주말의 토요일 날짜. 이 날짜가 이번 주 토요일과 다르면 화면이 무시하고 자동으로 고릅니다.
//   items   : 최대 3개. id는 아래 행사의 id, why는 "왜 이걸 추천하는지" 한 줄 (40자 안쪽)
//   마감됐거나 끝난 행사가 들어 있으면 화면이 빼고, 빈 자리는 자동으로 채웁니다 (무료·예약 불필요·이번 주말만 하는 것 우선).
window.PICKS = {
  weekend: "2026-12-12",
  items: [
    { id: "2026-12-daejeon-science-magic-talk", why: "과학관 마술쇼+양자 토크, 일요일 실내 공연" },
    { id: "2026-12-daejeon-pansori-jara", why: "판소리 동화 콘서트, 토 11시·14시, 예매 가능" },
    { id: "2026-12-daejeon-museum-folk-play", why: "무료 전통놀이 체험, 토요일 운영. 12월분 접수중" }
  ]
};

window.EVENTS = [

  // ───────────── 대전 ─────────────
  {
    id: "2026-11-daejeon-namu-playground",
    title: "나무상상놀이터 개인예약 (11~12월 토·일)",
    start: "2026-11-08", end: "2026-12-20",
    time: "시간 미확인",
    place: "나무상상놀이터 (대전 OK예약 시설)", city: "대전", region: "대전",
    cost: "유료", price: "현장결제 (요금은 예약 페이지 확인)", reservation: true, ages: "미표기 (어린이 놀이시설)",
    applyStart: "2026-10-31", deadline: "2026-12-18", applyNote: "OK예약 선착순",
    tags: ["야외", "과학"],
    indoor: "both",
    url: "https://www.daejeon.go.kr/okr2019/OkrExpList.do?menuSeq=8200", source: "대전광역시 OK예약서비스",
    note: "토·일 운영(11/8~12/20), 접수 10/31~12/18 선착순. 운영 시간·장소 상세는 예약 페이지에서 확인 필요.",
    big: false, verified: true
  },

  {
    id: "2026-11-daejeon-119-experience",
    title: "대전119시민체험센터 11~12월 체험 (평일·토요일)",
    start: "2026-11-03", end: "2026-12-31",
    time: "시간 미확인 (예약 페이지 회차 확인)",
    place: "대전119시민체험센터", city: "대전", region: "대전",
    cost: "무료", price: "", reservation: true, ages: "전연령 (어린이 체험 가능)",
    applyStart: "2026-10-01", deadline: "2026-12-31", applyNote: "OK예약 선착순 (12월분 접수중, 11/26 확인)",
    tags: ["과학", "야외"],
    indoor: true,
    url: "https://www.daejeon.go.kr/okr2019/expRsvtList.do?menuSeq=8200", source: "대전광역시 OK예약서비스",
    note: "화~토 운영(일·월 휴무). 화재·지진 등 안전체험. 회차·정원은 예약 페이지에서 확인.",
    big: false, verified: true
  },
  {
    id: "2026-11-daejeon-wood-culture-kids",
    title: "대전목재문화체험장 아동반 (10~12월 목공 체험)",
    start: "2026-11-03", end: "2026-12-25",
    time: "시간 미확인",
    place: "대전목재문화체험장", city: "대전", region: "대전",
    cost: "유료", price: "현장결제 (요금 예약 페이지 확인)", reservation: true, ages: "아동 (연령 미확인)",
    applyStart: "2026-09-01", deadline: "2026-12-25", applyNote: "OK예약",
    tags: ["과학", "예술"],
    indoor: true,
    url: "https://www.daejeon.go.kr/okr2019/expRsvtList.do?menuSeq=8200", source: "대전광역시 OK예약서비스",
    note: "화~일 운영. 아동반·초급반 목공 만들기. 회차별 일정·연령은 예약 페이지에서 재확인 필요.",
    big: false, verified: true
  },
  {
    id: "2026-11-daejeon-insect-model",
    title: "대전곤충생태관 곤충모형 만들기 체험",
    start: "2026-11-10", end: "2026-12-11",
    time: "화~금 (회차 시간은 OK예약 확인)",
    place: "대전곤충생태관", city: "대전", region: "대전",
    cost: "무료", price: "", reservation: true, ages: "미확인 (어린이 체험)",
    deadline: "2026-12-10", applyNote: "OK예약 선착순 (접수중)",
    tags: ["과학"],
    indoor: true,
    url: "https://www.daejeon.go.kr/okr2019/expRsvtList.do?menuSeq=8200&searchType=02&keyword=곤충", source: "대전광역시 OK예약서비스(체험)",
    note: "화~금 운영(주말 아님). 이용기간 9/18~12/11. 대상 연령은 목록에 없음.",
    big: false, verified: true
  },
  {
    id: "2026-12-daejeon-nutcracker",
    title: "유니버설발레단 발레 〈호두까기인형〉 (대전예술의전당)",
    start: "2026-12-11", end: "2026-12-12",
    time: "시간 미확인",
    place: "대전예술의전당", city: "대전 서구", region: "대전",
    cost: "유료", price: "미확인", reservation: true, ages: "미확인 (가족 공연)",
    tags: ["예술"],
    indoor: true,
    url: "https://v.daum.net/v/20260115164438376", source: "대전예술의전당 2026 시즌 기사 (1월)",
    note: "시즌 라인업 기사 기준. 예매처·가격은 대전예술의전당 공지 확인 필요.",
    big: false, verified: false
  },
  {
    id: "2026-12-daejeon-museum-folk-play",
    title: "대전시립박물관 우리놀이터 12월 예약 (전통놀이 체험)",
    start: "2026-12-01", end: "2026-12-31",
    time: "화~토 (회차는 OK예약 확인)",
    place: "대전시립박물관 우리놀이터", city: "대전 유성구", region: "대전",
    cost: "무료", price: "", reservation: true, ages: "전연령",
    applyStart: "2026-11-10", deadline: "2026-12-30", applyNote: "OK예약 체험 선착순 (접수중)",
    tags: ["축제"],
    indoor: true,
    url: "https://www.daejeon.go.kr/okr2019/expRsvtList.do?menuSeq=8200&searchType=02&keyword=우리놀이터", source: "대전광역시 OK예약서비스(체험)",
    note: "겨울방학 전에 미리 예약. 월요일 휴관. 11월분(~11/30)은 별도 항목.",
    big: false, verified: true
  },
  {
    id: "2026-12-daejeon-secret-juju",
    title: "쇼뮤지컬 〈시크릿쥬쥬 : 별의보석〉 (대전)",
    start: "2026-12-25", end: "2026-12-25",
    time: "11:00 / 14:00 / 16:30 (70분)",
    place: "평송청소년문화센터 대극장", city: "대전 서구", region: "대전",
    cost: "유료", price: "R 6.6만 / S 4.4만원", reservation: true, ages: "24개월 이상",
    applyNote: "놀티켓 예매",
    tags: ["예술"],
    indoor: true,
    url: "https://nol.yanolja.com/ticket/products/26013206", source: "예매 사이트(놀티켓)",
    note: "크리스마스 당일 공연. 대상이 어린 편이라 초2에겐 다소 유아적일 수 있음.",
    big: false, verified: false
  },
  {
    id: "2026-12-daejeon-egg-doctor-amazon",
    title: "뮤지컬 〈에그박사와 아마존 대탐험〉 (한밭대학교 아트홀)",
    start: "2026-12-19", end: "2026-12-20",
    time: "11:00 / 14:00 / 16:30",
    place: "한밭대학교 아트홀", city: "대전 유성구", region: "대전",
    cost: "유료", price: "R석 49,900원", reservation: true, ages: "전체 관람가",
    applyNote: "예매처에서 예매",
    tags: ["예술", "과학"],
    indoor: true,
    url: "https://www.yugacrew.com/crewletter/daejeon-kids-performances-december-2026", source: "육아 블로그(유가크루) 12월 대전 어린이 공연 정리",
    note: "과학 탐험 소재 어린이 뮤지컬. 예매처·회차는 재확인 필요.",
    big: false, verified: false
  },
  {
    id: "2026-12-daejeon-youth-choir-christmas",
    title: "대전시립청소년합창단 정기연주회 〈우리들의 크리스마스 파티〉",
    start: "2026-12-19", end: "2026-12-19",
    time: "17:00",
    place: "대전예술의전당", city: "대전 서구", region: "대전",
    cost: "유료", price: "R 1만 / S 7천 / A 5천원", reservation: true, ages: "만 7세 이상",
    applyNote: "예매처에서 예매",
    tags: ["예술"],
    indoor: true,
    url: "https://www.yugacrew.com/crewletter/daejeon-kids-performances-december-2026", source: "육아 블로그(유가크루) 12월 대전 어린이 공연 정리",
    note: "저렴한 크리스마스 합창 공연, 7세 이상 관람. 공식 공지 재확인 필요.",
    big: false, verified: false
  },
  {
    id: "2026-12-daejeon-pansori-jara",
    title: "판소리 동화 콘서트 〈자라는 자라〉 (연정국악원)",
    start: "2026-12-12", end: "2026-12-12",
    time: "11:00 / 14:00 (약 60분)",
    place: "연정국악원 큰마당", city: "대전 서구", region: "대전",
    cost: "유료", price: "R석 2만원 / S석 1만원", reservation: true, ages: "3세 이상",
    applyNote: "OK예약 공연 예매",
    tags: ["예술"],
    indoor: true,
    url: "https://www.daejeon.go.kr/okr2019/pblcFcltList.do?menuSeq=8900", source: "대전광역시 OK예약서비스(공연/전시)",
    note: "판소리로 듣는 동화 공연. 3세 이상이라 초2에겐 다소 쉬울 수 있음.",
    big: false, verified: true
  },
  {
    id: "2026-12-daejeon-science-special-lecture",
    title: "국립중앙과학관 별의별 과학특강 12월",
    start: "2026-12-19", end: "2026-12-19",
    time: "시간 미확인",
    place: "국립중앙과학관 사이언스홀", city: "대전 유성구", region: "대전",
    cost: "무료", price: "미확인", reservation: true, ages: "미확인",
    applyNote: "과학관 누리집 행사안내 확인 (접수 방법 공고 미확인)",
    tags: ["과학"],
    indoor: true,
    url: "https://www.science.go.kr/mps/1070/bbs/431/moveBbsNttList.do", source: "국립중앙과학관 행사안내",
    note: "12/19(토) 사이언스홀 특강. 대상·접수는 공지 상세에서 확인 필요.",
    big: false, verified: true
  },
  {
    id: "2026-12-daejeon-science-great-meeting",
    title: "국립중앙과학관 연말·크리스마스 행사 〈위대한 만남: 과학으로 만나다〉",
    start: "2026-12-25", end: "2026-12-27",
    time: "시간 미확인",
    place: "국립중앙과학관 과학기술관·자연사관", city: "대전 유성구", region: "대전",
    cost: "무료", price: "미확인", reservation: false, ages: "미확인",
    tags: ["과학"],
    indoor: true,
    url: "https://www.science.go.kr/mps/1070/bbs/431/moveBbsNttList.do", source: "국립중앙과학관 행사안내",
    note: "크리스마스 연휴 3일간 연말 시즌 행사. 프로그램·접수는 공지 상세 확인 필요.",
    big: true, verified: true
  },
  {
    id: "2026-12-daejeon-painters-family",
    title: "가족퍼포먼스 〈페인터즈〉 (대전 OK예약 공연)",
    start: "2026-12-25", end: "2026-12-25",
    time: "14:00 / 17:00",
    place: "대전 (공연장은 OK예약 공연 목록 확인)", city: "대전", region: "대전",
    cost: "유료", price: "R석 3만원 / S석 2만원", reservation: true, ages: "5세 이상",
    applyNote: "OK예약 공연 예매 (12/3 예매 가능 확인)",
    tags: ["예술"],
    indoor: true,
    url: "https://www.daejeon.go.kr/okr2019/pblcFcltList.do?menuSeq=8900", source: "대전광역시 OK예약서비스(공연/전시)",
    note: "크리스마스 당일 가족 퍼포먼스. 미술 소재 논버벌 공연.",
    big: false, verified: true
  },
  {
    id: "2026-12-daejeon-yeonjeong-yearend",
    title: "대전시립연정국악단 제201회 정기공연 〈송년음악회〉",
    start: "2026-12-18", end: "2026-12-18",
    time: "19:30",
    place: "대전 (연정국악원)", city: "대전 서구", region: "대전",
    cost: "유료", price: "R 3만 / S 2만 / A 1만원", reservation: true, ages: "초등학생 이상",
    applyNote: "OK예약 공연 예매 (12/3 예매 가능 확인)",
    tags: ["예술"],
    indoor: true,
    url: "https://www.daejeon.go.kr/okr2019/pblcFcltList.do?menuSeq=8900", source: "대전광역시 OK예약서비스(공연/전시)",
    note: "금요일 저녁 공연. 초등학생 이상 관람.",
    big: false, verified: true
  },
  {
    id: "2026-12-daejeon-science-magic-talk",
    title: "국립중앙과학관 과학토크⊕마술쇼 〈양자, 마술에 얽히다〉",
    start: "2026-12-13", end: "2026-12-13",
    time: "시간 미확인",
    place: "국립중앙과학관 사이언스홀", city: "대전 유성구", region: "대전",
    cost: "무료", price: "미확인 (주차료 별도)", reservation: true, ages: "미확인",
    applyNote: "과학관 누리집 행사안내 확인 (접수 방법 공고 미확인)",
    tags: ["과학", "예술"],
    indoor: true,
    image: "https://www.science.go.kr/mps/bbs/431/T/getbbsNttImage.do?atchmnflSn=79392",
    url: "https://www.science.go.kr/mps/1070/bbs/431/moveBbsNttList.do", source: "국립중앙과학관 행사안내",
    note: "마술로 풀어 보는 양자 이야기 공연. 대상·시간·접수는 공지 상세에서 확인 필요.",
    big: false, verified: true
  },
  {
    id: "2026-12-daejeon-carol-festa",
    title: "크리스마스 영화음악&캐롤 FESTA (대전예술의전당 아트홀)",
    start: "2026-12-20", end: "2026-12-20",
    time: "15:00 (120분, 인터미션 15분)",
    place: "대전예술의전당 아트홀", city: "대전 서구", region: "대전",
    cost: "유료", price: "R 10만 / S 8만 / A 6만원 (같은 날 캐롤 콘서트는 4만원)", reservation: true, ages: "5세 이상 (2021년생 이전)",
    applyNote: "놀티켓 예매",
    tags: ["예술"],
    indoor: true,
    url: "https://nol.yanolja.com/ticket/products/26009004", source: "예매 사이트(놀티켓)",
    note: "크리스마스 영화음악 연주회. 입장 시 생년월일 확인 자료 지참.",
    big: false, verified: false
  },
  {
    id: "2026-12-daejeon-disney-ghibli",
    title: "디즈니와 지브리 오케스트라 콘서트 〈크리스마스 판타지〉 (대전예술의전당)",
    start: "2026-12-27", end: "2026-12-27",
    time: "시간 미확인",
    place: "대전예술의전당", city: "대전 서구", region: "대전",
    cost: "유료", price: "5만~10만원 (등급별)", reservation: true, ages: "만 4세 이상",
    applyNote: "예매처에서 예매",
    tags: ["예술"],
    indoor: true,
    url: "https://www.yugacrew.com/crewletter/daejeon-kids-performances-december-2026", source: "육아 블로그(유가크루) 12월 대전 어린이 공연 정리",
    note: "아는 곡이 많아 아이와 보기 좋은 연말 콘서트. 공식 공지 재확인 필요.",
    big: false, verified: false
  },
  {
    id: "2026-12-daejeon-balloon-show",
    title: "어린이 벌룬쇼 〈상상풍선마술단〉 (대전중구문화원)",
    start: "2026-12-25", end: "2026-12-25",
    time: "시간 미확인",
    place: "대전중구문화원", city: "대전 중구", region: "대전",
    cost: "유료", price: "3.5만원", reservation: true, ages: "전체 관람가",
    applyNote: "예매처에서 예매",
    tags: ["예술"],
    indoor: true,
    url: "https://www.yugacrew.com/crewletter/daejeon-kids-performances-december-2026", source: "육아 블로그(유가크루) 12월 대전 어린이 공연 정리",
    note: "풍선 마술 공연. 대상이 어린 편. 회차·예매처 재확인 필요.",
    big: false, verified: false
  },
  {
    id: "2026-12-daejeon-yuseong-light-street",
    title: "유성온천 빛의 거리 (대학로·유성온천공원)",
    start: "2026-11-30", end: "2027-01-31",
    time: "저녁 점등 (시간 미확인)",
    place: "유성 대학로 및 유성온천공원 일원", city: "대전 유성구", region: "대전",
    cost: "무료", price: "", reservation: false, ages: "전연령",
    tags: ["축제", "야외"],
    indoor: false,
    url: "https://www.yugacrew.com/crewletter/kids-events-2026-12", source: "검색 결과(유성구 축제 안내)",
    note: "겨울 조명 거리. 야외라 방한 필요. 크리스마스축제(12/4~6)는 종료.",
    big: false, verified: false
  },
  // ───────────── 근교 ─────────────


  {
    id: "2026-12-cheongju-frozen",
    title: "가족 뮤지컬 <겨울왕국> (청주아트홀)",
    start: "2026-12-20", end: "2026-12-20",
    time: "11:00, 14:00, 16:00, 18:00",
    place: "청주아트홀", city: "청주", region: "근교",
    cost: "유료", price: "미확인", reservation: true, ages: "전연령 (가족)",
    tags: ["예술"],
    indoor: true,
    url: "https://www.cheongju.go.kr/ac/selectTnAhPblprfrListU3.do?key=16202", source: "청주예술의전당 연간공연정보",
    note: "12/18(금) 10:20 <크리스마스캐롤-스쿠루지>(대공연장)도 있음. 가격·예매처 미표기.",
    big: false, verified: true
  },
  {
    id: "2026-12-cheongju-santa-rudolph",
    title: "어린이 뮤지컬 〈산타와 루돌프〉 (청주아트홀)",
    start: "2026-12-25", end: "2026-12-26",
    time: "12/25 11:00·14:00·16:00 / 12/26 11:00·14:00",
    place: "청주아트홀", city: "청주", region: "근교",
    cost: "유료", price: "미확인", reservation: true, ages: "어린이 가족",
    applyNote: "청주예술의전당 예매안내 참고",
    tags: ["예술"],
    indoor: true,
    url: "https://www.cheongju.go.kr/ac/selectTnAhPblprfrListU3.do?key=16202", source: "청주예술의전당 연간공연정보",
    note: "크리스마스 연휴 공연. 가격·예매처는 예매안내에서 확인.",
    big: false, verified: true
  },
  {
    id: "2026-12-nonsan-gotgam-festival",
    title: "논산양촌곶감축제",
    start: "2026-12-11", end: "2026-12-13",
    time: "매일 10:00~18:00",
    place: "논산 양촌면 양촌리 체육공원 일원", city: "논산", region: "근교",
    cost: "무료", price: "체험·먹거리는 현장 확인", reservation: false, ages: "전연령",
    tags: ["축제", "야외"],
    indoor: false,
    url: "https://www.mcst.go.kr/site/s_culture/festival/festivalList.jsp?pSido=13&pOrder=01up&pCurrentPage=1", source: "문체부 축제 DB (충남 필터)",
    note: "곶감 시식·체험 지역 축제. 야외라 방한 필요. 일정은 지자체 사정으로 바뀔 수 있음.",
    big: true, verified: true
  },
  {
    id: "2026-12-sejong-santa-bremen",
    title: "크리스마스 뮤지컬 〈산타클로스와 브레멘음악대〉 (세종 조치원)",
    start: "2026-12-25", end: "2026-12-26",
    time: "11:00 / 14:00 / 16:00",
    place: "세종 조치원 공연장 (예매처 확인)", city: "세종", region: "근교",
    cost: "유료", price: "미확인", reservation: true, ages: "미확인 (가족)",
    applyNote: "놀티켓 예매",
    tags: ["예술"],
    indoor: true,
    url: "https://nol.yanolja.com/ticket/products/26014139", source: "예매 사이트(놀티켓)",
    note: "예매 사이트 정보만 확인. 공연장·가격·관람연령은 예매 페이지에서 재확인 필요.",
    big: false, verified: false
  },
  // ───────────── 전국 (큰 행사만) ─────────────
  {
    id: "2026-12-seoul-lantern-festival",
    title: "2026 서울빛초롱축제 (청계천)",
    start: "2026-12-11", end: "2027-01-31",
    time: "시간 미확인",
    place: "청계광장~삼일교 청계천 일대", city: "서울", region: "전국",
    cost: "무료", price: "", reservation: false, ages: "전연령",
    tags: ["축제", "야외"],
    indoor: false,
    url: "https://festival.seoul.go.kr", source: "펀서울(서울시 축제 포털)",
    note: "서울윈터페스티벌·서울라이트와 같은 날 시작. 야외라 방한 필요. 대전에서 KTX 1시간.",
    big: true, verified: true
  },
  {
    id: "2026-12-daejeon-edu-cooking-class",
    title: "대전학생교육문화원 겨울 특강 크리스마스 쿠킹 클래스",
    start: "2026-12-05", end: "2026-12-12",
    time: "12/5·12/12(토) 14:00~15:30 (2회)",
    place: "대전학생교육문화원", city: "대전 동구", region: "대전",
    cost: "무료", price: "", reservation: true, ages: "7세~초2 (12명)",
    applyStart: "2026-11-23", applyTime: "10:00", deadline: "2026-11-30", applyNote: "문화원 누리집 > 프로그램 > 강좌·행사, 전자 추첨 (확정 12/2)",
    tags: ["과학"],
    indoor: true,
    url: "https://dsecc.djsch.kr/djsecc/lm/appl/lectList.do?mi=1115", source: "직접 요청(텔레그램 사진) / 대전학생교육문화원",
    note: "회신으로 요청한 행사. 크리스마스 쿠키·컵케이크 만들기. 문의 042-229-1443",
    big: true, verified: true
  },
  {
    id: "2026-12-daejeon-edu-winter-garden",
    title: "대전학생교육문화원 겨울 특강 겨울 자연을 담은 원예교실",
    start: "2026-12-07", end: "2026-12-14",
    time: "12/7·12/14(월) 15:30~17:00 (2회)",
    place: "대전학생교육문화원", city: "대전 동구", region: "대전",
    cost: "무료", price: "", reservation: true, ages: "초1~초4 (12명)",
    applyStart: "2026-11-23", applyTime: "10:00", deadline: "2026-11-30", applyNote: "문화원 누리집 > 프로그램 > 강좌·행사, 전자 추첨 (확정 12/2)",
    tags: ["과학", "야외"],
    indoor: true,
    url: "https://dsecc.djsch.kr/djsecc/lm/appl/lectList.do?mi=1115", source: "직접 요청(텔레그램 사진) / 대전학생교육문화원",
    note: "회신으로 요청한 행사. 겨울 식물 탐색 후 크리스마스 리스 만들기. 평일 방과후 시간",
    big: true, verified: true
  }
];
