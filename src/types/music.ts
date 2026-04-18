export type Note = 'C' | 'C#' | 'D' | 'D#' | 'E' | 'F' | 'F#' | 'G' | 'G#' | 'A' | 'A#' | 'B';

export type TabId = 'circle' | 'fretboard' | 'fretboard-circle' | 'scales' | 'tunings' | 'tips' | 'chords' | 'caged' | 'pickups' | 'intonation' | 'analyzer';

export interface ScaleFormula {
  id: string;
  name: string;
  intervals: number[];
  category: 'major' | 'minor' | 'pentatonic' | 'blues' | 'modal' | 'exotic' | 'symmetrical';
  description: string;
  mood: string;
  chordQualities?: string[];
  romanNumerals?: string[];
  degreeNames?: string[];
  tips: string;
  relatedScales?: string[];
  famousSongs?: string[];
}

export interface GuitarTuning {
  id: string;
  name: string;
  strings: Note[]; // 6 strings, index 0 = low E, index 5 = high e
  description: string;
  style: string;
  famousSongs?: string[];
  difficulty?: number;        // 1-5 (1=easy, 5=advanced)
  recommendedGauge?: string;  // e.g. "10-46", "12-56"
  setupNotes?: string;        // Truss rod / nut / bridge notes
}

export interface CircleKeyData {
  key: Note;
  majorLabel: string;
  minorLabel: string;
  sharpsFlats: number;
  index: number; // 0 = C, clockwise
}
