/* ===================================================================
   Pickup Guide — guitar types, pickup types, selectors, wiring,
   tonal factors (tonewood, body shape, construction, etc.)
   =================================================================== */

export interface PickupType {
  id: string;
  name: string;
  category: 'single-coil' | 'humbucker' | 'p90' | 'active' | 'specialty';
  description: string;
  tone: string;
  output: 'low' | 'medium' | 'medium-high' | 'high' | 'very-high';
  bestFor: string[];
  famousGuitarists: string[];
  wiring: string; // brief wiring notes
}

export interface GuitarType {
  id: string;
  name: string;
  bodyShape: 'solid' | 'semi-hollow' | 'hollow';
  description: string;
  typicalPickups: string; // e.g., "SSS", "HH", "HSS"
  toneProfile: string;
  genres: string[];
  famousModels: string[];
  icon: string;
}

export interface SelectorType {
  id: string;
  name: string;
  positions: number;
  description: string;
  commonUse: string;
  positionMap: { position: string; description: string }[];
}

export interface WiringDiagram {
  id: string;
  name: string;
  config: string; // e.g., "HH", "SSS", "HSS", "HSH"
  description: string;
  components: string[];
  /** ASCII art wiring diagram */
  diagram: string;
  tips: string;
}

export interface ToneFactor {
  id: string;
  category: 'tonewood' | 'construction' | 'body-shape' | 'hardware' | 'electronics';
  name: string;
  description: string;
  toneImpact: string;
  brightness: number;  // 1-10
  warmth: number;      // 1-10
  sustain: number;     // 1-10
  examples: string[];
}

// ── Pickup Types ──────────────────────────────────────────────

