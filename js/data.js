/** @typedef {{ name: string; detail: string; protein: number }} Meal */

/** @typedef {{ name: string; sets: string; note?: string; equipment?: string }} Exercise */

/** @typedef {{ level: number; title: string; desc: string; tests: Record<string, { label: string; unit: string; target: number }> }} LevelDef */

const HEALTH_DATA = {
  PROFILE: {
  height: 170,
  weight: 70,
  age: 26,
  proteinGoal: 140,
  calories: "2000~2200",
  },

  BREAKFASTS: [
  { name: "계란 덮밥", detail: "계란 3개 프라이 + 현미밥 반공기 + 김치·나물", protein: 36 },
  { name: "그릭요거트 볼", detail: "그릭요거트 200g + 바나나 1개 + 견과류 한 줌", protein: 28 },
  { name: "프로틴 오트", detail: "오트밀 50g + 프로틴 1스coop + 땅콩버터 1큰술", protein: 35 },
  { name: "두부 스크램블", detail: "두부 1/2모 + 계란 2개 + 통밀토스트 1장", protein: 32 },
  { name: "삶은계란 세트", detail: "삶은 계란 3개 + 고구마 중 1개 + 방울토마토", protein: 30 },
  { name: "연어 아보카도", detail: "훈제연어 80g + 아보카도 반 개 + 계란 1개", protein: 34 },
  { name: "콩나물국밥", detail: "콩나물국 + 현미밥 + 계란 1개 추가", protein: 28 },
  ],

  DINNERS: {
  workout: [
    { name: "닭가슴살 도시락", detail: "닭가슴살 180g + 현미밥 반공기 + 브로콜리·당근", protein: 48 },
    { name: "연어 & 고구마", detail: "연어 150g + 고구마 1개 + 샐러드", protein: 42 },
    { name: "소고기 야채볶음", detail: "소고기 150g + 채소 볶음 + 현미밥 1/3공기", protein: 45 },
    { name: "두부 김치찌개", detail: "두부 1모 + 김치찌개 + 계란 1개 + 밥 조금", protein: 38 },
    { name: "참치 샐러드", detail: "참치캔 1개 + 계란 2개 + 채소 듬뿍", protein: 40 },
    { name: "돼지 안심", detail: "돼지 안심 160g + 나물 2종 + 고구마", protein: 44 },
    { name: "콩 & 채소", detail: "렌틸콩/병아리콩 1컵 + 채소 + 올리브오일", protein: 35 },
  ],
  rest: [
    { name: "가벼운 생선구이", detail: "고등어/삼치 1토막 + 미역국 + 나물", protein: 35 },
    { name: "두부 전골", detail: "두부 + 애호박 + 버섯 + 계란 1개", protein: 32 },
    { name: "닭가슴살 샐러드", detail: "닭가슴살 120g + 대량 샐러드 (밥 적게)", protein: 38 },
    { name: "계란찜 정식", detail: "계란 3개 찜 + 나물 2종 + 미역", protein: 30 },
    { name: "콩나물밥", detail: "콩나물밥 + 된장국 + 김", protein: 28 },
    { name: "버섯 닭볶음", detail: "닭 130g + 버섯 + 채소 (탄수 줄임)", protein: 36 },
    { name: "연두부", detail: "연두부 2팩 + 나물 + 참기름 조금", protein: 26 },
  ],
  },

  LUNCH_TIPS: [
  "밥은 반공기~2/3 · 고기/생선/두부/계란 2가지 이상 · 나물 적극",
  "맑은 국 위주 · 튀김·돈까스·치킨은 피하기",
  "제육·삼겹 나올 땐 양 줄이고 두부·계란 반찬 추가",
  "면/분식 메뉴 대신 밥 반찬형 선택",
  "디저트 대신 과일 · 음료수 대신 물",
  "국물만 많이 마시지 말고 단백질 반찬 위주",
  "밥 먼저 줄이고, 단백질·채소부터 담기",
  ],

  DAILY_POSTURE: [
  { name: "벽 자세 교정", sets: "1분", note: "등·엉덩이·뒤통수 벽에 붙이기" },
  { name: "턱 당기기 (Chin tuck)", sets: "2×10회" },
  { name: "Y-T-W", sets: "각 10회 × 2세트", note: "엎드려 어깨뼈 모으며 팔 들기" },
  { name: "문틀 가슴 스트레치", sets: "좌우 30초", note: "어깨 앞쪽" },
  { name: "고양이-소", sets: "10회" },
  { name: "흉추 롤링", sets: "2분", note: "수건 말아서 등 중간에 대고" },
  { name: "손목·어깨 순환", sets: "각 10회" },
  ],

  WEEKLY_WORKOUTS: {
  1: {
    title: "상체 푸시 + 코어",
    type: "workout",
    exercises: [
      { name: "푸시업", sets: "3×8~12", note: "벽→무릎→본 푸시업 단계별", equipment: "맨몸" },
      { name: "의자 딥스", sets: "3×5~8", note: "어깨 아프면 중단", equipment: "의자 1개" },
      { name: "플랭크", sets: "3×30~45초" },
      { name: "데드버그", sets: "3×10" },
      { name: "Hollow body hold", sets: "3×15~20초", note: "체조 코어 기초" },
    ],
  },
  2: {
    title: "하체 + 유연성",
    type: "workout",
    exercises: [
      { name: "스쿼트", sets: "4×12~15" },
      { name: "런지", sets: "3×10 (각 다리)" },
      { name: "글루트 브릿지", sets: "3×15" },
      { name: "카프 레이즈", sets: "3×15", note: "계단 끝 또는 바닥" },
      { name: "좌전굴 스트레치", sets: "2×30초" },
      { name: "고관절 플렉서 스트레치", sets: "2×30초", note: "런지 자세로" },
    ],
  },
  3: {
    title: "상체 풀 + 자세",
    type: "workout",
    exercises: [
      { name: "수건 문틀 로우", sets: "4×8~12", note: "수건을 문에 끼워 당기기", equipment: "수건 + 문" },
      { name: "역행 푸시업", sets: "3×8", note: "침대·책상 가장자리", equipment: "침대/책상" },
      { name: "슈퍼맨", sets: "3×12", note: "등·엉덩이 수축" },
      { name: "문틀 스capular pull", sets: "3×5", note: "문 상단 잡고 어깨만 움직이기", equipment: "문틀" },
      { name: "데드행", sets: "3×10~20초", note: "문틀/철봉 없으면 수건 로우", equipment: "문틀(선택)" },
    ],
  },
  4: {
    title: "하체 + 코어",
    type: "workout",
    exercises: [
      { name: "스쿼트", sets: "4×12~15" },
      { name: "불가리안 스쿼트", sets: "3×8 (각)", equipment: "의자 1개" },
      { name: "사이드 플랭크", sets: "3×20초 (각)" },
      { name: "마운틴 클라이머", sets: "3×20" },
      { name: "암 워킹 플랭크", sets: "3×8" },
    ],
  },
  5: {
    title: "전신 서킷",
    type: "workout",
    note: "4~5라운드, 라운드 사이 1분 휴식",
    exercises: [
      { name: "푸시업", sets: "10회" },
      { name: "스쿼트", sets: "15회" },
      { name: "수건 로우", sets: "8회" },
      { name: "플랭크", sets: "30초" },
    ],
  },
  6: {
    title: "유연성 집중",
    type: "stretch",
    exercises: [
      { name: "문틀 어깨 (오버헤드)", sets: "2×30초" },
      { name: "크로스바디 어깨 스트레치", sets: "좌우 30초" },
      { name: "좌전굴", sets: "2×45초" },
      { name: "비둘기 자세", sets: "좌우 45초" },
      { name: "개구리 자세", sets: "2×45초" },
      { name: "척추 비틀기", sets: "좌우 30초" },
      { name: "손목 굽히기/펴기", sets: "각 30초" },
    ],
  },
  0: {
    title: "휴식 + 가벼운 산책",
    type: "rest",
    note: "본운동 없음. 자세 루틴만 하고 20~30분 산책 권장.",
    exercises: [],
  },
  },

  LEVELS: [
  {
    level: 1,
    title: "입문",
    desc: "운동 습관 만들기 · 자세 교정 우선",
    tests: {
      pushups: { label: "무릎 푸시업", unit: "회", target: 10 },
      plank: { label: "플랭크", unit: "초", target: 30 },
      squats: { label: "스쿼트", unit: "회", target: 15 },
    },
  },
  {
    level: 2,
    title: "기초",
    desc: "본 푸시업 · 하체 근지구력",
    tests: {
      pushups: { label: "푸시업 (본)", unit: "회", target: 10 },
      plank: { label: "플랭크", unit: "초", target: 45 },
      squats: { label: "스쿼트", unit: "회", target: 25 },
      deadHang: { label: "매달리기/데드행", unit: "초", target: 15 },
    },
  },
  {
    level: 3,
    title: "중급",
    desc: "철봉 준비 · 코어 강화",
    tests: {
      pushups: { label: "푸시업", unit: "회", target: 15 },
      plank: { label: "플랭크", unit: "초", target: 60 },
      squats: { label: "스쿼트", unit: "회", target: 35 },
      deadHang: { label: "매달리기", unit: "초", target: 30 },
      hollow: { label: "Hollow hold", unit: "초", target: 20 },
    },
  },
  {
    level: 4,
    title: "상급",
    desc: "턱걸이 도전 · 체조 기초",
    tests: {
      pushups: { label: "푸시업", unit: "회", target: 25 },
      pullups: { label: "턱걸이 (또는 네거티브)", unit: "회", target: 3 },
      dips: { label: "딥스", unit: "회", target: 10 },
      hollow: { label: "Hollow hold", unit: "초", target: 30 },
      lSit: { label: "L-시트 (벤치)", unit: "초", target: 10 },
    },
  },
  {
    level: 5,
    title: "선수 준비",
    desc: "기계체조·철봉 기술 진입",
    tests: {
      pullups: { label: "턱걸이", unit: "회", target: 10 },
      dips: { label: "딥스", unit: "회", target: 15 },
      lSit: { label: "L-시트", unit: "초", target: 20 },
      handstand: { label: "벽 핸드스탠드", unit: "초", target: 15 },
    },
  },
  ],

  EQUIPMENT_NOTE:
    "기본 맨몸 + 의자·침대·문틀·수건으로 충분합니다. 철봉은 Lv.3 이후 문틀 철봉(약 2~3만원) 정도만 선택적으로 고려하세요.",

  /** @type {Record<string, { key: string; name: string; count: number; unit: string; category: string }[]>} */
  MEAL_INGREDIENTS: {
    "계란 덮밥": [
      { key: "egg", name: "계란", count: 3, unit: "개", category: "단백질" },
      { key: "rice", name: "현미/밥", count: 1, unit: "인분", category: "탄수" },
      { key: "kimchi", name: "김치", count: 1, unit: "회분", category: "기본" },
    ],
    "그릭요거트 볼": [
      { key: "yogurt", name: "그릭요거트", count: 200, unit: "g", category: "유제품" },
      { key: "banana", name: "바나나", count: 1, unit: "개", category: "과일" },
      { key: "nuts", name: "견과류", count: 1, unit: "줌", category: "간식" },
    ],
    "프로틴 오트": [
      { key: "oat", name: "오트밀", count: 50, unit: "g", category: "탄수" },
      { key: "protein", name: "프로틴 파우더", count: 1, unit: "스coop", category: "단백질" },
      { key: "pb", name: "땅콩버터", count: 1, unit: "큰술", category: "간식" },
    ],
    "두부 스크램블": [
      { key: "tofu", name: "두부", count: 0.5, unit: "모", category: "단백질" },
      { key: "egg", name: "계란", count: 2, unit: "개", category: "단백질" },
      { key: "bread", name: "통밀토스트", count: 2, unit: "장", category: "탄수" },
    ],
    "삶은계란 세트": [
      { key: "egg", name: "계란", count: 3, unit: "개", category: "단백질" },
      { key: "sweetpotato", name: "고구마", count: 1, unit: "개", category: "탄수" },
      { key: "tomato", name: "방울토마토", count: 1, unit: "팩", category: "채소" },
    ],
    "연어 아보카도": [
      { key: "salmon", name: "훈제연어", count: 80, unit: "g", category: "단백질" },
      { key: "avocado", name: "아보카도", count: 0.5, unit: "개", category: "과일" },
      { key: "egg", name: "계란", count: 1, unit: "개", category: "단백질" },
    ],
    "콩나물국밥": [
      { key: "beanSprout", name: "콩나물", count: 1, unit: "봉", category: "채소" },
      { key: "rice", name: "현미/밥", count: 1, unit: "인분", category: "탄수" },
      { key: "egg", name: "계란", count: 1, unit: "개", category: "단백질" },
    ],
    "닭가슴살 도시락": [
      { key: "chicken", name: "닭가슴살", count: 180, unit: "g", category: "단백질" },
      { key: "rice", name: "현미/밥", count: 1, unit: "인분", category: "탄수" },
      { key: "broccoli", name: "브로콜리·당근", count: 1, unit: "회분", category: "채소" },
    ],
    "연어 & 고구마": [
      { key: "salmon", name: "연어", count: 150, unit: "g", category: "단백질" },
      { key: "sweetpotato", name: "고구마", count: 1, unit: "개", category: "탄수" },
      { key: "salad", name: "샐러드믹스", count: 1, unit: "팩", category: "채소" },
    ],
    "소고기 야채볶음": [
      { key: "beef", name: "소고기", count: 150, unit: "g", category: "단백질" },
      { key: "veggie", name: "파프리카·양파·버섯", count: 1, unit: "회분", category: "채소" },
      { key: "rice", name: "현미/밥", count: 0.5, unit: "인분", category: "탄수" },
    ],
    "두부 김치찌개": [
      { key: "tofu", name: "두부", count: 1, unit: "모", category: "단백질" },
      { key: "kimchi", name: "김치", count: 0.3, unit: "포기", category: "기본" },
      { key: "egg", name: "계란", count: 1, unit: "개", category: "단백질" },
    ],
    "참치 샐러드": [
      { key: "tuna", name: "참치캔", count: 1, unit: "캔", category: "단백질" },
      { key: "egg", name: "계란", count: 2, unit: "개", category: "단백질" },
      { key: "salad", name: "샐러드믹스", count: 1, unit: "팩", category: "채소" },
    ],
    "돼지 안심": [
      { key: "pork", name: "돼지 안심", count: 160, unit: "g", category: "단백질" },
      { key: "namul", name: "나물 (시금치/콩나물)", count: 1, unit: "회분", category: "채소" },
      { key: "sweetpotato", name: "고구마", count: 1, unit: "개", category: "탄수" },
    ],
    "콩 & 채소": [
      { key: "beans", name: "렌틸콩/병아리콩", count: 1, unit: "컵", category: "단백질" },
      { key: "veggie", name: "채소 모듬", count: 1, unit: "회분", category: "채소" },
      { key: "oil", name: "올리브오일", count: 1, unit: "큰술", category: "기본" },
    ],
    "가벼운 생선구이": [
      { key: "fish", name: "고등어/삼치", count: 1, unit: "토막", category: "단백질" },
      { key: "seaweed", name: "미역", count: 1, unit: "회분", category: "채소" },
      { key: "namul", name: "나물", count: 1, unit: "회분", category: "채소" },
    ],
    "두부 전골": [
      { key: "tofu", name: "두부", count: 1, unit: "모", category: "단백질" },
      { key: "zucchini", name: "애호박·버섯", count: 1, unit: "회분", category: "채소" },
      { key: "egg", name: "계란", count: 1, unit: "개", category: "단백질" },
    ],
    "닭가슴살 샐러드": [
      { key: "chicken", name: "닭가슴살", count: 120, unit: "g", category: "단백질" },
      { key: "salad", name: "샐러드믹스", count: 1, unit: "팩", category: "채소" },
    ],
    "계란찜 정식": [
      { key: "egg", name: "계란", count: 3, unit: "개", category: "단백질" },
      { key: "namul", name: "나물", count: 1, unit: "회분", category: "채소" },
      { key: "seaweed", name: "미역", count: 1, unit: "회분", category: "채소" },
    ],
    "콩나물밥": [
      { key: "beanSprout", name: "콩나물", count: 1, unit: "봉", category: "채소" },
      { key: "rice", name: "현미/밥", count: 1, unit: "인분", category: "탄수" },
      { key: "seaweed", name: "김", count: 1, unit: "pack", category: "기본" },
    ],
    "버섯 닭볶음": [
      { key: "chicken", name: "닭고기", count: 130, unit: "g", category: "단백질" },
      { key: "mushroom", name: "버섯", count: 1, unit: "팩", category: "채소" },
      { key: "veggie", name: "채소", count: 1, unit: "회분", category: "채소" },
    ],
    "연두부": [
      { key: "softTofu", name: "연두부", count: 2, unit: "팩", category: "단백질" },
      { key: "namul", name: "나물", count: 1, unit: "회분", category: "채소" },
    ],
  },

  WEEKLY_STAPLES: [
    { key: "kimchi_staple", name: "김치", amount: "1~2인분", category: "기본" },
    { key: "soy", name: "간장·된장", amount: "있으면 생략", category: "기본" },
    { key: "oil_staple", name: "참기름·올리브오일", amount: "1병", category: "기본" },
    { key: "garlic", name: "마늘·양파", amount: "各 2~3개", category: "기본" },
    { key: "fruit", name: "과일 (바나나/사과)", amount: "5~7개", category: "과일" },
  ],
};

window.HEALTH_DATA = HEALTH_DATA;
