/* =========================================================
   Green Campus Map - 데이터 설정 파일
   =========================================================
   지도에 표시되는 모든 시설물 위치가 여기 들어 있습니다.
   (원본: 울산대_호관별_쓰레기통_흡연부스_폐건전지_위치.xlsx)

   type 값
   - "trash"   : 쓰레기통
   - "smoking" : 흡연부스
   - "battery" : 폐건전지 수거함

   시설을 추가하려면 아래 형식으로 한 줄 넣으면 됩니다.
   { id: "f-99", number: "7호관", name: "전기컴퓨터공학관", type: "trash", lat: 35.5442, lng: 129.2558, note: "" },

   좌표는 map.html 우측 상단 "좌표 찾기 모드"로 지도에서 클릭해 얻을 수 있습니다.
========================================================= */

const FACILITY_TYPES = {
  trash:   { label: "쓰레기통",       desc: "분리수거 및 쓰레기통 위치",  color: "#6cb648", icon: "assets/icons/recycle.png" },
  smoking: { label: "흡연부스",       desc: "지정 흡연구역 위치",        color: "#7a8580", symbol: "🚬" },
  battery: { label: "폐건전지 수거함", desc: "폐건전지 분리배출 위치",    color: "#ffc531", symbol: "🔋" },
};

const FACILITIES = [
  {id: "f-01", number: "1호관", name: "화학공학관", type: "trash", lat: 35.544881, lng: 129.2552869, note: ""},
  {id: "f-02", number: "1호관", name: "화학공학관", type: "smoking", lat: 35.5445436, lng: 129.2555089, note: ""},
  {id: "f-03", number: "2호관", name: "기계항공관", type: "trash", lat: 35.545141, lng: 129.2551846, note: ""},
  {id: "f-04", number: "2호관", name: "기계항공관", type: "smoking", lat: 35.5451517, lng: 129.2548596, note: ""},
  {id: "f-05", number: "6호관", name: "조형관", type: "trash", lat: 35.5433517, lng: 129.2547178, note: ""},
  {id: "f-06", number: "6호관", name: "조형관", type: "smoking", lat: 35.5435586, lng: 129.2546322, note: ""},
  {id: "f-07", number: "7호관", name: "전기컴퓨터공학관", type: "trash", lat: 35.5442467, lng: 129.2558464, note: ""},
  {id: "f-08", number: "7호관", name: "전기컴퓨터공학관", type: "smoking", lat: 35.5442426, lng: 129.2552355, note: ""},
  {id: "f-09", number: "10호관", name: "문수관", type: "trash", lat: 35.5434209, lng: 129.2554352, note: ""},
  {id: "f-10", number: "11호관", name: "교수연구동", type: "smoking", lat: 35.5432469, lng: 129.2559184, note: ""},
  {id: "f-11", number: "12호관", name: "체육관", type: "smoking", lat: 35.5457319, lng: 129.2582139, note: ""},
  {id: "f-12", number: "13호관", name: "동아리관", type: "trash", lat: 35.5438222, lng: 129.2590614, note: ""},
  {id: "f-13", number: "14호관", name: "인문대", type: "trash", lat: 35.5427847, lng: 129.2580344, note: ""},
  {id: "f-14", number: "16호관", name: "아산도서관", type: "trash", lat: 35.5429712, lng: 129.2582858, note: ""},
  {id: "f-15", number: "16호관", name: "아산도서관", type: "smoking", lat: 35.5429343, lng: 129.2583431, note: ""},
  {id: "f-16", number: "18호관", name: "재료산업공학관", type: "trash", lat: 35.5446692, lng: 129.2541281, note: ""},
  {id: "f-17", number: "18호관", name: "재료산업공학관", type: "smoking", lat: 35.5449263, lng: 129.2542494, note: ""},
  {id: "f-18", number: "19호관", name: "기초과학실험동", type: "trash", lat: 35.5442027, lng: 129.2542699, note: ""},
  {id: "f-19", number: "19호관", name: "기초과학실험동", type: "smoking", lat: 35.5439459, lng: 129.2541806, note: ""},
  {id: "f-20", number: "22호관", name: "학생회관", type: "smoking", lat: 35.5441161, lng: 129.2583434, note: ""},
  {id: "f-21", number: "23호관", name: "건설환경공학관", type: "trash", lat: 35.5455096, lng: 129.2547402, note: ""},
  {id: "f-22", number: "24호관", name: "경영대", type: "battery", lat: 35.542315, lng: 129.2564546, note: ""},
  {id: "f-23", number: "24호관", name: "경영대", type: "smoking", lat: 35.542143, lng: 129.2566342, note: ""},
  {id: "f-24", number: "25호관", name: "무거관", type: "battery", lat: 35.5471596, lng: 129.2560305, note: ""},
  {id: "f-25", number: "27호관", name: "해양공학수조", type: "trash", lat: 35.5449898, lng: 129.2519396, note: ""},
  {id: "f-26", number: "27호관", name: "해양공학수조", type: "smoking", lat: 35.5449677, lng: 129.2517396, note: ""},
  {id: "f-27", number: "29호관", name: "음악대학", type: "trash", lat: 35.5436458, lng: 129.2544916, note: ""},
  {id: "f-28", number: "37호관", name: "생과대", type: "trash", lat: 35.5425456, lng: 129.2559415, note: ""},
  {id: "f-29", number: "41호관", name: "해양공학관", type: "trash", lat: 35.5451814, lng: 129.2514647, note: ""},
  {id: "f-30", number: "43호관", name: "국제관", type: "smoking", lat: 35.5464977, lng: 129.2560267, note: ""},
  {id: "f-31", number: "45호관", name: "기린관", type: "trash", lat: 35.5471346, lng: 129.2564574, note: "대형"},
  {id: "f-32", number: "45호관", name: "기린관", type: "smoking", lat: 35.5472122, lng: 129.2564371, note: ""},
  {id: "f-33", number: "46호관", name: "KCC관", type: "smoking", lat: 35.5460427, lng: 129.2575502, note: ""},
  {id: "f-34", number: "기타", name: "중앙정원", type: "smoking", lat: 35.5438972, lng: 129.2560671, note: ""},
  {id: "f-35", number: "기타", name: "축구장", type: "trash", lat: 35.5457528, lng: 129.2590791, note: ""},
];