export const PICKUP_TYPES: PickupType[] = [
  {
    id: 'strat-single',
    name: 'Stratocaster Single-Coil',
    category: 'single-coil',
    description: 'The classic Fender single-coil pickup with 6 staggered alnico pole pieces. Bright, glassy, and articulate with a signature "quack" in positions 2 and 4.',
    tone: 'Bright, chimey, glassy with pronounced highs and scooped mids. Known for the signature Strat "quack" when combining pickups.',
    output: 'low',
    bestFor: ['Blues', 'Country', 'Funk', 'Indie', 'Clean tones'],
    famousGuitarists: ['Jimi Hendrix', 'John Mayer', 'David Gilmour', 'Stevie Ray Vaughan', 'Mark Knopfler'],
    wiring: '2-conductor: hot wire + ground braid. Typically 5.5–6.5kΩ DC resistance.',
  },
  {
    id: 'tele-single',
    name: 'Telecaster Single-Coil',
    category: 'single-coil',
    description: 'Tele bridge pickup uses a steel baseplate for a brighter, twangier tone than a Strat pickup. The neck pickup is wider and warmer.',
    tone: 'Bridge: sharp twang and bite with cutting highs. Neck: warm and round with a jazzy character. Both positions are very dynamic.',
    output: 'low',
    bestFor: ['Country', 'Blues', 'Rock', 'Americana', 'Alt-country'],
    famousGuitarists: ['Keith Richards', 'Bruce Springsteen', 'Brad Paisley', 'Muddy Waters', 'Joe Strummer'],
    wiring: '2-conductor. Bridge has metal baseplate soldered to ground. Typically 6–7.5kΩ.',
  },
  {
    id: 'paf-humbucker',
    name: 'PAF Humbucker',
    category: 'humbucker',
    description: 'The original "Patent Applied For" humbucker designed by Seth Lover at Gibson in 1955. Two coils wired in series cancel 60-cycle hum while producing a warm, full tone.',
    tone: 'Warm, thick, and smooth with a sweet midrange bloom. Less treble bite than single-coils but richer harmonics and more sustain.',
    output: 'medium',
    bestFor: ['Classic Rock', 'Blues', 'Jazz', 'Hard Rock', 'Indie'],
    famousGuitarists: ['Jimmy Page', 'Slash', 'Duane Allman', 'Peter Green', 'Billy Gibbons'],
    wiring: '4-conductor (modern): allows coil-split and series/parallel wiring. Vintage 2-conductor braided shield.',
  },
  {
    id: 'high-output-hb',
    name: 'High-Output Humbucker',
    category: 'humbucker',
    description: 'Overwound humbucker with ceramic or alnico 5 magnets for aggressive, high-gain tones. More windings = higher output and a tighter, more compressed sound.',
    tone: 'Thick, punchy, aggressive with tight lows and a midrange growl. Saturates amps quickly for heavy distortion.',
    output: 'high',
    bestFor: ['Metal', 'Hard Rock', 'Punk', 'Djent', 'Thrash'],
    famousGuitarists: ['Dimebag Darrell', 'James Hetfield', 'Dave Mustaine', 'Zakk Wylde', 'Tony Iommi'],
    wiring: '4-conductor standard. Ceramic magnets are common. 12–16kΩ DC resistance.',
  },
  {
    id: 'p90',
    name: 'P-90',
    category: 'p90',
    description: 'Gibson\'s wide single-coil from 1946. Sits between a single-coil and humbucker — fatter coil than a Strat pickup but still a single coil so it has some hum.',
    tone: 'Gritty, raw, and thick with a biting midrange. More aggressive than a Strat single-coil but more open and dynamic than a humbucker.',
    output: 'medium',
    bestFor: ['Punk', 'Blues', 'Garage Rock', 'Grunge', 'Indie'],
    famousGuitarists: ['Pete Townshend', 'Billie Joe Armstrong', 'Leslie West', 'Bob Mould', 'Johnny Thunders'],
    wiring: '2-conductor. Soapbar or dog-ear mounting. 7–9kΩ DC resistance.',
  },
  {
    id: 'mini-humbucker',
    name: 'Mini Humbucker',
    category: 'humbucker',
    description: 'A narrower humbucker originally designed for Epiphone. Brighter and more focused than a full-size humbucker while still canceling hum.',
    tone: 'Clear, focused, and slightly bright with a tight low end. Less midrange thickness than a PAF but hum-free with good note separation.',
    output: 'medium',
    bestFor: ['Classic Rock', 'Blues', 'Jazz Fusion', 'Pop Rock'],
    famousGuitarists: ['Joe Perry', 'Johnny Winter', 'Robbie Robertson'],
    wiring: '2 or 4-conductor. Fits in mini-humbucker routes or with an adapter ring in full-size routes.',
  },
  {
    id: 'emg-81',
    name: 'EMG 81 Active',
    category: 'active',
    description: 'The industry-standard active pickup for metal. Uses a 9V battery-powered preamp for a very hot, compressed signal with almost no noise.',
    tone: 'Extremely tight, focused, and compressed with surgical precision. Scooped mids, razor-sharp attack, and a very clean signal even at extreme gain.',
    output: 'very-high',
    bestFor: ['Metal', 'Thrash', 'Death Metal', 'Djent', 'Industrial'],
    famousGuitarists: ['James Hetfield', 'Kerry King', 'Zakk Wylde', 'Tom Morello'],
    wiring: 'Quick-connect solderless system. Requires 9V battery (or 18V for more headroom). Very easy install.',
  },
  {
    id: 'emg-85',
    name: 'EMG 85 Active',
    category: 'active',
    description: 'EMG\'s warmer active pickup with alnico magnets instead of the 81\'s ceramic. Often used in the neck position paired with an 81 bridge.',
    tone: 'Warmer and smoother than the EMG 81 with more midrange presence and a vocal quality. Still very tight and quiet.',
    output: 'very-high',
    bestFor: ['Metal', 'Hard Rock', 'Prog Metal', 'Clean leads'],
    famousGuitarists: ['Kirk Hammett', 'Zakk Wylde (neck)', 'Rob Flynn'],
    wiring: 'Same quick-connect system as EMG 81. Drop-in swap between EMGs.',
  },
  {
    id: 'filtertron',
    name: 'Filter\'Tron',
    category: 'specialty',
    description: 'Gretsch\'s lower-output humbucker with a brighter, jangly tone. Smaller coils and higher-strength magnets give it an airy, articulate quality.',
    tone: 'Bright, twangy, and jangly with a clear, chime-like quality. Cleaner than a PAF humbucker with more treble sparkle and less bass mud.',
    output: 'low',
    bestFor: ['Rockabilly', 'Country', 'Indie', 'Garage Rock', 'New Wave'],
    famousGuitarists: ['Brian Setzer', 'Chet Atkins', 'Malcolm Young', 'Billy Duffy'],
    wiring: '2 or 4-conductor. Standard humbucker wiring applies.',
  },
  {
    id: 'jazzmaster',
    name: 'Jazzmaster Single-Coil',
    category: 'single-coil',
    description: 'Wide, flat single-coil pickup wound on a broad, shallow bobbin. Designed for jazz but adopted by shoegaze and indie artists for its dark, warm tone.',
    tone: 'Dark, warm, and thick for a single-coil. Less treble than a Strat pickup with a fatter fundamental. Very responsive to picking dynamics.',
    output: 'medium',
    bestFor: ['Shoegaze', 'Indie', 'Post-Punk', 'Jazz', 'Surf Rock'],
    famousGuitarists: ['Kevin Shields', 'J Mascis', 'Elvis Costello', 'Nels Cline', 'Thurston Moore'],
    wiring: '2-conductor. Wider footprint than Strat pickups — requires Jazzmaster routing.',
  },
  {
    id: 'lipstick-tube',
    name: 'Lipstick Tube',
    category: 'specialty',
    description: 'Originally from Danelectro guitars, the coil is wound inside a chrome lipstick tube. Lo-fi, thin, and jangly with a unique gritty character.',
    tone: 'Thin, metallic, and jangly with a lo-fi charm. Very bright with a unique "papery" quality. Distortion sounds fuzzy and raw.',
    output: 'low',
    bestFor: ['Garage Rock', 'Lo-fi', 'Indie', 'Surf', 'Blues'],
    famousGuitarists: ['Jimmy Page (on some recordings)', 'Beck Hansen', 'Jack White'],
    wiring: '2-conductor. Unique mounting — often specific to Danelectro-style guitars.',
  },
  {
    id: 'gold-foil',
    name: 'Gold Foil',
    category: 'specialty',
    description: 'Vintage Japanese pickup design with a distinctive gold metallic cover. Recently revived by Fender. Produces a dark, fat tone with unique midrange character.',
    tone: 'Warm, dark, and gritty with a thick midrange. Has a compressed, almost mic-like quality that is very expressive and dynamic.',
    output: 'medium',
    bestFor: ['Blues', 'Funk', 'Indie', 'R&B', 'Soul'],
    famousGuitarists: ['Ry Cooder', 'various Japanese surf guitarists'],
    wiring: '2-conductor. Standard single-coil wiring. Various mounting options available.',
  },
];

// ── Guitar Types ──────────────────────────────────────────────

