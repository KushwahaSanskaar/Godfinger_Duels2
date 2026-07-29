import { MODES } from "./Data/modes";

export type PlayerId = "p1" | "p2";

export interface Agent {
  id: string;
  name: string;
  s_rank: boolean;
  attribute: string;
  specialty: string;
  atkType: string;
  atkType2?: string;
  faction: string;
  rarity: string;
  price: number;
}

export interface ClassGroup {
  label: string;
  specialties: string[];
}

export type Phase =
  | "setup"
  | "coin"
  | "ban"
  | "draft"
  | "gameplay"
  | "gameover";

export interface DraftQueueItem {
  type: "pick" | "event";
  player?: PlayerId;
}

export interface GameEvent {
  title: string;
  desc: string;
}

export interface ModeConfig {
  label: string;
  picksPerPlayer: number;
  chunksP1: number[];
  chunksP2: number[];
  minRoster: number;
}

export interface RoundLogEntry {
  round: number;
  s1: number;
  s2: number;
  winner: PlayerId | null;
}

export type Mode = keyof typeof MODES;
