export interface ZodiacSign {
  sign: string;
  symbol: string;
  element: string;
  dates: string;
  planet: string;
  color: string;
  traits: string[];
}

export interface Horoscope {
  general: string;
  love: string;
  career: string;
  health: string;
  lucky: { number: number; color: string; time: string };
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp?: Date;
}

export interface Planet {
  planet: string;
  sign: string;
  house: string;
  degree: string;
  influence: string;
}

export interface User {
  name: string;
  email: string;
  sign: string;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
  avatar: string;
}

export interface CompatibilityResult {
  score: number;
  summary: string;
  strengths: string[];
  challenges: string[];
}