export const GUITAR_TYPES: GuitarType[] = [
  {
    id: 'strat',
    name: 'Stratocaster',
    bodyShape: 'solid',
    description: 'The iconic double-cutaway solid body introduced in 1954. Contoured body with a bolt-on neck, tremolo bridge, and typically three single-coil pickups.',
    typicalPickups: 'SSS (3 single-coils)',
    toneProfile: 'Bright, glassy, and versatile with signature quack in positions 2 & 4',
    genres: ['Blues', 'Rock', 'Funk', 'Pop', 'Country'],
    famousModels: ['Fender Stratocaster', 'Fender Player Plus', 'Suhr Classic S', 'PRS Silver Sky'],
    icon: '🎸',
  },
  {
    id: 'tele',
    name: 'Telecaster',
    bodyShape: 'solid',
    description: 'The first commercially successful solid-body electric guitar (1950). Simple slab body, bolt-on neck, fixed bridge, and two single-coils.',
    typicalPickups: 'SS (bridge + neck single-coils)',
    toneProfile: 'Twangy, bright, and cutting with excellent note definition',
    genres: ['Country', 'Blues', 'Rock', 'Indie', 'Americana'],
    famousModels: ['Fender Telecaster', 'Fender Esquire', 'G&L ASAT', 'Suhr Classic T'],
    icon: '🎸',
  },
  {
    id: 'les-paul',
    name: 'Les Paul',
    bodyShape: 'solid',
    description: 'Gibson\'s legendary single-cutaway with a carved maple cap over a mahogany body, set neck, and two humbuckers. Heavy and sustaining.',
    typicalPickups: 'HH (2 humbuckers)',
    toneProfile: 'Warm, thick, and sustaining with rich midrange and smooth highs',
    genres: ['Rock', 'Blues', 'Hard Rock', 'Jazz', 'Metal'],
    famousModels: ['Gibson Les Paul Standard', 'Gibson Les Paul Custom', 'Epiphone Les Paul', 'ESP Eclipse'],
    icon: '🎸',
  },
  {
    id: 'sg',
    name: 'SG',
    bodyShape: 'solid',
    description: 'Gibson\'s thinner, lighter double-cutaway with all-mahogany construction and a set neck. Neck joint at the 22nd fret gives full upper-fret access.',
    typicalPickups: 'HH (2 humbuckers)',
    toneProfile: 'Aggressive, biting midrange with a rawer, more open sound than a Les Paul',
    genres: ['Rock', 'Hard Rock', 'Blues', 'Metal', 'Punk'],
    famousModels: ['Gibson SG Standard', 'Gibson SG Special', 'Epiphone SG'],
    icon: '🎸',
  },
  {
    id: 'superstrat',
    name: 'Superstrat',
    bodyShape: 'solid',
    description: 'A Strat-inspired design optimized for speed and heavy tones. Typically has a flatter fretboard radius, thinner neck, Floyd Rose trem, and at least one humbucker.',
    typicalPickups: 'HSS or HSH',
    toneProfile: 'Versatile — bridge humbucker for heavy riffs, single-coils for clean/lead work',
    genres: ['Metal', 'Shred', 'Prog', 'Hard Rock', 'Fusion'],
    famousModels: ['Ibanez RG', 'Jackson Soloist', 'Charvel DK24', 'ESP M-II'],
    icon: '🎸',
  },
  {
    id: 'semi-hollow',
    name: 'Semi-Hollow',
    bodyShape: 'semi-hollow',
    description: 'A center-block construction with hollow wings. The solid center block reduces feedback while the hollow chambers add air and resonance.',
    typicalPickups: 'HH (2 humbuckers)',
    toneProfile: 'Warm and woody with natural acoustic resonance but tighter than a full hollow body',
    genres: ['Blues', 'Jazz', 'Indie', 'Rock', 'Soul'],
    famousModels: ['Gibson ES-335', 'Epiphone Sheraton', 'Ibanez Artcore AS93', 'Guild Starfire'],
    icon: '🎸',
  },
  {
    id: 'hollow',
    name: 'Hollow Body',
    bodyShape: 'hollow',
    description: 'Fully hollow electric guitar with no center block. Maximum acoustic resonance and air. Prone to feedback at high volumes but incredibly warm tone.',
    typicalPickups: 'HH (humbuckers or Filter\'Trons)',
    toneProfile: 'Very warm, round, and airy with deep bass and singing highs',
    genres: ['Jazz', 'Rockabilly', 'Blues', 'Country', 'Swing'],
    famousModels: ['Gibson ES-175', 'Gretsch 6120', 'Epiphone Casino', 'D\'Angelico Excel'],
    icon: '🎸',
  },
  {
    id: 'offset',
    name: 'Offset',
    bodyShape: 'solid',
    description: 'Guitars with an asymmetric waist (upper horn offset from lower). Includes the Jazzmaster, Jaguar, and Mustang. Known for distinctive aesthetics and tones.',
    typicalPickups: 'SS (Jazzmaster-style or Jaguar-style)',
    toneProfile: 'Dark, warm, and thick (Jazzmaster) or bright and snappy (Jaguar)',
    genres: ['Shoegaze', 'Indie', 'Post-Punk', 'Surf', 'Alt Rock'],
    famousModels: ['Fender Jazzmaster', 'Fender Jaguar', 'Fender Mustang', 'Squier Offset'],
    icon: '🎸',
  },
  {
    id: 'explorer',
    name: 'Explorer / V / Extreme Shapes',
    bodyShape: 'solid',
    description: 'Radical body shapes designed for visual impact and playing while standing. All-mahogany construction typical. Flying V, Explorer, and BC Rich shapes.',
    typicalPickups: 'HH (2 humbuckers)',
    toneProfile: 'Aggressive, midrange-forward with excellent sustain from mahogany body',
    genres: ['Metal', 'Hard Rock', 'Thrash', 'Punk'],
    famousModels: ['Gibson Explorer', 'Gibson Flying V', 'Jackson King V', 'Dean ML', 'BC Rich Warlock'],
    icon: '🎸',
  },
  {
    id: 'multiscale',
    name: 'Multi-Scale / Fan-Fret',
    bodyShape: 'solid',
    description: 'Uses different scale lengths for bass and treble strings (fan-fret design). Longer bass strings have tighter tension for better clarity in low tunings.',
    typicalPickups: 'HH (angled humbuckers)',
    toneProfile: 'Very tight and defined low end with clear trebles — ideal for extended range',
    genres: ['Djent', 'Prog Metal', 'Math Rock', 'Modern Metal'],
    famousModels: ['Strandberg Boden', 'Ibanez RGD', 'Dingwall', 'Ormsby Hype GTR'],
    icon: '🎸',
  },
];

