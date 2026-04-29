export interface Aircraft {
  id: string;
  name: string;
  nameKo?: string;
  manufacturer: string;
  type: string;
  typeKo?: string;
  introductionYear?: number;
  status: string;
  statusKo?: string;
  specs: {
    engineType: string;
    engineThrust: string;
    maxSpeed: string;
    cruiseSpeed: string;
    ceiling: string;
    takeoffRun: string;
    landingRoll: string;
    grossWeight: string;
    emptyWeight: string;
    length: string;
    height: string;
    wingspan: string;
    range: string;
  };
  description: string;
  history: string;
  variants: string[];
  imageUrl?: string;
}

export type SearchResult = Pick<Aircraft, 'id' | 'name' | 'manufacturer' | 'type'>;
