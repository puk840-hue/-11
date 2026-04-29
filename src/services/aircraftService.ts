import { Aircraft } from "../types";

const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY;
const RAPIDAPI_HOST = "aircraft-by-api-ninjas.p.rapidapi.com";
const API_URL = "https://api.api-ninjas.com/v1/aircraft";

const MOCK_FALLBACK: Aircraft[] = [
  {
    id: "lockheed-martin-f-35",
    name: "F-35 Lightning II",
    manufacturer: "Lockheed Martin",
    type: "Jet 엔진",
    typeKo: "Jet 엔진 장착",
    status: "현역",
    statusKo: "운용 중",
    specs: {
      engineType: "Jet",
      engineThrust: "43000 lb-ft",
      maxSpeed: "1043 knots",
      cruiseSpeed: "850 knots",
      ceiling: "50000 ft",
      takeoffRun: "정보 없음",
      landingRoll: "정보 없음",
      grossWeight: "70000 lbs",
      emptyWeight: "29300 lbs",
      length: "51.4 ft",
      height: "14.3 ft",
      wingspan: "35 ft",
      range: "1200 nm",
    },
    description: "세계에서 가장 진보된 다목적 스텔스 전투기입니다.",
    history: "JSF(Joint Strike Fighter) 프로그램을 통해 개발된 5세대 전투기입니다.",
    variants: ["F-35A", "F-35B", "F-35C"]
  },
  {
    id: "boeing-747-8",
    name: "747-8",
    manufacturer: "Boeing",
    type: "Jet 엔진",
    typeKo: "Jet 엔진 장착",
    status: "운용 중",
    statusKo: "상업 운항 중",
    specs: {
      engineType: "Jet",
      engineThrust: "66500 lb-ft",
      maxSpeed: "533 knots",
      cruiseSpeed: "490 knots",
      ceiling: "43100 ft",
      takeoffRun: "10100 ft",
      landingRoll: "정보 없음",
      grossWeight: "987000 lbs",
      emptyWeight: "485300 lbs",
      length: "250.2 ft",
      height: "63.5 ft",
      wingspan: "224.5 ft",
      range: "7730 nm",
    },
    description: "하늘의 여왕이라 불리는 보잉의 대표적인 대형 항공기입니다.",
    history: "747 시리즈의 최신 개량형으로 가장 긴 동체를 가진 여객기 중 하나입니다.",
    variants: ["747-8I", "747-8F"]
  },
  {
    id: "airbus-a380",
    name: "A380-800",
    manufacturer: "Airbus",
    type: "Jet 엔진",
    typeKo: "Jet 엔진 장착",
    status: "운용 중",
    statusKo: "상업 운항 중",
    specs: {
      engineType: "Jet",
      engineThrust: "70000 lb-ft",
      maxSpeed: "560 knots",
      cruiseSpeed: "490 knots",
      ceiling: "43000 ft",
      takeoffRun: "9800 ft",
      landingRoll: "정보 없음",
      grossWeight: "1268000 lbs",
      emptyWeight: "611000 lbs",
      length: "238.6 ft",
      height: "79.1 ft",
      wingspan: "261.7 ft",
      range: "8000 nm",
    },
    description: "현존하는 세계 최대의 여객기입니다.",
    history: "2000년대 초반 대형 항공 수요를 잡기 위해 개발된 복층 구조의 초거대 항공기입니다.",
    variants: ["A380-800", "A380F"]
  },
  {
    id: "lockheed-martin-f-22",
    name: "F-22 Raptor",
    manufacturer: "Lockheed Martin",
    type: "Jet 엔진",
    typeKo: "Jet 엔진 장착",
    status: "현역",
    statusKo: "운용 중",
    specs: {
      engineType: "Jet",
      engineThrust: "35000 lb-ft",
      maxSpeed: "1300 knots",
      cruiseSpeed: "1000 knots",
      ceiling: "65000 ft",
      takeoffRun: "정보 없음",
      landingRoll: "정보 없음",
      grossWeight: "83500 lbs",
      emptyWeight: "43340 lbs",
      length: "62.1 ft",
      height: "16.7 ft",
      wingspan: "44.5 ft",
      range: "1600 nm",
    },
    description: "세계 최고의 공중 우세 전투기입니다.",
    history: "F-15를 대체하기 위해 개발된 세계 최초의 5세대 스텔스 전투기입니다.",
    variants: ["F-22A"]
  },
  {
    id: "supermarine-spitfire",
    name: "Spitfire",
    manufacturer: "Supermarine",
    type: "Piston 엔진",
    typeKo: "Piston 엔진 장착",
    status: "박물관 보존",
    statusKo: "역사적 기체",
    specs: {
      engineType: "Piston",
      engineThrust: "정보 없음",
      maxSpeed: "320 knots",
      cruiseSpeed: "230 knots",
      ceiling: "34000 ft",
      takeoffRun: "정보 없음",
      landingRoll: "정보 없음",
      grossWeight: "6700 lbs",
      emptyWeight: "5000 lbs",
      length: "29.9 ft",
      height: "11.4 ft",
      wingspan: "36.8 ft",
      range: "400 nm",
    },
    description: "제2차 세계 대전 당시 영국의 전설적인 전투기입니다.",
    history: "영국 본토 항공전에서 독일 공군을 막아낸 주역으로 꼽힙니다.",
    variants: ["Mk I", "Mk V", "Mk IX", "Mk XIV"]
  },
  {
    id: "cessna-172",
    name: "172 Skyhawk",
    manufacturer: "Cessna",
    type: "Piston 엔진",
    typeKo: "Piston 엔진 장착",
    status: "현역",
    statusKo: "범용 운용 중",
    specs: {
      engineType: "Piston",
      engineThrust: "정보 없음",
      maxSpeed: "122 knots",
      cruiseSpeed: "110 knots",
      ceiling: "13500 ft",
      takeoffRun: "800 ft",
      landingRoll: "500 ft",
      grossWeight: "2500 lbs",
      emptyWeight: "1600 lbs",
      length: "27.2 ft",
      height: "8.9 ft",
      wingspan: "36.1 ft",
      range: "640 nm",
    },
    description: "세계에서 가장 많이 생산된 항공기입니다.",
    history: "비행 교육용 및 개인용 항공기의 표준으로 자리 잡았습니다.",
    variants: ["172P", "172R", "172S"]
  },
  {
    id: "mcdonnell-douglas-f-15",
    name: "F-15 Eagle",
    manufacturer: "McDonnell Douglas",
    type: "Jet 엔진",
    typeKo: "Jet 엔진 장착",
    status: "현역",
    statusKo: "운용 중",
    specs: {
      engineType: "Jet",
      engineThrust: "23500 lb-ft",
      maxSpeed: "1400 knots",
      cruiseSpeed: "900 knots",
      ceiling: "65000 ft",
      takeoffRun: "정보 없음",
      landingRoll: "정보 없음",
      grossWeight: "68000 lbs",
      emptyWeight: "28000 lbs",
      length: "63.8 ft",
      height: "18.5 ft",
      wingspan: "42.8 ft",
      range: "1900 nm",
    },
    description: "전설적인 전적을 가진 공중 우세 전투기입니다.",
    history: "실전에서 단 한 차례도 공중전에서 격추된 적이 없는 무패의 기록을 가지고 있습니다.",
    variants: ["F-15C", "F-15D", "F-15E Strike Eagle", "F-15K"]
  },
  {
    id: "boeing-787-9",
    name: "787-9 Dreamliner",
    manufacturer: "Boeing",
    type: "Jet 엔진",
    typeKo: "Jet 엔진 장착",
    status: "현역",
    statusKo: "상업 운항 중",
    specs: {
      engineType: "Jet",
      engineThrust: "71000 lb-ft",
      maxSpeed: "510 knots",
      cruiseSpeed: "488 knots",
      ceiling: "43100 ft",
      takeoffRun: "9000 ft",
      landingRoll: "정보 없음",
      grossWeight: "560000 lbs",
      emptyWeight: "284000 lbs",
      length: "206 ft",
      height: "56 ft",
      wingspan: "197 ft",
      range: "7635 nm",
    },
    description: "탄소 복합재를 사용하여 효율성을 극대화한 보잉의 최신 여객기입니다.",
    history: "쾌적한 기내 환경과 높은 연료 효율로 장거리 노선의 혁명을 가져왔습니다.",
    variants: ["787-8", "787-9", "787-10"]
  },
  {
    id: "airbus-a350",
    name: "A350-900",
    manufacturer: "Airbus",
    type: "Jet 엔진",
    typeKo: "Jet 엔진 장착",
    status: "현역",
    statusKo: "상업 운항 중",
    specs: {
      engineType: "Jet",
      engineThrust: "84000 lb-ft",
      maxSpeed: "500 knots",
      cruiseSpeed: "488 knots",
      ceiling: "43100 ft",
      takeoffRun: "8500 ft",
      landingRoll: "정보 없음",
      grossWeight: "617000 lbs",
      emptyWeight: "254000 lbs",
      length: "219 ft",
      height: "56 ft",
      wingspan: "212 ft",
      range: "8100 nm",
    },
    description: "에어버스의 최신 중대형 광동체 여객기입니다.",
    history: "787과 경쟁하기 위해 개발되었으며, 날개 끝의 독특한 윙렛이 특징입니다.",
    variants: ["A350-900", "A350-1000"]
  },
  {
    id: "lockheed-sr71",
    name: "SR-71 Blackbird",
    manufacturer: "Lockheed",
    type: "Jet 엔진",
    typeKo: "Jet 엔진 장착",
    status: "퇴역",
    statusKo: "박물관 전시",
    specs: {
      engineType: "Jet",
      engineThrust: "34000 lb-ft",
      maxSpeed: "1900 knots",
      cruiseSpeed: "1700 knots",
      ceiling: "85000 ft",
      takeoffRun: "정보 없음",
      landingRoll: "정보 없음",
      grossWeight: "170000 lbs",
      emptyWeight: "67500 lbs",
      length: "107.4 ft",
      height: "18.5 ft",
      wingspan: "55.6 ft",
      range: "2900 nm",
    },
    description: "인류 역사상 가장 빠른 공기 흡입식 유인 항공기입니다.",
    history: "냉전 시대 고고도 정찰 업무를 수행했으며, 미사일보다 빠른 속도로 유명합니다.",
    variants: ["SR-71A", "SR-71B"]
  },
  {
    id: "boeing-b2",
    name: "B-2 Spirit",
    manufacturer: "Northrop Grumman",
    type: "Jet 엔진",
    typeKo: "Jet 엔진 장착",
    status: "현역",
    statusKo: "운용 중",
    specs: {
      engineType: "Jet",
      engineThrust: "17300 lb-ft",
      maxSpeed: "550 knots",
      cruiseSpeed: "487 knots",
      ceiling: "50000 ft",
      takeoffRun: "정보 없음",
      landingRoll: "정보 없음",
      grossWeight: "336500 lbs",
      emptyWeight: "158000 lbs",
      length: "69 ft",
      height: "17 ft",
      wingspan: "172 ft",
      range: "6000 nm",
    },
    description: "전 가오리 형태의 스텔스 전략 폭격기입니다.",
    history: "엄청난 가격과 스텔스 성능으로 '보이지 않는 사신'이라는 별명을 가지고 있습니다.",
    variants: ["Block 10", "Block 20", "Block 30"]
  },
  {
    id: "mig-21",
    name: "MiG-21 Fishbed",
    manufacturer: "Mikoyan-Gurevich",
    type: "Jet 엔진",
    typeKo: "Jet 엔진 장착",
    status: "일부 국가 현역",
    statusKo: "운용 중",
    specs: {
      engineType: "Jet",
      engineThrust: "15650 lb-ft",
      maxSpeed: "1200 knots",
      cruiseSpeed: "500 knots",
      ceiling: "57000 ft",
      takeoffRun: "정보 없음",
      landingRoll: "정보 없음",
      grossWeight: "19000 lbs",
      emptyWeight: "12800 lbs",
      length: "48.2 ft",
      height: "13.5 ft",
      wingspan: "23.5 ft",
      range: "650 nm",
    },
    description: "역사상 가장 많이 생산된 초음속 전투기입니다.",
    history: "냉전 시기 동구권의 주력 전투기로 수많은 개량형이 존재합니다.",
    variants: ["MiG-21F", "MiG-21PF", "MiG-21bis"]
  },
  {
    id: "boeing-f18",
    name: "F/A-18 Super Hornet",
    manufacturer: "Boeing",
    type: "Jet 엔진",
    typeKo: "Jet 엔진 장착",
    status: "현역",
    statusKo: "운용 중",
    specs: {
      engineType: "Jet",
      engineThrust: "22000 lb-ft",
      maxSpeed: "1030 knots",
      cruiseSpeed: "675 knots",
      ceiling: "50000 ft",
      takeoffRun: "정보 없음",
      landingRoll: "정보 없음",
      grossWeight: "66000 lbs",
      emptyWeight: "32000 lbs",
      length: "60.1 ft",
      height: "16 ft",
      wingspan: "44.9 ft",
      range: "1275 nm",
    },
    description: "미 해군 항공모함의 주력 다목적 전투기입니다.",
    history: "F-14 톰캣의 뒤를 이어 항모 타격단의 핵심 전력으로 활약하고 있습니다.",
    variants: ["F/A-18E Single seat", "F/A-18F Two seat"]
  },
  {
    id: "airbus-a320",
    name: "A320neo",
    manufacturer: "Airbus",
    type: "Jet 엔진",
    typeKo: "Jet 엔진 장착",
    status: "현역",
    statusKo: "상업 운항 중",
    specs: {
      engineType: "Jet",
      engineThrust: "27000 lb-ft",
      maxSpeed: "470 knots",
      cruiseSpeed: "450 knots",
      ceiling: "39000 ft",
      takeoffRun: "정보 없음",
      landingRoll: "정보 없음",
      grossWeight: "174000 lbs",
      emptyWeight: "97000 lbs",
      length: "123.3 ft",
      height: "38.7 ft",
      wingspan: "117.5 ft",
      range: "3400 nm",
    },
    description: "단거리 및 중거리 노선의 베스트셀러 여객기입니다.",
    history: "플라이 바이 와이어 시스템을 여객기 최초로 도입하여 조종 편의성을 높였습니다.",
    variants: ["A319neo", "A320neo", "A321neo"]
  },
  {
    id: "curtiss-p40",
    name: "P-40 Warhawk",
    manufacturer: "Curtiss-Wright",
    type: "Piston 엔진",
    typeKo: "Piston 엔진 장착",
    status: "박물관 보존",
    statusKo: "역사적 기체",
    specs: {
      engineType: "Piston",
      engineThrust: "정보 없음",
      maxSpeed: "310 knots",
      cruiseSpeed: "235 knots",
      ceiling: "29000 ft",
      takeoffRun: "정보 없음",
      landingRoll: "정보 없음",
      grossWeight: "8500 lbs",
      emptyWeight: "6000 lbs",
      length: "31.7 ft",
      height: "12.3 ft",
      wingspan: "37.3 ft",
      range: "650 nm",
    },
    description: "상어 이빨 패턴으로 유명한 제2차 세계 대전 전투기입니다.",
    history: "플라잉 타이거즈 부대가 사용하여 유명해졌으며, 견고함이 특징입니다.",
    variants: ["P-40B", "P-40E", "P-40N"]
  },
  {
    id: "boeing-c17",
    name: "C-17 Globemaster III",
    manufacturer: "Boeing",
    type: "Jet 엔진",
    typeKo: "Jet 엔진 장착",
    status: "현역",
    statusKo: "운용 중",
    specs: {
      engineType: "Jet",
      engineThrust: "40000 lb-ft",
      maxSpeed: "450 knots",
      cruiseSpeed: "437 knots",
      ceiling: "45000 ft",
      takeoffRun: "7700 ft",
      landingRoll: "3500 ft",
      grossWeight: "585000 lbs",
      emptyWeight: "282000 lbs",
      length: "174 ft",
      height: "55 ft",
      wingspan: "170 ft",
      range: "2400 nm",
    },
    description: "미 공군의 핵심 전략 및 전술 수송기입니다.",
    history: "짧은 활주로에서도 이착륙이 가능하며 거대한 화물 운송 능력을 보유하고 있습니다.",
    variants: ["C-17 ER"]
  },
  {
    id: "grumman-f14",
    name: "F-14 Tomcat",
    manufacturer: "Grumman",
    type: "Jet 엔진",
    typeKo: "Jet 엔진 장착",
    status: "이란에서만 운용 중",
    statusKo: "미국 퇴역",
    specs: {
      engineType: "Jet",
      engineThrust: "20900 lb-ft",
      maxSpeed: "1350 knots",
      cruiseSpeed: "500 knots",
      ceiling: "50000 ft",
      takeoffRun: "정보 없음",
      landingRoll: "정보 없음",
      grossWeight: "61000 lbs",
      emptyWeight: "43700 lbs",
      length: "62.7 ft",
      height: "16 ft",
      wingspan: "64.1 ft",
      range: "1600 nm",
    },
    description: "영화 '탑건'으로 유명한 미 해군의 가변익 전투기입니다.",
    history: "강력한 레이더와 피닉스 미사일로 함대 방공의 핵심 임무를 수행했습니다.",
    variants: ["F-14A", "F-14B", "F-14D Super Tomcat"]
  }
];