// ── Selector Types ────────────────────────────────────────────

export const SELECTOR_TYPES: SelectorType[] = [
  {
    id: '5-way-blade',
    name: '5-Way Blade Switch',
    positions: 5,
    description: 'The standard Stratocaster selector. A blade-style lever that clicks between 5 positions, mixing the three pickups in different combinations.',
    commonUse: 'Strat-style guitars with 3 pickups (SSS, HSS, HSH)',
    positionMap: [
      { position: '1 (down)', description: 'Bridge pickup only — brightest, most cutting tone' },
      { position: '2', description: 'Bridge + Middle — the classic "quack" / funky tone' },
      { position: '3', description: 'Middle pickup only — warm and balanced' },
      { position: '4', description: 'Middle + Neck — warm "quack," slightly thicker than pos 2' },
      { position: '5 (up)', description: 'Neck pickup only — warmest, fullest tone' },
    ],
  },
  {
    id: '3-way-blade',
    name: '3-Way Blade Switch',
    positions: 3,
    description: 'Standard Telecaster selector. A blade or lever switch with three positions for the two pickups and their combination.',
    commonUse: 'Telecaster-style and some 2-pickup guitars',
    positionMap: [
      { position: '1 (down)', description: 'Bridge pickup only — bright and twangy' },
      { position: '2 (middle)', description: 'Both pickups together — blended and balanced' },
      { position: '3 (up)', description: 'Neck pickup only — warm and round' },
    ],
  },
  {
    id: '3-way-toggle',
    name: '3-Way Toggle Switch',
    positions: 3,
    description: 'The classic Gibson toggle switch, mounted on the upper bout. A short lever that rocks between rhythm (neck), middle (both), and treble (bridge).',
    commonUse: 'Les Paul, SG, ES-335, and other 2-humbucker guitars',
    positionMap: [
      { position: 'Rhythm (up)', description: 'Neck pickup — warm, thick, jazzy tone' },
      { position: 'Middle', description: 'Both pickups — balanced, full, slightly scooped' },
      { position: 'Treble (down)', description: 'Bridge pickup — bright, aggressive, cutting' },
    ],
  },
  {
    id: '5-way-super',
    name: '5-Way Super Switch',
    positions: 5,
    description: 'An advanced rotary or blade switch with more contact poles than a standard 5-way. Allows complex wiring like coil splits, series/parallel, and phase switching in different positions.',
    commonUse: 'HSS, HSH, and custom-wired guitars wanting more tonal options',
    positionMap: [
      { position: '1', description: 'Bridge humbucker (full)' },
      { position: '2', description: 'Bridge coil-split + Middle (or custom)' },
      { position: '3', description: 'Middle pickup only' },
      { position: '4', description: 'Middle + Neck (or custom series combo)' },
      { position: '5', description: 'Neck pickup only' },
    ],
  },
  {
    id: 'rotary',
    name: 'Rotary / Varitone Switch',
    positions: 6,
    description: 'A multi-position rotary knob that selects different capacitor values to shape the tone. Popularized by Gibson\'s Lucille (BB King). Offers subtle tonal variations.',
    commonUse: 'Custom builds, jazz guitars, BB King Lucille',
    positionMap: [
      { position: '1', description: 'Bypass — no filtering, full signal' },
      { position: '2', description: 'Slight treble cut — warmer but still open' },
      { position: '3', description: 'Moderate cut — warm and smooth' },
      { position: '4', description: 'Heavy treble roll-off — dark and mellow' },
      { position: '5', description: 'Bass emphasis — thick and thumpy' },
      { position: '6', description: 'Maximum filtering — very dark, muffled, extreme' },
    ],
  },
  {
    id: 'push-pull',
    name: 'Push-Pull Pot (Coil Split/Tap)',
    positions: 2,
    description: 'A potentiometer with a built-in DPDT switch activated by pulling the knob up. Most commonly used to coil-split humbuckers for single-coil tones.',
    commonUse: 'Any guitar with humbuckers wanting single-coil option',
    positionMap: [
      { position: 'Down (normal)', description: 'Humbucker mode — full, thick, hum-canceling' },
      { position: 'Up (pulled)', description: 'Coil-split — one coil active, thinner single-coil tone' },
    ],
  },
];

// ── Wiring Diagrams (ASCII art) ──────────────────────────────

