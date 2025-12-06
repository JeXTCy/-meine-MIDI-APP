export enum View {
  ARRANGER = 'ARRANGER',
  EDITOR = 'EDITOR'
}

export interface GenreData {
  bpmRange: [number, number];
  description: string;
  structures: string[][]; // Array of section name arrays
  instruments: string[];
  keys: string[];
}

export interface SectionConfig {
  color: string; // Tailwind classes for gradient
  energy: number; // 1-10
  defaultBars: number;
  description: string;
}

export interface Section {
  id: string;
  name: string;
  bars: number;
  energy: number;
  color: string;
  chords: string[]; // Roman numerals or Chord names
  instruments: string[];
  tip: string;
  key: string; // The key of this specific section (usually global key)
}

export interface AppState {
  genre: string;
  mood: string;
  length: number; // 2-12
  bpm: number;
  key: string;
  scale: string;
  arrangement: Section[];
  activeSectionIndex: number | null;
  abcContent: string;
  isPlaying: boolean;
}

export interface KeyData {
    root: string;
    scaleType: string;
    accidentals: number; // simplistic representation
}
