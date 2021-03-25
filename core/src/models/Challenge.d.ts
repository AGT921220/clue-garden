interface Quote {
  area: string;
  quote: string;
  author: string;
}

export interface Challenge {
  id: string;
  topic: string;
  level: number;
  previous?: string;
  description: string;
  quotes: Quote[];
  tip: string;
}
