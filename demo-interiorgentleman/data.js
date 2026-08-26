// Demo dataset — 톤웍스 platform-style demo (fictional venues/prices).
// price: 만원 단위 숫자 or null(문의). tab=업종, sub=하위분류.
const PROJECTS = [
{id:"T0301",name:"성수 온도 로스터리",tab:"카페",sub:"카페",py:14,rm:false,price:420,dur:"3일",period:"26년 상반기",tags:["10평대 카페","매립 스피커","카페 BGM"],img:"pool-01",imgs:["pool-01","pool-02","pool-27","pool-28"]},
{id:"T0302",name:"연남 밀도 베이커리",tab:"카페",sub:"베이커리",py:10,rm:false,price:280,dur:"2일",period:"26년 상반기",tags:["10평 베이커리","벽부 스피커"],img:"pool-02",imgs:["pool-02","pool-03","pool-29"]},
{id:"T0303",name:"서촌 다솜 한옥카페",tab:"카페",sub:"카페",py:24,rm:true,price:960,dur:"1주",period:"26년 상반기",tags:["20평대 카페","한옥 커스텀","리모델링"],img:"pool-03",imgs:["pool-03","pool-04","pool-30"]},
{id:"T0304",name:"망원 봄날 카페",tab:"카페",sub:"카페",py:5,rm:false,price:180,dur:"1일",period:"25년 하반기",tags:["5평 카페","벽부 2점"],img:"pool-05",imgs:["pool-05","pool-06","pool-31"]},
{id:"T0305",name:"합정 우유 북카페",tab:"카페",sub:"북카페",py:20,rm:false,price:740,dur:"4일",period:"25년 하반기",tags:["20평 북카페","매립 5점","낭독회 프리셋"],img:"pool-24",imgs:["pool-24","pool-21","pool-32"]},
{id:"T0306",name:"제주 시임 카페",tab:"카페",sub:"카페",py:12,rm:false,price:390,dur:"2일",period:"25년 하반기",tags:["10평대 카페","노출천장"],img:"pool-06",imgs:["pool-06","pool-07","pool-27"]},
{id:"T0307",name:"을지로 무월 바",tab:"술집·바",sub:"바",py:9,rm:true,price:520,dur:"3일",period:"26년 상반기",tags:["10평 바","펜던트","리모델링"],img:"pool-09",imgs:["pool-09","pool-10","pool-28"]},
{id:"T0308",name:"한남 담다 와인바",tab:"술집·바",sub:"와인바",py:22,rm:false,price:1150,dur:"1주",period:"26년 상반기",tags:["20평대 와인바","스탠딩+매립"],img:"pool-13",imgs:["pool-13","pool-14","pool-29"]},
{id:"T0309",name:"신촌 홀로 펍",tab:"술집·바",sub:"펍",py:13,rm:false,price:460,dur:"2일",period:"25년 하반기",tags:["10평대 펍","벽부 4점"],img:"pool-12",imgs:["pool-12","pool-11","pool-30"]},
{id:"T0310",name:"성수 단 리스닝바",tab:"술집·바",sub:"바",py:7,rm:false,price:null,dur:"2주",period:"26년 상반기",tags:["리스닝바","커스텀 혼"],img:"pool-11",imgs:["pool-11","pool-12","pool-31"]},
{id:"T0311",name:"판교 본 누들",tab:"식당",sub:"한식·면",py:18,rm:false,price:610,dur:"3일",period:"26년 상반기",tags:["10평대 식당","존별 볼륨"],img:"pool-15",imgs:["pool-15","pool-16","pool-32"]},
{id:"T0312",name:"종로 담 그릴",tab:"식당",sub:"양식",py:26,rm:true,price:1380,dur:"1주",period:"25년 하반기",tags:["20평대 다이닝","매립 6점","리모델링"],img:"pool-16",imgs:["pool-16","pool-17","pool-27"]},
{id:"T0313",name:"서래 날 비스트로",tab:"식당",sub:"양식",py:15,rm:false,price:530,dur:"2일",period:"25년 하반기",tags:["비스트로","펜던트 3점"],img:"pool-17",imgs:["pool-17","pool-18","pool-28"]},
{id:"T0314",name:"홍대 요루 라멘",tab:"식당",sub:"일식",py:3,rm:false,price:240,dur:"2일",period:"26년 상반기",tags:["카운터 8석","커스텀 바"],img:"pool-19",imgs:["pool-19","pool-20","pool-29"]},
{id:"T0315",name:"가로수길 모아 셀렉트샵",tab:"매장",sub:"패션·잡화",py:8,rm:false,price:260,dur:"1일",period:"26년 상반기",tags:["셀렉트샵","코너 2점"],img:"pool-21",imgs:["pool-21","pool-22","pool-30"]},
{id:"T0316",name:"성북 월 플라워샵",tab:"매장",sub:"리빙·플라워",py:6,rm:false,price:190,dur:"1일",period:"25년 하반기",tags:["플라워샵","펜던트 1점"],img:"pool-22",imgs:["pool-22","pool-23","pool-31"]},
{id:"T0317",name:"광화문 우주 서점",tab:"매장",sub:"서점·문화",py:20,rm:false,price:720,dur:"4일",period:"25년 하반기",tags:["서점","서가 반사음 설계"],img:"pool-23",imgs:["pool-23","pool-24","pool-32"]},
{id:"T0318",name:"청담 집 헤어살롱",tab:"뷰티",sub:"헤어",py:10,rm:true,price:340,dur:"2일",period:"26년 상반기",tags:["헤어살롱","좌석별 음압","리모델링"],img:"pool-25",imgs:["pool-25","pool-26","pool-27"]},
{id:"T0319",name:"압구정 결 네일",tab:"뷰티",sub:"네일",py:6,rm:false,price:170,dur:"1일",period:"25년 하반기",tags:["네일샵","벽부 2점"],img:"pool-26",imgs:["pool-26","pool-25","pool-28"]},
{id:"T0320",name:"잠실 온음 스파",tab:"뷰티",sub:"스파",py:16,rm:false,price:580,dur:"3일",period:"26년 상반기",tags:["스파","저음압 힐링 튜닝"],img:"pool-27",imgs:["pool-27","pool-28","pool-29"]},
{id:"T0321",name:"역삼 행 오피스라운지",tab:"오피스",sub:"라운지",py:42,rm:false,price:1650,dur:"1주",period:"25년 하반기",tags:["40평대 오피스","4존 제어"],img:"pool-28",imgs:["pool-28","pool-27","pool-30"]},
{id:"T0322",name:"판교 결 회의동",tab:"오피스",sub:"회의실",py:28,rm:true,price:980,dur:"5일",period:"26년 상반기",tags:["회의실 음향","리모델링"],img:"pool-29",imgs:["pool-29","pool-30","pool-31"]},
{id:"T0323",name:"양양 숲 스테이라운지",tab:"기타",sub:"스테이",py:38,rm:false,price:1420,dur:"1주",period:"25년 하반기",tags:["스테이 라운지","테라스 방수형"],img:"pool-30",imgs:["pool-30","pool-31","pool-32"]},
{id:"T0324",name:"일산 누리 키즈라운지",tab:"기타",sub:"키즈",py:28,rm:false,price:890,dur:"4일",period:"26년 상반기",tags:["키즈 라운지","안전 그릴"],img:"pool-31",imgs:["pool-31","pool-32","pool-27"]}
];
const TABS = ["BEST","카페","술집·바","식당","매장","뷰티","오피스","기타"];
const SUBS = {
  "카페":["전체","카페","베이커리","북카페","그 외"],
  "술집·바":["전체","바","와인바","펍","그 외"],
  "식당":["전체","한식·면","양식","일식","그 외"],
  "매장":["전체","패션·잡화","리빙·플라워","서점·문화","그 외"],
  "뷰티":["전체","헤어","네일","스파","그 외"],
  "오피스":["전체","라운지","회의실","그 외"],
  "기타":["전체","스테이","키즈","그 외"]
};
const BEST_IDS = ["T0303","T0308","T0312","T0321","T0301","T0310","T0317","T0323"];
function priceStr(it){
  if (it.price === null) return "문의";
  return it.price >= 10000 ? `${Math.floor(it.price/10000)}억 ${(it.price%10000).toLocaleString()}만원` : `${it.price.toLocaleString()}만원`;
}
