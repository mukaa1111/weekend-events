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
// 마지막 수집: 2026-12-24

// 화면 맨 위 "마지막 수집" 표시에 쓰는 값. 수집할 때마다 날짜·시각(한국 시간)을 갱신합니다.
window.LAST_UPDATED = "2026-12-24 07:20";

// 화면 맨 위 "이번 주말 추천 3곳". 수집할 때마다 다음 토·일 기준으로 다시 고릅니다 (텔레그램 추천 3곳과 같은 것).
//   weekend : 그 주말의 토요일 날짜. 이 날짜가 이번 주 토요일과 다르면 화면이 무시하고 자동으로 고릅니다.
//   items   : 최대 3개. id는 아래 행사의 id, why는 "왜 이걸 추천하는지" 한 줄 (40자 안쪽)
//   마감됐거나 끝난 행사가 들어 있으면 화면이 빼고, 빈 자리는 자동으로 채웁니다 (무료·예약 불필요·이번 주말만 하는 것 우선).
window.PICKS = {
  weekend: "2026-12-26",
  items: [
    { id: "2026-12-daejeon-science-great-meeting", why: "무료 연말 과학 행사, 크리스마스 연휴 3일. 예약 없이 가면 돼요" },
    { id: "2026-12-daejeon-citizen-gugak-heung", why: "토요일 오후 국악 관현악, 5천원. 실내 공연" },
    { id: "2026-12-daejeon-museum-folk-play", why: "무료 전통놀이 체험, 토요일 운영. 12월분 접수중" }
  ]
};