async function getWikipediaImage(manufacturer: string, model: string): Promise<string | undefined> {
  try {
    const title = `${manufacturer} ${model}`;
    const encodedTitle = encodeURIComponent(title);
    const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodedTitle}`;

    const response = await fetch(url);
    if (!response.ok) return undefined;
    
    const data = await response.json();
    return data.originalimage ? data.originalimage.source : (data.thumbnail ? data.thumbnail.source : undefined);
  } catch (error) {
    console.error("Wikipedia Image Fetch Error:", error);
    return undefined;
  }
}

async function mapToAircraft(apiData: any): Promise<Aircraft> {
  const name = apiData.model || "알 수 없음";
  const manufacturer = apiData.manufacturer || "알 수 없음";
  const id = `${manufacturer}-${name}`.toLowerCase().replace(/\s+/g, '-');
  
  const imageUrl = await getWikipediaImage(manufacturer, name);

  return {
    id,
    imageUrl,
    name,
    manufacturer,
    type: apiData.engine_type ? `${apiData.engine_type} 엔진` : "항공기",
    typeKo: apiData.engine_type ? `${apiData.engine_type} 엔진 장착` : "항공기",
    status: "공식 데이터베이스 기록",
    statusKo: "정식 규격 데이터 존재",
    specs: {
      engineType: apiData.engine_type || "정보 없음",
      engineThrust: apiData.engine_thrust_lb_ft ? `${apiData.engine_thrust_lb_ft} lb-ft` : "정보 없음",
      maxSpeed: apiData.max_speed_knots ? `${apiData.max_speed_knots} knots` : "정보 없음",
      cruiseSpeed: apiData.cruise_speed_knots ? `${apiData.cruise_speed_knots} knots` : "정보 없음",
      ceiling: apiData.ceiling_ft ? `${apiData.ceiling_ft} ft` : "정보 없음",
      takeoffRun: apiData.takeoff_ground_run_ft ? `${apiData.takeoff_ground_run_ft} ft` : "정보 없음",
      landingRoll: apiData.landing_ground_roll_ft ? `${apiData.landing_ground_roll_ft} ft` : "정보 없음",
      grossWeight: apiData.gross_weight_lbs ? `${apiData.gross_weight_lbs} lbs` : "정보 없음",
      emptyWeight: apiData.empty_weight_lbs ? `${apiData.empty_weight_lbs} lbs` : "정보 없음",
      length: apiData.length_ft ? `${apiData.length_ft} ft` : "정보 없음",
      height: apiData.height_ft ? `${apiData.height_ft} ft` : "정보 없음",
      wingspan: apiData.wing_span_ft ? `${apiData.wing_span_ft} ft` : "정보 없음",
      range: apiData.range_nautical_miles ? `${apiData.range_nautical_miles} nm` : "정보 없음",
    },
    description: `${manufacturer}에서 생산한 ${name} 모델입니다. ${apiData.engine_type || ''} 엔진 정보를 포함하며, 상세 제원은 공식 기술 데이터를 기반으로 합니다.`,
    history: `${name}은(는) ${manufacturer}의 공학적 정수가 담긴 모델입니다. 최대 ${apiData.ceiling_ft || '정보 없음'} 피트의 상승 한도와 ${apiData.range_nautical_miles || '정보 없음'} 해리의 항속 거리를 보유하고 있습니다.`,
    variants: [],
  };
}

export async function searchAircraft(query: string): Promise<Aircraft[]> {
  if (!RAPIDAPI_KEY || RAPIDAPI_KEY === "") {
    console.warn("RapidAPI Key is missing.");
    return MOCK_FALLBACK.filter(a => a.name.toLowerCase().includes(query.toLowerCase()));
  }

  try {
    const response = await fetch(`${API_URL}?model=${encodeURIComponent(query)}`, {
      method: 'GET',
      headers: {
        'X-Api-Key': RAPIDAPI_KEY
      }
    });

    if (!response.ok) {
      return MOCK_FALLBACK.filter(a => a.name.toLowerCase().includes(query.toLowerCase()));
    }

    const data = await response.json();
    if (!Array.isArray(data)) return [];
    
    return await Promise.all(data.map(mapToAircraft));
  } catch (error) {
    console.error("Error searching aircraft:", error);
    return MOCK_FALLBACK.filter(a => a.name.toLowerCase().includes(query.toLowerCase()));
  }
}

export async function getAircraftDetails(id: string): Promise<Aircraft | null> {
  const namePart = id.split('-').pop() || id;
  const results = await searchAircraft(namePart);
  return results.find(a => a.id === id) || results[0] || null;
}

export async function getRecommendedAircraft(): Promise<Aircraft[]> {
  const shuffle = (array: Aircraft[]) => [...array].sort(() => Math.random() - 0.5);

  if (!RAPIDAPI_KEY || RAPIDAPI_KEY === "") {
    const shuffled = shuffle(MOCK_FALLBACK).slice(0, 16);
    return await Promise.all(shuffled.map(async (a) => ({
      ...a,
      imageUrl: await getWikipediaImage(a.manufacturer, a.name)
    })));
  }

  // 더 풍부한 초기 목록을 위해 다양한 대표 모델 쿼리
  const queries = [
    "F-35", "747", "A380", "Spitfire", "F-22", "Cessna", "A320", "P-51", 
    "F-15", "787", "A350", "Concorde", "B-2", "SR-71", "Mig-29", "Su-27",
    "Learjet", "Gulfstream", "Hawker", "Piper"
  ];
  try {
    const results = await Promise.all(queries.map(q => searchAircraft(q)));
    const flat = results.flat();
    
    // 중복 제거
    const uniqueMap = new Map();
    flat.forEach(item => uniqueMap.set(item.id, item));
    const unique = Array.from(uniqueMap.values());
    
    // 무작위로 섞은 후 최대 20개 추출 (이상형 월드컵 등에서 활용)
    return shuffle(unique).slice(0, 20);
  } catch (error) {
    const shuffled = shuffle(MOCK_FALLBACK).slice(0, 10);
    return await Promise.all(shuffled.map(async (a) => ({
      ...a,
      imageUrl: await getWikipediaImage(a.manufacturer, a.name)
    })));
  }
}