export const WIRING_DIAGRAMS: WiringDiagram[] = [
  {
    id: 'hh-standard',
    name: 'Standard 2-Humbucker',
    config: 'HH',
    description: 'Classic Les Paul / SG wiring: two humbuckers, 3-way toggle, 2 volume pots, 2 tone pots. Each pickup has independent volume and tone control.',
    components: ['2 Humbuckers', '3-Way Toggle', '2 Volume Pots (500kΩ)', '2 Tone Pots (500kΩ)', '2 Tone Caps (0.022µF)', 'Output Jack'],
    diagram: `
    ┌──────────────────────────────┐
    │  NECK PU         BRIDGE PU  │
    │   ┌───┐           ┌───┐    │
    │   │ N │           │ B │    │
    │   └─┬─┘           └─┬─┘    │
    │     │               │       │
    │     ▼               ▼       │
    │  ┌──────┐       ┌──────┐   │
    │  │ Vol₁ │       │ Vol₂ │   │
    │  └──┬───┘       └──┬───┘   │
    │     │               │       │
    │  ┌──────┐       ┌──────┐   │
    │  │ Tone₁│       │ Tone₂│   │
    │  └──┬───┘       └──┬───┘   │
    │     │               │       │
    │     └──────┬────────┘       │
    │            ▼                │
    │     ┌────────────┐          │
    │     │ 3-Way Toggle│         │
    │     └──────┬─────┘          │
    │            ▼                │
    │       ┌────────┐            │
    │       │ Output │            │
    │       └────────┘            │
    └──────────────────────────────┘`,
    tips: 'Use 500kΩ pots for humbuckers (250kΩ makes them too dark). 0.022µF tone caps are standard — try 0.047µF for a darker tone sweep. Wire volume pots with a treble bleed cap (680pF + 150kΩ resistor) to keep brightness when rolling down.',
  },
  {
    id: 'sss-standard',
    name: 'Standard 3 Single-Coil (Strat)',
    config: 'SSS',
    description: 'Classic Stratocaster wiring: three single-coils, 5-way blade switch, 1 master volume, 2 tone pots (neck and middle).',
    components: ['3 Single-Coils', '5-Way Blade Switch', '1 Master Volume (250kΩ)', '2 Tone Pots (250kΩ)', '2 Tone Caps (0.047µF)', 'Output Jack'],
    diagram: `
    ┌────────────────────────────────────┐
    │  NECK PU    MID PU    BRIDGE PU   │
    │   ┌───┐     ┌───┐     ┌───┐      │
    │   │ N │     │ M │     │ B │      │
    │   └─┬─┘     └─┬─┘     └─┬─┘      │
    │     │         │         │         │
    │     └────┬────┴────┬────┘         │
    │          ▼         │              │
    │   ┌────────────┐   │              │
    │   │ 5-Way Blade│   │              │
    │   └──────┬─────┘   │              │
    │          ▼         │              │
    │     ┌────────┐     │              │
    │     │ Master │     │              │
    │     │ Volume │     │              │
    │     └──┬─────┘     │              │
    │        │     ┌─────┘              │
    │        ▼     ▼                    │
    │   ┌──────┐ ┌──────┐              │
    │   │Tone 1│ │Tone 2│              │
    │   │(N+M) │ │ (Br) │              │
    │   └──┬───┘ └──┬───┘              │
    │      └───┬────┘                   │
    │          ▼                        │
    │     ┌────────┐                    │
    │     │ Output │                    │
    │     └────────┘                    │
    └────────────────────────────────────┘`,
    tips: 'Use 250kΩ pots for single-coils (500kΩ is too bright). Standard Strat wiring only applies tone controls to neck and middle — mod tip: bridge the bridge pickup to Tone 2 for tone control on the bridge pickup too.',
  },
  {
    id: 'hss-standard',
    name: 'HSS (Humbucker + 2 Singles)',
    config: 'HSS',
    description: 'Popular modern Strat wiring: bridge humbucker for heavier tones, neck and middle single-coils for cleans. Often includes a push-pull coil split on the bridge humbucker.',
    components: ['1 Bridge Humbucker', '2 Single-Coils', '5-Way Blade', '1 Master Volume (500kΩ)', '2 Tone Pots (250kΩ)', 'Push-Pull (optional coil split)', 'Output Jack'],
    diagram: `
    ┌────────────────────────────────────┐
    │  NECK PU    MID PU   BRIDGE HB    │
    │   ┌───┐     ┌───┐    ┌─────┐     │
    │   │ N │     │ M │    │HB ══│     │
    │   └─┬─┘     └─┬─┘    └──┬──┘     │
    │     │         │         │         │
    │     └────┬────┴────┬────┘         │
    │          ▼                        │
    │   ┌────────────┐                  │
    │   │ 5-Way Blade│                  │
    │   └──────┬─────┘                  │
    │          ▼                        │
    │    ┌──────────┐   ┌───────────┐   │
    │    │Master Vol│   │ Push-Pull │   │
    │    │  500kΩ  │   │Coil Split │   │
    │    └────┬────┘   └─────┬─────┘   │
    │         │               │         │
    │    ┌────┴───┐    ┌─────┴────┐    │
    │    │ Tone 1 │    │  Tone 2  │    │
    │    │  250kΩ │    │  250kΩ  │    │
    │    └───┬────┘    └────┬────┘    │
    │        └──────┬───────┘         │
    │               ▼                  │
    │          ┌────────┐              │
    │          │ Output │              │
    │          └────────┘              │
    └────────────────────────────────────┘`,
    tips: 'Use a 500kΩ master volume to keep the humbucker bright, or try a 300kΩ compromise. Add a push-pull pot on Tone 2 to coil-split the humbucker — connect the green and bare wires to the switch.',
  },
  {
    id: 'tele-standard',
    name: 'Standard Telecaster',
    config: 'SS (Tele)',
    description: 'Classic 1952-style Telecaster wiring: bridge and neck single-coils, 3-way blade switch, 1 master volume, 1 master tone.',
    components: ['Tele Bridge Pickup', 'Tele Neck Pickup', '3-Way Blade', '1 Volume (250kΩ)', '1 Tone (250kΩ)', 'Tone Cap (0.047µF)', 'Output Jack'],
    diagram: `
    ┌────────────────────────────────┐
    │  NECK PU          BRIDGE PU   │
    │   ┌───┐            ┌───┐     │
    │   │ N │            │ B │     │
    │   └─┬─┘            └─┬─┘     │
    │     │                │        │
    │     └────────┬───────┘        │
    │              ▼                │
    │       ┌───────────┐           │
    │       │ 3-Way Blade│          │
    │       └─────┬─────┘           │
    │             ▼                 │
    │        ┌────────┐             │
    │        │ Volume │             │
    │        │ 250kΩ  │             │
    │        └───┬────┘             │
    │            ▼                  │
    │        ┌────────┐             │
    │        │  Tone  │             │
    │        │ 250kΩ  │             │
    │        └───┬────┘             │
    │            ▼                  │
    │       ┌────────┐              │
    │       │ Output │              │
    │       └────────┘              │
    └────────────────────────────────┘`,
    tips: 'Modern Tele wiring has the 3-way go: bridge, both, neck. Vintage wiring originally had a dark bass-cut circuit on position 1. 0.047µF cap is standard — try a 0.033µF for a brighter tone roll-off.',
  },
  {
    id: 'hh-coilsplit',
    name: '2-Humbucker with Coil Split',
    config: 'HH + Split',
    description: 'Modern take on the Les Paul wiring adding push-pull pots to coil-split each humbucker independently, giving you 4 pickup voices: full humbucker and single-coil for each.',
    components: ['2 Humbuckers (4-conductor)', '3-Way Toggle', '2 Push-Pull Volume Pots (500kΩ)', '2 Tone Pots (500kΩ)', '2 Tone Caps (0.022µF)', 'Output Jack'],
    diagram: `
    ┌──────────────────────────────────┐
    │  NECK PU            BRIDGE PU   │
    │  ┌─────┐            ┌─────┐    │
    │  │HB ══│            │HB ══│    │
    │  └──┬──┘            └──┬──┘    │
    │     │ 4-wire           │ 4-wire │
    │     ▼                  ▼        │
    │ ┌──────────┐    ┌──────────┐   │
    │ │Push-Pull │    │Push-Pull │   │
    │ │ Vol₁ 500k│    │ Vol₂ 500k│   │
    │ │ ↕ Split  │    │ ↕ Split  │   │
    │ └────┬─────┘    └────┬─────┘   │
    │      ▼               ▼         │
    │ ┌────────┐      ┌────────┐    │
    │ │ Tone₁  │      │ Tone₂  │    │
    │ └───┬────┘      └───┬────┘    │
    │     └──────┬────────┘         │
    │            ▼                   │
    │     ┌────────────┐             │
    │     │ 3-Way Toggle│            │
    │     └──────┬─────┘             │
    │            ▼                   │
    │       ┌────────┐               │
    │       │ Output │               │
    │       └────────┘               │
    └──────────────────────────────────┘`,
    tips: 'You MUST use 4-conductor humbuckers for coil split. Connect the coil tap wire (usually green + bare) to the switch lug. When split, only one coil operates — you lose hum canceling but gain single-coil clarity.',
  },
];