window.EVENTS = [

  // ───────────── 대전 ─────────────
  {
    id: "2026-11-daejeon-119-experience",
    title: "대전119시민체험센터 11~12월 체험 (평일·토요일)",
    start: "2026-11-03", end: "2026-12-31",
    time: "시간 미확인 (예약 페이지 회차 확인)",
    place: "대전119시민체험센터", city: "대전", region: "대전",
    cost: "무료", price: "", reservation: true, ages: "전연령 (어린이 체험 가능)",
    applyStart: "2026-10-01", deadline: "2026-12-31", applyNote: "OK예약 선착순 (12월분 접수중, 12/21 확인)",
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
    id: "2027-01-daejeon-museum-folk-play",
    title: "대전시립박물관 우리놀이터 1월 예약 (전통놀이 체험)",
    start: "2027-01-05", end: "2027-01-30",
    time: "화~토 (회차는 OK예약 확인)",
    place: "대전시립박물관 우리놀이터", city: "대전 유성구", region: "대전",
    cost: "무료", price: "", reservation: true, ages: "전연령",
    applyStart: "2026-12-08", deadline: "2027-01-29", applyNote: "OK예약 체험 선착순 (접수중, 12/21 확인)",
    tags: ["축제"],
    indoor: true,
    url: "https://www.daejeon.go.kr/okr2019/expRsvtList.do?menuSeq=8200&searchType=02&keyword=우리놀이터", source: "대전광역시 OK예약서비스(체험)",
    note: "겨울방학 실내 나들이. 월요일 휴관. 12월분은 별도 항목.",
    big: false, verified: true
  },
  {
    id: "2026-12-daejeon-santa-rudolph-pyeongsong",
    title: "어린이 뮤지컬 〈산타와 루돌프〉 (평송청소년문화센터)",
    start: "2026-12-26", end: "2026-12-27",
    time: "토 13:00·15:00·17:00 / 일 11:00·14:00·16:00",
    place: "평송청소년문화센터", city: "대전 서구", region: "대전",
    cost: "유료", price: "전석 4만원", reservation: true, ages: "전체 관람가",
    applyNote: "예매처에서 예매",
    tags: ["예술"],
    indoor: true,
    url: "https://www.yugacrew.com/crewletter/daejeon-kids-performances-december-2026", source: "육아 블로그(유가크루) 12월 대전 어린이 공연 정리",
    note: "크리스마스 주말 어린이 뮤지컬(약 1시간). 대상이 어린 편. 예매처·회차 재확인 필요.",
    big: false, verified: false
  },
  {
    id: "2027-01-daejeon-science-winter-class",
    title: "국립중앙과학관 겨울방학 과학교실 (1월 5~22일, 유아~중학생)",
    start: "2027-01-05", end: "2027-01-22",
    time: "반별 상이 (누리집 확인)",
    place: "국립중앙과학관", city: "대전 유성구", region: "대전",
    cost: "유료", price: "4.3만원(유아·초등) / 7.2만원(초등·중학생)", reservation: true, ages: "5세~중학생 (반별 학년 상이)",
    applyStart: "2026-12-30", applyTime: "10:00", deadline: "2027-01-20", applyNote: "과학관 누리집 온라인 선착순. 3기 12/30 10시 접수 (1·2기는 12/16·12/23 시작, 접수 진행 중)",
    tags: ["과학"],
    indoor: true,
    url: "https://www.science.go.kr/mps/1070/bbs/431/moveBbsNttList.do", source: "육아 블로그(유가크루)·과기정통부 보도자료 요약",
    note: "인기 반은 오픈 직후 마감. 초2 해당 반 여부는 누리집에서 확인. 날짜는 기사 기준.",
    big: true, verified: false
  },
  {
    id: "2027-01-daejeon-119-experience",
    title: "대전119시민체험센터 2027년 1~3월 체험 (화~토)",
    start: "2027-01-05", end: "2027-03-31",
    time: "시간 미확인 (예약 페이지 회차 확인)",
    place: "대전119시민체험센터", city: "대전", region: "대전",
    cost: "무료", price: "", reservation: true, ages: "전연령 (어린이 체험 가능)",
    applyStart: "2026-12-16", deadline: "2027-03-30", applyNote: "OK예약 선착순 (1·2·3월분 각각 접수중, 12/21 확인)",
    tags: ["과학", "야외"],
    indoor: true,
    url: "https://www.daejeon.go.kr/okr2019/expRsvtList.do?menuSeq=8200&searchType=02&keyword=119시민체험센터", source: "대전광역시 OK예약서비스",
    note: "겨울방학 실내 안전체험. 일·월 휴무. 12월분은 별도 항목.",
    big: false, verified: true
  },
  {
    id: "2027-01-daejeon-wood-culture-kids",
    title: "대전목재문화체험장 아동반 (2027년 1~3월 목공 체험)",
    start: "2027-01-06", end: "2027-03-31",
    time: "시간 미확인",
    place: "대전목재문화체험장", city: "대전", region: "대전",
    cost: "유료", price: "현장결제 (요금 예약 페이지 확인)", reservation: true, ages: "아동 (연령 미확인)",
    applyStart: "2026-12-22", deadline: "2027-03-30", applyNote: "OK예약 선착순 (12/22 접수 시작)",
    tags: ["과학", "예술"],
    indoor: true,
    url: "https://www.daejeon.go.kr/okr2019/expRsvtList.do?menuSeq=8200&searchType=02&keyword=목재문화체험장", source: "대전광역시 OK예약서비스",
    note: "화~일 운영. 아동반·초급반 목공 만들기. 회차·연령은 예약 페이지에서 확인.",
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
    place: "연정국악원 큰마당", city: "대전 서구", region: "대전",
    cost: "유료", price: "R석 3만원 / S석 2만원", reservation: true, ages: "5세 이상",
    applyNote: "OK예약 공연 예매 (12/3 예매 가능 확인)",
    tags: ["예술"],
    indoor: true,
    url: "https://www.daejeon.go.kr/okr2019/pblcFcltList.do?menuSeq=8900", source: "대전광역시 OK예약서비스(공연/전시)",
    note: "크리스마스 당일 가족 퍼포먼스. 미술 소재 논버벌 공연.",
    big: false, verified: true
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
  {
    id: "2026-12-daejeon-citizen-gugak-heung",
    title: "대전시민국악관현악단 세 번째 이야기 〈흥〉 (연정국악원)",
    start: "2026-12-26", end: "2026-12-26",
    time: "17:00",
    place: "연정국악원 큰마당", city: "대전 서구", region: "대전",
    cost: "유료", price: "전석 5,000원", reservation: false, ages: "전 연령",
    applyNote: "OK예약 공연 목록에 예매 링크 없음 (12/17 확인, 현장 문의)",
    tags: ["예술"],
    indoor: true,
    url: "https://www.daejeon.go.kr/okr2019/pblcFcltList.do?menuSeq=8900", source: "대전광역시 OK예약서비스(공연/전시)",
    note: "저렴한 국악 관현악 공연. 크리스마스 다음날 토요일 오후.",
    big: false, verified: true
  },
  {
    id: "2026-12-daejeon-allthat-cello",
    title: "올댓첼로앙상블 특별기획 〈두 세계, 두 소리〉 (연정국악원)",
    start: "2026-12-27", end: "2026-12-27",
    time: "17:00",
    place: "연정국악원 작은마당", city: "대전 서구", region: "대전",
    cost: "유료", price: "전석 2만원", reservation: true, ages: "초등학생 이상 (2022년 포함 이전 출생)",
    applyNote: "OK예약 공연 예매 가능 (12/24 확인)",
    tags: ["예술"],
    indoor: true,
    url: "https://www.daejeon.go.kr/okr2019/pblcFcltList.do?menuSeq=8900", source: "대전광역시 OK예약서비스(공연/전시)",
    note: "첼로 앙상블 클래식 공연. 일요일 오후라 국악관현악(12/26)과 이틀 연달아 관람도 가능.",
    big: false, verified: true
  },
  // ───────────── 근교 ─────────────


  {
    id: "2026-12-cheongju-science-magic",
    title: "사이언스마술쇼 (청주예술의전당 대극장)",
    start: "2026-12-26", end: "2026-12-26",
    time: "시간 미확인",
    place: "청주예술의전당 대극장", city: "청주", region: "근교",
    cost: "유료", price: "미확인", reservation: true, ages: "미확인 (가족)",
    applyNote: "청주예술의전당 예매안내 참고",
    tags: ["과학", "예술"],
    indoor: true,
    url: "https://www.cheongju.go.kr/ac/selectTnAhPblprfrListU3.do?key=16202", source: "청주예술의전당 연간공연정보",
    note: "과학 마술 공연. 시간·가격은 예매처에서 확인.",
    big: false, verified: true
  },
  {
    id: "2027-01-gongju-chestnut-festival",
    title: "겨울공주 군밤축제 (금강신관공원·미르섬)",
    start: "2027-01-20", end: "2027-01-24",
    time: "시간 미확인",
    place: "공주 금강신관공원·미르섬", city: "공주", region: "근교",
    cost: "무료", price: "체험·먹거리 일부 유료", reservation: false, ages: "전연령",
    tags: ["축제", "야외"],
    indoor: false,
    url: "https://www.mcst.go.kr/site/s_culture/festival/festivalList.jsp?pSido=13&pOrder=01up&pCurrentPage=1", source: "문체부 축제 DB(충남 필터)",
    note: "대형 화로 군밤 체험·눈썰매. 야외라 방한 필요. 일정은 지자체 사정으로 바뀔 수 있음.",
    big: true, verified: true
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
  }
];
