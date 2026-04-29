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
  }
];

function mapToAircraft(apiData: any): Aircraft {
  const name = apiData.model || "알 수 없음";
  const manufacturer = apiData.manufacturer || "알 수 없음";
  const id = `${manufacturer}-${name}`.toLowerCase().replace(/\s+/g, '-');

  return {
    id,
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
    return Array.isArray(data) ? data.map(mapToAircraft) : [];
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
    return shuffle(MOCK_FALLBACK).slice(0, 10);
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
    return shuffle(MOCK_FALLBACK).slice(0, 10);
  }
}
