// Chord shape data for guitar
// frets: array of 6 numbers (strings low E to high e)
//   -1 = mute (X), 0 = open, 1-N = fret number
// fingers: array of 6 numbers, 0 = no finger, 1-4 = finger used
// barre: { fret, fromString, toString } — optional barre indicator
// baseFret: offset if chord starts above fret 1

export interface ChordFingering {
  frets: number[];       // 6 strings, index 0 = low E
  fingers: number[];     // 0 = open/mute, 1=index, 2=middle, 3=ring, 4=pinky
  baseFret: number;      // what fret the diagram starts at (usually 1)
  barre?: { fret: number; fromString: number; toString: number }; // string indices
}

export interface ChordVariant {
  name: string;   // e.g. "Open", "Barre (A-shape)", "7th"
  fingering: ChordFingering;
}

export interface ChordEntry {
  symbol: string;
  fullName: string;
  category: 'major' | 'minor' | '7th' | 'maj7' | 'min7' | 'sus' | 'add' | 'dim' | 'aug' | 'power';
  root: string;
  description: string;
  variants: ChordVariant[];
}

// ─────────────────────────────────────────────────────────────────────────────
// CHORD DATABASE
// ─────────────────────────────────────────────────────────────────────────────

export const CHORD_DATABASE: ChordEntry[] = [
  // ── MAJOR CHORDS ──────────────────────────────────────────────────────────
  {
    symbol: 'C', fullName: 'C Major', category: 'major', root: 'C',
    description: 'Bright and resolved. One of the most common open chords.',
    variants: [
      { name: 'Open', fingering: { frets: [-1,3,2,0,1,0], fingers: [0,3,2,0,1,0], baseFret: 1 } },
      { name: 'Barre (A-shape, 3rd fret)', fingering: { frets: [-1,3,5,5,5,3], fingers: [0,1,3,4,2,1], baseFret: 3, barre: { fret: 3, fromString: 1, toString: 5 } } },
    ],
  },
  {
    symbol: 'D', fullName: 'D Major', category: 'major', root: 'D',
    description: 'Bright and powerful. Strong open resonance.',
    variants: [
      { name: 'Open', fingering: { frets: [-1,-1,0,2,3,2], fingers: [0,0,0,1,3,2], baseFret: 1 } },
      { name: 'Barre (E-shape, 5th fret)', fingering: { frets: [5,7,7,6,5,5], fingers: [1,3,4,2,1,1], baseFret: 5, barre: { fret: 5, fromString: 0, toString: 5 } } },
    ],
  },
  {
    symbol: 'E', fullName: 'E Major', category: 'major', root: 'E',
    description: 'Full, resonant chord. The foundation for all E-shape barre chords.',
    variants: [
      { name: 'Open', fingering: { frets: [0,2,2,1,0,0], fingers: [0,2,3,1,0,0], baseFret: 1 } },
      { name: 'Barre (E-shape, 12th fret)', fingering: { frets: [12,14,14,13,12,12], fingers: [1,3,4,2,1,1], baseFret: 12, barre: { fret: 12, fromString: 0, toString: 5 } } },
    ],
  },
  {
    symbol: 'F', fullName: 'F Major', category: 'major', root: 'F',
    description: 'Classic barre chord. The milestone for beginner guitarists.',
    variants: [
      { name: 'Barre (E-shape)', fingering: { frets: [1,3,3,2,1,1], fingers: [1,3,4,2,1,1], baseFret: 1, barre: { fret: 1, fromString: 0, toString: 5 } } },
      { name: 'Mini / No-barre', fingering: { frets: [-1,-1,3,2,1,1], fingers: [0,0,3,2,1,1], baseFret: 1 } },
    ],
  },
  {
    symbol: 'G', fullName: 'G Major', category: 'major', root: 'G',
    description: 'Full open chord. Huge resonance across all 6 strings.',
    variants: [
      { name: 'Open (3-finger)', fingering: { frets: [3,2,0,0,0,3], fingers: [2,1,0,0,0,3], baseFret: 1 } },
      { name: 'Open (4-finger)', fingering: { frets: [3,2,0,0,3,3], fingers: [2,1,0,0,3,4], baseFret: 1 } },
      { name: 'Barre (E-shape, 3rd fret)', fingering: { frets: [3,5,5,4,3,3], fingers: [1,3,4,2,1,1], baseFret: 3, barre: { fret: 3, fromString: 0, toString: 5 } } },
    ],
  },
  {
    symbol: 'A', fullName: 'A Major', category: 'major', root: 'A',
    description: 'Bright, easy open chord. Foundation for all A-shape barres.',
    variants: [
      { name: 'Open', fingering: { frets: [-1,0,2,2,2,0], fingers: [0,0,1,2,3,0], baseFret: 1 } },
      { name: 'Barre (A-shape, 12th fret)', fingering: { frets: [-1,12,14,14,14,12], fingers: [0,1,3,4,2,1], baseFret: 12, barre: { fret: 12, fromString: 1, toString: 5 } } },
    ],
  },
  {
    symbol: 'B', fullName: 'B Major', category: 'major', root: 'B',
    description: 'Barre chord at 2nd fret using A-shape.',
    variants: [
      { name: 'Barre (A-shape)', fingering: { frets: [-1,2,4,4,4,2], fingers: [0,1,3,4,2,1], baseFret: 2, barre: { fret: 2, fromString: 1, toString: 5 } } },
      { name: 'Barre (E-shape, 7th fret)', fingering: { frets: [7,9,9,8,7,7], fingers: [1,3,4,2,1,1], baseFret: 7, barre: { fret: 7, fromString: 0, toString: 5 } } },
    ],
  },
  {
    symbol: 'F#', fullName: 'F# Major (G♭)', category: 'major', root: 'F#',
    description: 'E-shape barre at the 2nd fret. Common in B major and D major progressions.',
    variants: [
      { name: 'Barre (E-shape, 2nd fret)', fingering: { frets: [2,4,4,3,2,2], fingers: [1,3,4,2,1,1], baseFret: 2, barre: { fret: 2, fromString: 0, toString: 5 } } },
      { name: 'Barre (A-shape, 9th fret)', fingering: { frets: [-1,9,11,11,11,9], fingers: [0,1,3,4,2,1], baseFret: 9, barre: { fret: 9, fromString: 1, toString: 5 } } },
    ],
  },
  {
    symbol: 'G#', fullName: 'G# Major (A♭)', category: 'major', root: 'G#',
    description: 'E-shape barre at the 4th fret. Common in E major and C# minor keys.',
    variants: [
      { name: 'Barre (E-shape, 4th fret)', fingering: { frets: [4,6,6,5,4,4], fingers: [1,3,4,2,1,1], baseFret: 4, barre: { fret: 4, fromString: 0, toString: 5 } } },
      { name: 'Barre (A-shape, 11th fret)', fingering: { frets: [-1,11,13,13,13,11], fingers: [0,1,3,4,2,1], baseFret: 11, barre: { fret: 11, fromString: 1, toString: 5 } } },
    ],
  },
  {
    symbol: 'Bb', fullName: 'B♭ Major (A#)', category: 'major', root: 'A#',
    description: 'A-shape barre at the 1st fret. One of the most common barre chords — appears in F major, Bb major, and Eb major.',
    variants: [
      { name: 'Barre (A-shape, 1st fret)', fingering: { frets: [-1,1,3,3,3,1], fingers: [0,1,3,4,2,1], baseFret: 1, barre: { fret: 1, fromString: 1, toString: 5 } } },
      { name: 'Barre (E-shape, 6th fret)', fingering: { frets: [6,8,8,7,6,6], fingers: [1,3,4,2,1,1], baseFret: 6, barre: { fret: 6, fromString: 0, toString: 5 } } },
    ],
  },
  {
    symbol: 'C#', fullName: 'C# Major (D♭)', category: 'major', root: 'C#',
    description: 'A-shape barre at the 4th fret. Appears in G# minor, Ab major, and Db major keys.',
    variants: [
      { name: 'Barre (A-shape, 4th fret)', fingering: { frets: [-1,4,6,6,6,4], fingers: [0,1,3,4,2,1], baseFret: 4, barre: { fret: 4, fromString: 1, toString: 5 } } },
      { name: 'Barre (E-shape, 9th fret)', fingering: { frets: [9,11,11,10,9,9], fingers: [1,3,4,2,1,1], baseFret: 9, barre: { fret: 9, fromString: 0, toString: 5 } } },
    ],
  },
  {
    symbol: 'Eb', fullName: 'E♭ Major (D#)', category: 'major', root: 'D#',
    description: 'A-shape barre at the 6th fret. Common in jazz, soul, and Eb/Bb keys.',
    variants: [
      { name: 'Barre (A-shape, 6th fret)', fingering: { frets: [-1,6,8,8,8,6], fingers: [0,1,3,4,2,1], baseFret: 6, barre: { fret: 6, fromString: 1, toString: 5 } } },
      { name: 'Barre (E-shape, 11th fret)', fingering: { frets: [11,13,13,12,11,11], fingers: [1,3,4,2,1,1], baseFret: 11, barre: { fret: 11, fromString: 0, toString: 5 } } },
    ],
  },

  // ── MINOR CHORDS ───────────────────────────────────────────────────────────
  {
    symbol: 'Am', fullName: 'A Minor', category: 'minor', root: 'A',
    description: 'Melancholic and emotive. One of the most expressive open chords.',
    variants: [
      { name: 'Open', fingering: { frets: [-1,0,2,2,1,0], fingers: [0,0,2,3,1,0], baseFret: 1 } },
      { name: 'Barre (Am-shape, 12th)', fingering: { frets: [-1,12,14,14,13,12], fingers: [0,1,3,4,2,1], baseFret: 12, barre: { fret: 12, fromString: 1, toString: 5 } } },
    ],
  },
  {
    symbol: 'Bm', fullName: 'B Minor', category: 'minor', root: 'B',
    description: 'Common barre chord in open-key songs.',
    variants: [
      { name: 'Barre (Am-shape)', fingering: { frets: [-1,2,4,4,3,2], fingers: [0,1,3,4,2,1], baseFret: 2, barre: { fret: 2, fromString: 1, toString: 5 } } },
      { name: 'Barre (Em-shape, 7th)', fingering: { frets: [7,9,9,7,7,7], fingers: [1,3,4,1,1,1], baseFret: 7, barre: { fret: 7, fromString: 0, toString: 5 } } },
    ],
  },
  {
    symbol: 'Cm', fullName: 'C Minor', category: 'minor', root: 'C',
    description: 'Dark minor barre, 3rd fret Am-shape.',
    variants: [
      { name: 'Barre (Am-shape)', fingering: { frets: [-1,3,5,5,4,3], fingers: [0,1,3,4,2,1], baseFret: 3, barre: { fret: 3, fromString: 1, toString: 5 } } },
      { name: 'Barre (Em-shape, 8th)', fingering: { frets: [8,10,10,9,8,8], fingers: [1,3,4,2,1,1], baseFret: 8, barre: { fret: 8, fromString: 0, toString: 5 } } },
    ],
  },
  {
    symbol: 'Dm', fullName: 'D Minor', category: 'minor', root: 'D',
    description: 'Sad, beautiful open chord. Very emotive.',
    variants: [
      { name: 'Open', fingering: { frets: [-1,-1,0,2,3,1], fingers: [0,0,0,2,3,1], baseFret: 1 } },
    ],
  },
  {
    symbol: 'Em', fullName: 'E Minor', category: 'minor', root: 'E',
    description: 'The easiest open minor chord. Full and resonant across all 6 strings.',
    variants: [
      { name: 'Open', fingering: { frets: [0,2,2,0,0,0], fingers: [0,2,3,0,0,0], baseFret: 1 } },
    ],
  },
  {
    symbol: 'Fm', fullName: 'F Minor', category: 'minor', root: 'F',
    description: 'Dark barre chord — one of the more challenging minor barres.',
    variants: [
      { name: 'Barre (Em-shape)', fingering: { frets: [1,3,3,1,1,1], fingers: [1,3,4,1,1,1], baseFret: 1, barre: { fret: 1, fromString: 0, toString: 5 } } },
    ],
  },
  {
    symbol: 'Gm', fullName: 'G Minor', category: 'minor', root: 'G',
    description: 'Barre chord, 3rd fret Em-shape.',
    variants: [
      { name: 'Barre (Em-shape)', fingering: { frets: [3,5,5,3,3,3], fingers: [1,3,4,1,1,1], baseFret: 3, barre: { fret: 3, fromString: 0, toString: 5 } } },
    ],
  },
  {
    symbol: 'F#m', fullName: 'F# Minor', category: 'minor', root: 'F#',
    description: 'Em-shape barre at the 2nd fret. Very common in A major and D major keys.',
    variants: [
      { name: 'Barre (Em-shape, 2nd fret)', fingering: { frets: [2,4,4,2,2,2], fingers: [1,3,4,1,1,1], baseFret: 2, barre: { fret: 2, fromString: 0, toString: 5 } } },
      { name: 'Barre (Am-shape, 9th fret)', fingering: { frets: [-1,9,11,11,10,9], fingers: [0,1,3,4,2,1], baseFret: 9, barre: { fret: 9, fromString: 1, toString: 5 } } },
    ],
  },
  {
    symbol: 'G#m', fullName: 'G# Minor (A♭m)', category: 'minor', root: 'G#',
    description: 'Em-shape barre at the 4th fret. Key chord in E major and B major.',
    variants: [
      { name: 'Barre (Em-shape, 4th fret)', fingering: { frets: [4,6,6,4,4,4], fingers: [1,3,4,1,1,1], baseFret: 4, barre: { fret: 4, fromString: 0, toString: 5 } } },
      { name: 'Barre (Am-shape, 11th fret)', fingering: { frets: [-1,11,13,13,12,11], fingers: [0,1,3,4,2,1], baseFret: 11, barre: { fret: 11, fromString: 1, toString: 5 } } },
    ],
  },
  {
    symbol: 'Bbm', fullName: 'B♭ Minor (A#m)', category: 'minor', root: 'A#',
    description: 'Em-shape barre at the 6th fret. Dark and dramatic. Used in Db major and Eb major.',
    variants: [
      { name: 'Barre (Em-shape, 6th fret)', fingering: { frets: [6,8,8,6,6,6], fingers: [1,3,4,1,1,1], baseFret: 6, barre: { fret: 6, fromString: 0, toString: 5 } } },
      { name: 'Barre (Am-shape, 1st fret)', fingering: { frets: [-1,1,3,3,2,1], fingers: [0,1,3,4,2,1], baseFret: 1, barre: { fret: 1, fromString: 1, toString: 5 } } },
    ],
  },
  {
    symbol: 'C#m', fullName: 'C# Minor (D♭m)', category: 'minor', root: 'C#',
    description: 'Am-shape barre at the 4th fret. Extremely common in A major songs.',
    variants: [
      { name: 'Barre (Am-shape, 4th fret)', fingering: { frets: [-1,4,6,6,5,4], fingers: [0,1,3,4,2,1], baseFret: 4, barre: { fret: 4, fromString: 1, toString: 5 } } },
      { name: 'Barre (Em-shape, 9th fret)', fingering: { frets: [9,11,11,9,9,9], fingers: [1,3,4,1,1,1], baseFret: 9, barre: { fret: 9, fromString: 0, toString: 5 } } },
    ],
  },
  {
    symbol: 'Ebm', fullName: 'E♭ Minor (D#m)', category: 'minor', root: 'D#',
    description: 'Am-shape barre at the 6th fret. Used in Gb/F# major and Bb minor keys.',
    variants: [
      { name: 'Barre (Am-shape, 6th fret)', fingering: { frets: [-1,6,8,8,7,6], fingers: [0,1,3,4,2,1], baseFret: 6, barre: { fret: 6, fromString: 1, toString: 5 } } },
      { name: 'Barre (Em-shape, 11th fret)', fingering: { frets: [11,13,13,11,11,11], fingers: [1,3,4,1,1,1], baseFret: 11, barre: { fret: 11, fromString: 0, toString: 5 } } },
    ],
  },

  // ── DOMINANT 7TH ─────────────────────────────────────────────────────────
  {
    symbol: 'G7', fullName: 'G Dominant 7th', category: '7th', root: 'G',
    description: 'Creates strong pull to C. Blues and jazz staple.',
    variants: [
      { name: 'Open', fingering: { frets: [3,2,0,0,0,1], fingers: [3,2,0,0,0,1], baseFret: 1 } },
    ],
  },
  {
    symbol: 'C7', fullName: 'C Dominant 7th', category: '7th', root: 'C',
    description: 'Blues and jazz favourite. Pulls toward F.',
    variants: [
      { name: 'Open', fingering: { frets: [-1,3,2,3,1,0], fingers: [0,3,2,4,1,0], baseFret: 1 } },
    ],
  },
  {
    symbol: 'D7', fullName: 'D Dominant 7th', category: '7th', root: 'D',
    description: 'Open and brilliant. Pulls toward G.',
    variants: [
      { name: 'Open', fingering: { frets: [-1,-1,0,2,1,2], fingers: [0,0,0,2,1,3], baseFret: 1 } },
    ],
  },
  {
    symbol: 'E7', fullName: 'E Dominant 7th', category: '7th', root: 'E',
    description: 'Blues machine. Pulls toward A.',
    variants: [
      { name: 'Open', fingering: { frets: [0,2,0,1,0,0], fingers: [0,2,0,1,0,0], baseFret: 1 } },
    ],
  },
  {
    symbol: 'A7', fullName: 'A Dominant 7th', category: '7th', root: 'A',
    description: 'Easy open chord. Pulls toward D.',
    variants: [
      { name: 'Open', fingering: { frets: [-1,0,2,0,2,0], fingers: [0,0,2,0,3,0], baseFret: 1 } },
    ],
  },
  {
    symbol: 'B7', fullName: 'B Dominant 7th', category: '7th', root: 'B',
    description: 'Characteristic country and blues chord. Pulls toward E.',
    variants: [
      { name: 'Open', fingering: { frets: [-1,2,1,2,0,2], fingers: [0,2,1,3,0,4], baseFret: 1 } },
    ],
  },
  {
    symbol: 'F7', fullName: 'F Dominant 7th', category: '7th', root: 'F',
    description: 'Barre based on E7 shape. Pulls strongly toward B♭.',
    variants: [
      { name: 'Barre (E7-shape)', fingering: { frets: [1,3,1,2,1,1], fingers: [1,3,1,2,1,1], baseFret: 1, barre: { fret: 1, fromString: 0, toString: 5 } } },
    ],
  },

  // ── MAJOR 7TH ────────────────────────────────────────────────────────────
  {
    symbol: 'Cmaj7', fullName: 'C Major 7th', category: 'maj7', root: 'C',
    description: 'Dreamy, sophisticated. The open string B gives it lush colour.',
    variants: [
      { name: 'Open', fingering: { frets: [-1,3,2,0,0,0], fingers: [0,3,2,0,0,0], baseFret: 1 } },
    ],
  },
  {
    symbol: 'Dmaj7', fullName: 'D Major 7th', category: 'maj7', root: 'D',
    description: 'Shimmering, jazzy open chord.',
    variants: [
      { name: 'Open', fingering: { frets: [-1,-1,0,2,2,2], fingers: [0,0,0,1,1,1], baseFret: 1, barre: { fret: 2, fromString: 3, toString: 5 } } },
    ],
  },
  {
    symbol: 'Emaj7', fullName: 'E Major 7th', category: 'maj7', root: 'E',
    description: 'Lush and resonant. Often used in open-tuning inspired voicings.',
    variants: [
      { name: 'Open', fingering: { frets: [0,2,1,1,0,0], fingers: [0,3,1,2,0,0], baseFret: 1 } },
    ],
  },
  {
    symbol: 'Amaj7', fullName: 'A Major 7th', category: 'maj7', root: 'A',
    description: 'Lush and sophisticated. One of the easiest maj7 voicings.',
    variants: [
      { name: 'Open', fingering: { frets: [-1,0,2,1,2,0], fingers: [0,0,2,1,3,0], baseFret: 1 } },
    ],
  },
  {
    symbol: 'Fmaj7', fullName: 'F Major 7th', category: 'maj7', root: 'F',
    description: 'A gorgeous open-sounding maj7 that avoids the hard barre.',
    variants: [
      { name: 'Open (no barre)', fingering: { frets: [-1,-1,3,2,1,0], fingers: [0,0,3,2,1,0], baseFret: 1 } },
    ],
  },
  {
    symbol: 'Gmaj7', fullName: 'G Major 7th', category: 'maj7', root: 'G',
    description: 'Rich open chord with the F# adding a shimmering major 7th quality.',
    variants: [
      { name: 'Open', fingering: { frets: [3,2,0,0,0,2], fingers: [3,2,0,0,0,1], baseFret: 1 } },
    ],
  },
  {
    symbol: 'Bmaj7', fullName: 'B Major 7th', category: 'maj7', root: 'B',
    description: 'Lush chord voicing. The major 7th (A#) adds ethereal warmth.',
    variants: [
      { name: 'Position', fingering: { frets: [-1,2,4,3,4,2], fingers: [0,1,3,2,4,1], baseFret: 2 } },
    ],
  },

  // ── MINOR 7TH ────────────────────────────────────────────────────────────
  {
    symbol: 'Am7', fullName: 'A Minor 7th', category: 'min7', root: 'A',
    description: 'Smooth, jazzy, emotional. One of the most used minor 7ths.',
    variants: [
      { name: 'Open', fingering: { frets: [-1,0,2,0,1,0], fingers: [0,0,2,0,1,0], baseFret: 1 } },
    ],
  },
  {
    symbol: 'Dm7', fullName: 'D Minor 7th', category: 'min7', root: 'D',
    description: 'Soulful and smooth. Great in jazz and R&B.',
    variants: [
      { name: 'Open', fingering: { frets: [-1,-1,0,2,1,1], fingers: [0,0,0,3,1,1], baseFret: 1 } },
    ],
  },
  {
    symbol: 'Em7', fullName: 'E Minor 7th', category: 'min7', root: 'E',
    description: 'Extremely easy — almost no fingers needed. Beautiful open voicing.',
    variants: [
      { name: 'Open', fingering: { frets: [0,2,2,0,3,0], fingers: [0,2,3,0,4,0], baseFret: 1 } },
      { name: 'Open (easy)', fingering: { frets: [0,2,0,0,0,0], fingers: [0,1,0,0,0,0], baseFret: 1 } },
    ],
  },
  {
    symbol: 'Bm7', fullName: 'B Minor 7th', category: 'min7', root: 'B',
    description: 'Barre chord with a jazzy, smooth character.',
    variants: [
      { name: 'Barre', fingering: { frets: [-1,2,4,2,3,2], fingers: [0,1,3,1,2,1], baseFret: 2, barre: { fret: 2, fromString: 1, toString: 5 } } },
    ],
  },
  {
    symbol: 'Cm7', fullName: 'C Minor 7th', category: 'min7', root: 'C',
    description: 'Smooth minor 7th barre. Common in jazz and neo-soul in keys like Bb and Eb.',
    variants: [
      { name: 'Barre (Am7-shape, 3rd fret)', fingering: { frets: [-1,3,5,3,4,3], fingers: [0,1,3,1,2,1], baseFret: 3, barre: { fret: 3, fromString: 1, toString: 5 } } },
    ],
  },
  {
    symbol: 'Fm7', fullName: 'F Minor 7th', category: 'min7', root: 'F',
    description: 'Darker minor 7th barre at the 1st fret. Used in jazz, soul, and R&B.',
    variants: [
      { name: 'Barre (Em7-shape, 1st fret)', fingering: { frets: [1,3,1,1,1,1], fingers: [1,3,1,1,1,1], baseFret: 1, barre: { fret: 1, fromString: 0, toString: 5 } } },
    ],
  },
  {
    symbol: 'Gm7', fullName: 'G Minor 7th', category: 'min7', root: 'G',
    description: 'Soulful and rich barre chord. A cornerstone of Bb major progressions.',
    variants: [
      { name: 'Barre (Em7-shape, 3rd fret)', fingering: { frets: [3,5,3,3,3,3], fingers: [1,3,1,1,1,1], baseFret: 3, barre: { fret: 3, fromString: 0, toString: 5 } } },
    ],
  },

  // ── SUS CHORDS ───────────────────────────────────────────────────────────
  {
    symbol: 'Dsus2', fullName: 'D Suspended 2nd', category: 'sus', root: 'D',
    description: 'Unresolved, floating sound. The 3rd replaced by a 2nd.',
    variants: [
      { name: 'Open', fingering: { frets: [-1,-1,0,2,3,0], fingers: [0,0,0,1,2,0], baseFret: 1 } },
    ],
  },
  {
    symbol: 'Dsus4', fullName: 'D Suspended 4th', category: 'sus', root: 'D',
    description: 'Classic rock/pop chord. Resolves beautifully to D major.',
    variants: [
      { name: 'Open', fingering: { frets: [-1,-1,0,2,3,3], fingers: [0,0,0,1,2,3], baseFret: 1 } },
    ],
  },
  {
    symbol: 'Asus2', fullName: 'A Suspended 2nd', category: 'sus', root: 'A',
    description: 'Open, airy sound. Common in folk and pop.',
    variants: [
      { name: 'Open', fingering: { frets: [-1,0,2,2,0,0], fingers: [0,0,1,2,0,0], baseFret: 1 } },
    ],
  },
  {
    symbol: 'Asus4', fullName: 'A Suspended 4th', category: 'sus', root: 'A',
    description: 'Tension that resolves firmly to A major.',
    variants: [
      { name: 'Open', fingering: { frets: [-1,0,2,2,3,0], fingers: [0,0,1,2,4,0], baseFret: 1 } },
    ],
  },
  {
    symbol: 'Esus4', fullName: 'E Suspended 4th', category: 'sus', root: 'E',
    description: 'Common intro/outro chord in rock. Resolves to E major.',
    variants: [
      { name: 'Open', fingering: { frets: [0,2,2,2,0,0], fingers: [0,1,2,3,0,0], baseFret: 1 } },
    ],
  },

  // ── ADD CHORDS ───────────────────────────────────────────────────────────
  {
    symbol: 'Cadd9', fullName: 'C add9', category: 'add', root: 'C',
    description: 'Lush and full. Very popular in pop and rock ballads.',
    variants: [
      { name: 'Open', fingering: { frets: [-1,3,2,0,3,0], fingers: [0,3,2,0,4,0], baseFret: 1 } },
    ],
  },
  {
    symbol: 'Dadd9', fullName: 'D add9', category: 'add', root: 'D',
    description: 'Adds richness to D major without the tension of a full maj9.',
    variants: [
      { name: 'Open', fingering: { frets: [-1,-1,0,2,3,0], fingers: [0,0,0,1,3,0], baseFret: 1 } },
    ],
  },
  {
    symbol: 'Gadd9', fullName: 'G add9', category: 'add', root: 'G',
    description: 'Beautiful, lush open chord. Great for acoustic strumming.',
    variants: [
      { name: 'Open', fingering: { frets: [3,2,0,2,0,3], fingers: [3,2,0,1,0,4], baseFret: 1 } },
    ],
  },

  // ── DIMINISHED ───────────────────────────────────────────────────────────
  {
    symbol: 'Bdim', fullName: 'B Diminished', category: 'dim', root: 'B',
    description: 'Tense, unstable chord. Resolves strongly to C major.',
    variants: [
      { name: 'Open', fingering: { frets: [-1,2,3,4,3,-1], fingers: [0,1,2,4,3,0], baseFret: 2 } },
    ],
  },
  {
    symbol: 'Edim', fullName: 'E Diminished', category: 'dim', root: 'E',
    description: 'Chromatic tension. Used as a passing chord.',
    variants: [
      { name: 'Position', fingering: { frets: [-1,-1,2,3,2,3], fingers: [0,0,1,3,2,4], baseFret: 2 } },
    ],
  },

  // ── AUGMENTED ────────────────────────────────────────────────────────────
  {
    symbol: 'Caug', fullName: 'C Augmented', category: 'aug', root: 'C',
    description: 'Ethereal, unresolved tension. Great as a passing chord to Am.',
    variants: [
      { name: 'Open', fingering: { frets: [-1,3,2,1,1,-1], fingers: [0,4,3,1,2,0], baseFret: 1 } },
    ],
  },
  {
    symbol: 'Eaug', fullName: 'E Augmented', category: 'aug', root: 'E',
    description: 'Shimmer and tension. Works as a V chord substitute.',
    variants: [
      { name: 'Open', fingering: { frets: [0,3,2,1,1,0], fingers: [0,4,3,2,1,0], baseFret: 1 } },
    ],
  },

  // ── POWER CHORDS ──────────────────────────────────────────────────────────
  {
    symbol: 'E5', fullName: 'E Power Chord', category: 'power', root: 'E',
    description: 'The foundational rock chord. Root + 5th. Works on strings 6-4 or 6-5.',
    variants: [
      { name: '2-string', fingering: { frets: [0,2,-1,-1,-1,-1], fingers: [0,3,0,0,0,0], baseFret: 1 } },
      { name: '3-string (w/ octave)', fingering: { frets: [0,2,2,-1,-1,-1], fingers: [0,1,1,0,0,0], baseFret: 1 } },
    ],
  },
  {
    symbol: 'A5', fullName: 'A Power Chord', category: 'power', root: 'A',
    description: 'Root on string 5. Moveable shape — forms Drop D power chords.',
    variants: [
      { name: '2-string', fingering: { frets: [-1,0,2,-1,-1,-1], fingers: [0,0,3,0,0,0], baseFret: 1 } },
      { name: '3-string (w/ octave)', fingering: { frets: [-1,0,2,2,-1,-1], fingers: [0,0,1,1,0,0], baseFret: 1 } },
    ],
  },
  {
    symbol: 'D5', fullName: 'D Power Chord', category: 'power', root: 'D',
    description: 'Power chord rooted on string 4.',
    variants: [
      { name: '3-string', fingering: { frets: [-1,-1,0,2,3,-1], fingers: [0,0,0,1,3,0], baseFret: 1 } },
    ],
  },
];

export const CHORD_CATEGORIES: Record<string, string> = {
  major:  'Major',
  minor:  'Minor',
  '7th':  'Dominant 7th',
  maj7:   'Major 7th',
  min7:   'Minor 7th',
  sus:    'Suspended',
  add:    'Add Chords',
  dim:    'Diminished',
  aug:    'Augmented',
  power:  'Power Chords',
};

export const CATEGORY_ORDER = ['major','minor','7th','maj7','min7','sus','add','dim','aug','power'];