// ── Tone Factors ──────────────────────────────────────────────

export const TONE_FACTORS: ToneFactor[] = [
  // Tonewoods
  {
    id: 'alder',
    category: 'tonewood',
    name: 'Alder',
    description: 'The most common Fender body wood. A lightweight hardwood with a balanced, full-spectrum tone. Not too bright, not too dark — the Goldilocks tonewood.',
    toneImpact: 'Balanced across all frequencies with a slight upper-midrange emphasis and clean low end',
    brightness: 6, warmth: 6, sustain: 6,
    examples: ['Fender Stratocaster', 'Fender Telecaster', 'Fender Jazzmaster'],
  },
  {
    id: 'mahogany',
    category: 'tonewood',
    name: 'Mahogany',
    description: 'The classic Gibson body and neck wood. Dense and warm with a pronounced midrange. Used for bodies, necks, and sometimes one-piece constructions.',
    toneImpact: 'Warm, thick, and midrange-heavy with soft highs and strong fundamentals',
    brightness: 3, warmth: 9, sustain: 8,
    examples: ['Gibson Les Paul (body)', 'Gibson SG', 'PRS Custom 24 (body)'],
  },
  {
    id: 'maple',
    category: 'tonewood',
    name: 'Maple',
    description: 'A very hard, dense wood used for tops, necks, and fretboards. Adds brightness, snap, and sustain. Figured varieties (flame, quilt) are prized for appearance.',
    toneImpact: 'Bright, snappy, and articulate with excellent note definition and sustain',
    brightness: 9, warmth: 3, sustain: 8,
    examples: ['Les Paul carved maple top', 'Strat maple neck/fretboard', 'PRS maple top'],
  },
  {
    id: 'ash',
    category: 'tonewood',
    name: 'Ash (Swamp Ash)',
    description: 'A lightweight, resonant wood with pronounced grain. Swamp ash (lighter) is prized for its open, airy tone. Northern ash (heavier) is brighter and snappier.',
    toneImpact: 'Bright with scooped mids, airy and resonant with a sweet top end',
    brightness: 7, warmth: 5, sustain: 6,
    examples: ['1950s Fender Telecaster', 'Fender Strat (blonde)', 'G&L guitars'],
  },
  {
    id: 'rosewood',
    category: 'tonewood',
    name: 'Rosewood',
    description: 'A dense, oily hardwood primarily used for fretboards (Indian rosewood) and occasionally bodies (Brazilian rosewood, now rare). Warm and complex overtones.',
    toneImpact: 'Warm and smooth with complex overtones and a slightly compressed feel',
    brightness: 4, warmth: 8, sustain: 7,
    examples: ['Most fretboards since the 1960s', 'Gibson acoustics', 'PRS rosewood fretboards'],
  },
  {
    id: 'ebony',
    category: 'tonewood',
    name: 'Ebony',
    description: 'The hardest and densest common fretboard wood. Very smooth playing surface with a glassy, fast feel. Favored on high-end instruments.',
    toneImpact: 'Very bright and snappy with fast attack, excellent note clarity and a "piano-like" quality',
    brightness: 9, warmth: 3, sustain: 8,
    examples: ['Gibson Les Paul Custom', 'Many metal guitars', 'Taylor & Martin acoustics'],
  },
  {
    id: 'basswood',
    category: 'tonewood',
    name: 'Basswood',
    description: 'A soft, lightweight wood with a neutral, balanced tone. Very common in Japanese-made guitars. Lets the pickups and electronics define the sound.',
    toneImpact: 'Neutral and balanced with a slight midrange emphasis, very responsive to pickup character',
    brightness: 5, warmth: 5, sustain: 5,
    examples: ['Ibanez RG/JEM', 'Many Jackson models', 'EVH Wolfgang'],
  },
  {
    id: 'korina',
    category: 'tonewood',
    name: 'Korina (Limba)',
    description: 'An African tonewood used on Gibson\'s original Explorer and Flying V in 1958. Similar to mahogany but slightly brighter with a more open midrange.',
    toneImpact: 'Warm like mahogany but with more upper-midrange clarity and a more open, airy quality',
    brightness: 5, warmth: 7, sustain: 7,
    examples: ['1958 Gibson Explorer', '1958 Gibson Flying V', 'Various boutique builds'],
  },

  // Construction Methods
  {
    id: 'bolt-on',
    category: 'construction',
    name: 'Bolt-On Neck',
    description: 'Neck attaches to the body with 3-4 screws and a metal plate. The most common construction (Fender). Easy to manufacture and replace. Slightly tighter, snappier tone.',
    toneImpact: 'Snappy attack, slightly tighter sound with pronounced treble. Less sustain than set/through-neck but more "pop" and definition.',
    brightness: 7, warmth: 4, sustain: 5,
    examples: ['Fender Stratocaster', 'Fender Telecaster', 'Ibanez RG', 'Music Man'],
  },
  {
    id: 'set-neck',
    category: 'construction',
    name: 'Set Neck (Glued-In)',
    description: 'Neck is glued into a carved pocket in the body using a dovetail or mortise-and-tenon joint. The Gibson standard. Better vibration transfer than bolt-on.',
    toneImpact: 'Warmer, rounder attack with more sustain. Better resonance transfer between neck and body. Midrange is fuller and more "singing."',
    brightness: 5, warmth: 7, sustain: 8,
    examples: ['Gibson Les Paul', 'Gibson SG', 'PRS Custom 24', 'Guild guitars'],
  },
  {
    id: 'neck-through',
    category: 'construction',
    name: 'Neck-Through Body',
    description: 'The neck is a single piece (or laminate) that runs the entire length of the instrument. Body "wings" are glued to the sides. Maximum sustain and resonance.',
    toneImpact: 'Extremely long sustain, smooth attack, and even frequency response. The whole instrument resonates as one piece. Very consistent tone.',
    brightness: 5, warmth: 6, sustain: 10,
    examples: ['Gibson Firebird', 'Jackson Soloist', 'BC Rich', 'Many high-end metal guitars'],
  },

  // Body Shapes
  {
    id: 'solid-body',
    category: 'body-shape',
    name: 'Solid Body',
    description: 'A guitar body carved from one or more solid pieces of wood with no hollow chambers. The most common electric guitar type. Tone shaped primarily by pickups and wood.',
    toneImpact: 'Focused, controlled, and resistant to feedback. Tone depends heavily on wood species, pickups, and hardware.',
    brightness: 6, warmth: 5, sustain: 7,
    examples: ['Stratocaster', 'Les Paul', 'SG', 'Ibanez RG'],
  },
  {
    id: 'semi-hollow-shape',
    category: 'body-shape',
    name: 'Semi-Hollow Body',
    description: 'Has a solid center block running through the body with hollow wings on either side. Combines electric sustain with acoustic-like resonance and warmth.',
    toneImpact: 'Warmer and more open than solid body with natural acoustic resonance. Some feedback at high volumes but much more controlled than full hollow.',
    brightness: 5, warmth: 7, sustain: 7,
    examples: ['Gibson ES-335', 'Epiphone Sheraton', 'PRS Hollowbody II'],
  },
  {
    id: 'hollow-shape',
    category: 'body-shape',
    name: 'Full Hollow Body',
    description: 'Completely hollow interior like an acoustic guitar. Maximum acoustic resonance. Feedback-prone at volume but produces the most organic, airy electric tone.',
    toneImpact: 'Very warm, airy, and resonant with natural compression. Bass is deep and round, highs are chimey. Feedback is both a limitation and an expressive tool.',
    brightness: 4, warmth: 9, sustain: 6,
    examples: ['Gibson ES-175', 'Gretsch 6120', 'Epiphone Casino', 'Gibson L-5'],
  },
  {
    id: 'chambered',
    category: 'body-shape',
    name: 'Chambered (Weight-Relieved) Body',
    description: 'A solid body with internal cavities ("Swiss cheese" or strategic chambers) to reduce weight. Modern Gibson Les Pauls often use this. Slightly more resonant than fully solid.',
    toneImpact: 'Similar to solid body but with a touch more openness and acoustic-like resonance. Slightly reduced sustain in some cases, slightly livelier feel.',
    brightness: 6, warmth: 6, sustain: 6,
    examples: ['Gibson Les Paul Standard (modern)', 'Various custom builds'],
  },

  // Hardware Factors
  {
    id: 'fixed-bridge',
    category: 'hardware',
    name: 'Fixed Bridge (Hardtail / Tune-O-Matic)',
    description: 'A bridge that does not move. Includes Fender hardtail, Gibson Tune-O-Matic, and wrap-around styles. Maximum string-to-body coupling and tuning stability.',
    toneImpact: 'Best sustain and resonance. All string energy transfers directly to the body. Rock-solid tuning stability.',
    brightness: 6, warmth: 6, sustain: 9,
    examples: ['Gibson Les Paul (TOM)', 'Fender Hardtail Strat', 'PRS Stoptail'],
  },
  {
    id: 'tremolo-bridge',
    category: 'hardware',
    name: 'Tremolo / Vibrato Bridge',
    description: 'A spring-loaded bridge that allows pitch bending. Ranges from subtle (Fender vintage trem) to extreme (Floyd Rose). Springs absorb some string energy.',
    toneImpact: 'Slightly less sustain than fixed bridges due to spring coupling. Tone is slightly more "airy" and less direct. The springs themselves can resonate sympathetically.',
    brightness: 6, warmth: 5, sustain: 6,
    examples: ['Fender Synchronized Tremolo', 'Bigsby vibrato', 'Floyd Rose'],
  },
  {
    id: 'floyd-rose',
    category: 'hardware',
    name: 'Floyd Rose Locking Tremolo',
    description: 'A double-locking tremolo system that clamps strings at the nut and bridge. Allows extreme pitch bending (dive bombs, pull-ups) with perfect return to pitch.',
    toneImpact: 'Very tight and focused tone. The locking mechanism reduces resonance slightly but provides extreme tuning stability. Harmonics are very easy to produce.',
    brightness: 7, warmth: 4, sustain: 7,
    examples: ['Ibanez Edge Trem', 'Jackson guitars', 'EVH Wolfgang', 'Charvel models'],
  },

  // Electronics
  {
    id: 'pot-250k',
    category: 'electronics',
    name: '250kΩ Potentiometers',
    description: 'Lower-value pots that bleed more treble to ground, resulting in a warmer tone. The standard choice for single-coil pickups.',
    toneImpact: 'Warmer, darker tone compared to 500kΩ. Tames the brightness of single-coils. Rolling off volume results in significant treble loss without a bleed cap.',
    brightness: 4, warmth: 7, sustain: 5,
    examples: ['All Fender guitars (stock)', 'Any single-coil guitar'],
  },
  {
    id: 'pot-500k',
    category: 'electronics',
    name: '500kΩ Potentiometers',
    description: 'Higher-value pots that let more treble through to the amp. Standard for humbuckers. Keeps the signal path brighter.',
    toneImpact: 'Brighter, crisper tone that preserves high-frequency detail. Humbuckers need this to avoid sounding muddy. Can make single-coils too bright/harsh.',
    brightness: 7, warmth: 4, sustain: 5,
    examples: ['All Gibson guitars (stock)', 'Any humbucker guitar', 'PRS guitars'],
  },
  {
    id: 'tone-caps',
    category: 'electronics',
    name: 'Tone Capacitors',
    description: 'The capacitor on your tone pot determines how much treble is rolled off and at what frequency. Changing the cap value is one of the cheapest and most effective mods.',
    toneImpact: 'Higher values (0.047µF) cut more treble when tone is rolled down → darker. Lower values (0.015µF) cut less → brighter roll-off. "Orange drop" and "bumblebee" caps are popular.',
    brightness: 5, warmth: 5, sustain: 5,
    examples: ['0.022µF (Gibson standard)', '0.047µF (Fender standard)', '0.015µF (bright cut)', '0.033µF (compromise)'],
  },
];

// ── Installation Tips ────────────────────────────────────────

export const INSTALLATION_TIPS = [
  {
    title: 'Tools You Need',
    icon: '🔧',
    items: [
      'Soldering iron (25-40W pencil type) with a fine tip',
      'Rosin-core solder (60/40 or 63/37 lead-tin, or lead-free)',
      'Wire strippers and flush cutters',
      'Phillips and flathead screwdrivers',
      'Multimeter for testing continuity and resistance',
      'Desoldering braid or solder sucker',
      'Masking tape and a marker for labeling wires',
    ],
  },
  {
    title: 'Before You Start',
    icon: '📋',
    items: [
      'Take photos of the original wiring from multiple angles',
      'Label every wire with masking tape before disconnecting',
      'Check the new pickup\'s DC resistance with a multimeter — compare to specs',
      'Test-fit the pickup in the cavity before soldering anything',
      'Tin the tip of your soldering iron before each joint',
      'Work in a well-lit, ventilated area on a non-flammable surface',
    ],
  },
  {
    title: 'Soldering Tips',
    icon: '🔥',
    items: [
      'Heat the joint, not the solder — let the solder flow into the heated connection',
      'A good solder joint is shiny and smooth, not dull and blobby (cold joint)',
      'Keep the iron on the joint for 2-3 seconds max to avoid damaging components',
      'Use desoldering braid to cleanly remove old solder from pot lugs',
      'Pre-tin both the wire and the contact point separately, then join them',
      '"Mechanical connection first" — wrap or hook the wire before soldering for strength',
    ],
  },
  {
    title: 'After Installation',
    icon: '✅',
    items: [
      'Set pickup height: bridge ~2mm from strings, neck ~2.5mm (adjust to taste)',
      'Check all positions on the selector switch for correct operation',
      'Test with a clean amp first — listen for hum, crackle, or dead positions',
      'Tap each pickup with a screwdriver to confirm which one is active',
      'If you hear excessive hum, check that all ground wires are connected',
      'If a pickup is out of phase (thin, hollow sound), reverse its hot and ground wires',
    ],
  },
];
