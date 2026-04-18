/* ===================================================================
   Intonation Guide — comprehensive theory, diagnostics, and
   step-by-step adjustment for every bridge type
   =================================================================== */

export interface BridgeType {
  id: string;
  name: string;
  description: string;
  adjustmentMethod: string;
  toolsNeeded: string[];
  steps: string[];
  tips: string[];
  guitars: string[];
}

export interface IntonationIssue {
  id: string;
  symptom: string;
  cause: string;
  fix: string;
  severity: 'minor' | 'moderate' | 'major';
}

export interface IntonationConcept {
  id: string;
  title: string;
  icon: string;
  content: string;
  detail?: string;
}

// ── Core Concepts ─────────────────────────────────────────────

export const INTONATION_CONCEPTS: IntonationConcept[] = [
  {
    id: 'what-is',
    title: 'What Is Intonation?',
    icon: '🎯',
    content: 'Intonation is the accuracy of pitch across the entire fretboard. A guitar with good intonation plays in tune at every fret position, not just open strings. When intonation is off, chords sound "sour" even though individual open strings are tuned perfectly.',
    detail: 'The physics: when you press a string at the 12th fret, you\'re halving its vibrating length, which should produce a note exactly one octave higher. If the string length isn\'t precisely right, that octave will be sharp or flat — and the error compounds at other fret positions.',
  },
  {
    id: 'why-matters',
    title: 'Why It Matters',
    icon: '⚠️',
    content: 'Bad intonation means your guitar will never sound truly "in tune" — even with a perfectly tuned open string, fretted notes will drift sharp or flat as you move up the neck. Barre chords in higher positions will sound particularly bad.',
    detail: 'Recording engineers can instantly hear bad intonation. In a live mix it might be masked, but in a studio with close-miked guitars, intonation issues become painfully obvious. Many "bad sounding" recordings are actually intonation problems, not gear problems.',
  },
  {
    id: 'the-12th-fret-test',
    title: 'The 12th Fret Test',
    icon: '🔬',
    content: 'The fundamental way to check intonation: play the 12th fret harmonic (lightly touch the string above the 12th fret wire), then press the string down at the 12th fret normally. Both notes should be the exact same pitch on your tuner.',
    detail: 'The harmonic gives you the "true" octave pitch because it divides the string exactly in half without any fretting pressure distortion. The fretted note is what you\'re adjusting to match. Use a high-quality chromatic tuner — clip-on tuners work, but a strobe tuner (like a Peterson StroboClip) is far more accurate.',
  },
  {
    id: 'sharp-vs-flat',
    title: 'Sharp vs. Flat — Which Way?',
    icon: '↔️',
    content: 'If the fretted note is SHARP compared to the harmonic → the string is too short → move the saddle BACK (away from the neck) to lengthen the string. If the fretted note is FLAT → the string is too long → move the saddle FORWARD (toward the neck).',
    detail: 'Memory trick: "Sharp = stretch it" (move saddle away). "Flat = forward" (move saddle toward neck). Always re-tune the open string after each saddle adjustment before testing again — changing the saddle position changes the string tension.',
  },
  {
    id: 'compensation',
    title: 'String Compensation',
    icon: '📐',
    content: 'Different strings need different amounts of compensation (saddle offset). Thicker, wound strings need MORE compensation (saddle further from nut) than thinner plain strings. This is why bridge saddles aren\'t in a straight line.',
    detail: 'The stiffness of the string core affects how it bends over the fret. A thick wound string has more resistance to bending, which effectively shortens its vibrating length slightly when fretted. The saddle compensates by adding extra length. This is also why switching string gauges requires re-intonating.',
  },
  {
    id: 'temperature',
    title: 'Temperature & Humidity',
    icon: '🌡️',
    content: 'Temperature and humidity affect wood, metal, and string tension. A guitar intonated in a warm room may be slightly off in a cold venue. Neck relief (bow) also shifts with humidity changes, compounding the problem.',
    detail: 'Let your guitar acclimate for 15-30 minutes in a new environment before intonating. If you\'re setting up for a gig, bring the guitar early. Humidity below 40% or above 60% can cause enough neck movement to throw off intonation significantly.',
  },
  {
    id: 'action-relationship',
    title: 'Action & Intonation Are Connected',
    icon: '🔗',
    content: 'String height (action) directly affects intonation. Higher action means the string has to stretch more when fretted, pulling it sharp. ALWAYS set your action and neck relief BEFORE adjusting intonation — it\'s the last step in a setup.',
    detail: 'The correct setup order is: (1) Truss rod / neck relief → (2) Nut slot height → (3) Bridge/saddle height (action) → (4) Pickup height → (5) Intonation. If you adjust action after intonation, you\'ll need to re-intonate.',
  },
  {
    id: 'nut-factor',
    title: 'The Nut\'s Role',
    icon: '🔩',
    content: 'A poorly cut nut causes intonation problems in the first few frets specifically. If open chords sound off but barre chords higher up sound fine, the nut slots may be too high, forcing the string to stretch too far when pressed at frets 1-3.',
    detail: 'Test: use a capo at the 1st fret and check intonation at the 13th fret. If it\'s accurate with the capo, your nut is the problem. Nut slots should be just deep enough that a business card barely fits between the string and the 1st fret when the string is pressed at the 3rd fret.',
  },
];

// ── Bridge Types & Adjustment Methods ─────────────────────────

export const BRIDGE_TYPES: BridgeType[] = [
  {
    id: 'tune-o-matic',
    name: 'Tune-O-Matic (Gibson Style)',
    description: 'The most common Gibson bridge. Individual saddles sit in a slotted bridge with adjustable screws on each side for height. Each saddle has a small Phillips or flathead screw for intonation adjustment.',
    adjustmentMethod: 'Turn the intonation screw on the back of the bridge to move each saddle forward or backward.',
    toolsNeeded: ['Flathead or Phillips screwdriver (small)', 'Accurate chromatic tuner', 'String winder (optional)'],
    steps: [
      'Tune the open string to pitch using your tuner',
      'Play the 12th fret harmonic and note the tuner reading',
      'Press the string at the 12th fret (normal pressure, don\'t squeeze hard) and note the tuner reading',
      'If SHARP: turn the intonation screw to move the saddle AWAY from the neck (lengthens string)',
      'If FLAT: turn the intonation screw to move the saddle TOWARD the neck (shortens string)',
      'Re-tune the open string (saddle movement changed the tension)',
      'Repeat the harmonic vs. fretted test until they match perfectly',
      'Move to the next string and repeat the entire process',
    ],
    tips: [
      'Work from the low E to the high E for consistency',
      'Only make small turns — 1/4 turn at a time maximum',
      'The screw on the back of the bridge pushes or pulls the saddle — clockwise typically moves it back',
      'If a saddle runs out of travel, you may need to flip it around in the bridge',
    ],
    guitars: ['Gibson Les Paul', 'Gibson SG', 'Epiphone models', 'PRS (some models)', 'Many import guitars'],
  },
  {
    id: 'strat-trem',
    name: 'Synchronized Tremolo (Strat Style)',
    description: 'The classic Fender tremolo bridge. Six individual saddles ride in a plate, each with a small spring and a long intonation screw that threads from the back of the bridge plate.',
    adjustmentMethod: 'Use a Phillips screwdriver or small Allen key to turn the intonation screw at the back of the bridge plate for each saddle.',
    toolsNeeded: ['Phillips screwdriver or Allen key', 'Accurate chromatic tuner', 'Spring to hold saddle position (if loose)'],
    steps: [
      'Tune the open string to pitch',
      'Play the 12th fret harmonic, then the fretted note at the 12th fret',
      'If SHARP: turn the screw clockwise (looking from the back) to push the saddle away from the neck',
      'If FLAT: turn counter-clockwise to pull the saddle toward the neck',
      'The intonation spring provides tension — the screw pushes/pulls against it',
      'Re-tune the open string, then re-check the 12th fret test',
      'Repeat until harmonic and fretted notes match on the tuner',
      'Continue for all 6 strings',
    ],
    tips: [
      'If the saddle won\'t stay put, the intonation spring may have fallen out — check inside the bridge',
      'Worn saddle grooves can affect intonation — run a fingernail over each saddle notch to check for burrs',
      'On vintage-style 6-screw bridges, the outer screws also affect the trem angle, which affects action and intonation',
      'Modern 2-point trems (Fender American) are easier to work with — the pivot screws don\'t interfere',
    ],
    guitars: ['Fender Stratocaster (all eras)', 'Squier Strat', 'G&L Legacy', 'Many Strat-style guitars'],
  },
  {
    id: 'hardtail',
    name: 'Hardtail / Fixed Bridge (Fender Style)',
    description: 'A non-tremolo version of the Strat bridge. Same individual saddles and adjustment screws, but the bridge plate is screwed directly to the body with no springs. Very stable.',
    adjustmentMethod: 'Same as Strat trem — Phillips or Allen screws at the back of each saddle.',
    toolsNeeded: ['Phillips screwdriver or Allen key', 'Accurate chromatic tuner'],
    steps: [
      'Tune the open string',
      'Compare 12th fret harmonic with fretted note',
      'Adjust the intonation screw — clockwise moves saddle back (for sharp), counter-clockwise forward (for flat)',
      'Re-tune open string, re-test',
      'Repeat until matched, then move to next string',
    ],
    tips: [
      'Hardtail bridges are the easiest to intonate — no spring tension to fight',
      'The saddle doesn\'t move when you remove the screw, so don\'t worry about losing position',
      'Great for beginners to learn intonation adjustment on',
    ],
    guitars: ['Fender Hardtail Strat', 'Telecaster (some models)', 'Many modern solid-body guitars', 'PRS (stoptail models)'],
  },
  {
    id: 'floyd-rose',
    name: 'Floyd Rose / Locking Tremolo',
    description: 'A double-locking system where strings are clamped at both the nut and the bridge. Intonation is adjusted by loosening the string clamp at the saddle, moving the saddle, and re-clamping. More involved than standard bridges.',
    adjustmentMethod: 'Loosen the saddle lock screw (Allen key), slide the saddle to the correct position, re-lock the screw, and re-tune with fine tuners.',
    toolsNeeded: ['3mm Allen key (saddle lock)', '2.5mm Allen key (fine tuners)', 'Accurate chromatic tuner', 'Ruler for measuring saddle position'],
    steps: [
      'Tune to pitch using the fine tuners (locking nut should already be locked)',
      'Check 12th fret harmonic vs. fretted note',
      'If adjustment needed: loosen ONLY the saddle lock screw (the one holding the string clamp block)',
      'Slide the saddle: forward for flat, backward for sharp — use very small increments',
      'Re-tighten the saddle lock screw firmly (but don\'t strip it)',
      'Re-tune using fine tuners — the lock screw tightening may have shifted pitch',
      'Re-check the 12th fret test',
      'If fine tuners run out of range, unlock the locking nut, tune with tuning pegs, re-lock, and use fine tuners for final adjustment',
    ],
    tips: [
      'Mark each saddle\'s original position with a fine-tip marker before adjusting',
      'Floyd Rose saddle adjustment is less intuitive — be patient and make tiny moves',
      'If you change string gauge, you\'ll definitely need to re-intonate AND adjust the spring claw tension',
      'Keep the Allen keys that came with the guitar — losing them is the #1 Floyd Rose frustration',
      'Some Floyd-style bridges (Ibanez Edge, Gotoh) have a fine-adjustment screw at the back of each saddle — check your specific model',
    ],
    guitars: ['Ibanez RG (Edge/Lo-Pro)', 'Jackson Soloist/Dinky', 'Charvel', 'EVH Wolfgang', 'Kramer', 'ESP with Floyd'],
  },
  {
    id: 'wraparound',
    name: 'Wraparound / Compensated Tailpiece',
    description: 'A simple one-piece bridge-tailpiece where strings wrap over the top. Original versions had no individual saddle adjustment. Modern compensated versions have a stepped or angled top surface.',
    adjustmentMethod: 'Overall bridge angle is adjusted by raising/lowering the two mounting posts. Compensated wraparounds have pre-set saddle offsets. Some modern versions (PRS, TonePros) have individual adjustable saddles.',
    toolsNeeded: ['Flathead screwdriver or thumbwheel adjustment', 'Allen key for adjustable models', 'Chromatic tuner'],
    steps: [
      'If you have an adjustable compensated wraparound: use the individual saddle screws like a Tune-O-Matic',
      'If you have a non-adjustable: you can slightly angle the entire bridge by raising one side\'s post and lowering the other',
      'Angling the bridge shortens strings on one side and lengthens them on the other',
      'Typically, the bass side needs to be slightly further from the neck than the treble side',
      'Test all strings at the 12th fret after any adjustment',
    ],
    tips: [
      'Non-adjustable wraparounds are limited — if intonation is way off, consider upgrading to a compensated or adjustable version',
      'The PRS adjustable stoptail is one of the best wraparound designs for intonation',
      'String gauge changes affect wraparound intonation more than other bridge types',
    ],
    guitars: ['Gibson Les Paul Junior', 'PRS SE (some models)', 'Epiphone Junior', 'Many LP-style imports'],
  },
  {
    id: 'acoustic',
    name: 'Acoustic Guitar (Bone/Compensated Saddle)',
    description: 'Acoustic guitars have a single saddle (usually bone, TUSQ, or plastic) sitting in a slot on the bridge. Intonation is set by the saddle\'s profile — its top surface is shaped to compensate each string differently.',
    adjustmentMethod: 'The saddle must be physically reshaped (sanded/filed) to change individual string compensation. This is more of a luthier task than a DIY adjustment.',
    toolsNeeded: ['Accurate chromatic tuner', 'Fine sandpaper (various grits)', 'Saddle blank (if replacing)', 'Feeler gauges', 'Patience'],
    steps: [
      'Check intonation at the 12th fret for each string',
      'Identify which strings are sharp or flat',
      'If fretted note is SHARP: material needs to be removed from the saddle BEHIND the string\'s contact point (moving the break point back)',
      'If fretted note is FLAT: material needs to be removed in FRONT of the contact point (moving break point forward)',
      'This is done by carefully reshaping the saddle crown with fine sandpaper',
      'Remove tiny amounts — you can always take more off but can\'t add material back',
      'Alternatively, replace the saddle with a pre-compensated saddle (has a stepped/angled profile)',
    ],
    tips: [
      'This is the hardest bridge type to intonate — consider having a luthier do it',
      'Pre-compensated saddles (like TUSQ or Graph Tech) are a great affordable option',
      'The B string almost always needs the most compensation on an acoustic',
      'If the nut is causing problems in the first 3 frets, no saddle adjustment will fix that',
      'A new saddle blank costs $5-15 and can make a huge difference in intonation and tone',
    ],
    guitars: ['All steel-string acoustics', 'Classical guitars (nylon)', 'Acoustic-electrics'],
  },
];

// ── Common Intonation Problems ────────────────────────────────

export const INTONATION_ISSUES: IntonationIssue[] = [
  {
    id: 'worn-frets',
    symptom: 'Intonation is inconsistent — some frets are sharp, others flat, and it changes across the neck',
    cause: 'Worn, dented, or uneven frets. Grooves in fret wire change the contact point, altering the effective string length at each fret differently.',
    fix: 'Fret leveling and crowning by a luthier ($80-150), or a full refret if severely worn ($250-400+). This is the most common cause of "unfixable" intonation.',
    severity: 'major',
  },
  {
    id: 'high-nut',
    symptom: 'Open chords and first-position notes sound sharp, but barre chords higher up sound fine',
    cause: 'Nut slots are cut too high, forcing strings to stretch too far when pressed at low frets.',
    fix: 'Have the nut slots filed deeper (or replace the nut). Use gauge-specific nut slot files for precision. Each slot should allow just a hair of clearance above the 1st fret.',
    severity: 'moderate',
  },
  {
    id: 'neck-relief',
    symptom: 'Intonation drifts across the middle of the neck (frets 5-9), even though 12th fret checks out',
    cause: 'Too much or too little neck relief (bow). The truss rod needs adjustment to get the right amount of forward bow.',
    fix: 'Adjust the truss rod. Ideal relief: with a capo at fret 1 and fretting the last fret, there should be about 0.010" (thickness of a business card) gap at frets 7-9.',
    severity: 'moderate',
  },
  {
    id: 'old-strings',
    symptom: 'Guitar won\'t intonate properly no matter what you do — tuner shows inconsistent readings',
    cause: 'Old strings develop dead spots, corrosion, and uneven mass distribution. They literally cannot vibrate correctly.',
    fix: 'Put on a fresh set of strings! Always intonate with new strings that have been stretched in (play for 20 min, retune, repeat 2-3 times).',
    severity: 'minor',
  },
  {
    id: 'wrong-gauge',
    symptom: 'Intonation was perfect, then you changed string gauges and now everything is off',
    cause: 'Different string gauges have different mass and tension characteristics, requiring different compensation.',
    fix: 'Re-intonate from scratch whenever you change string gauges. Going up in gauge typically requires saddles to move further back.',
    severity: 'minor',
  },
  {
    id: 'pressing-hard',
    symptom: 'Notes sound sharp when you fret them, especially with a strong left hand grip',
    cause: 'Pressing too hard on the strings bends them sharp. This is a technique issue, not a setup issue.',
    fix: 'Use minimum fretting pressure — just enough to get a clean note. Practice fretting with the lightest possible touch. Lower action can help too.',
    severity: 'minor',
  },
  {
    id: 'saddle-witness',
    symptom: 'String buzzes or sounds dead at the bridge, intonation is inconsistent',
    cause: 'The string doesn\'t have a clean "witness point" (break angle) on the saddle. The string may be sitting in a groove or resting unevenly.',
    fix: 'Ensure the string makes clean contact at the front edge of the saddle. On Strat-style bridges, make sure strings sit centered in the saddle grooves. Lightly press the string down right behind the saddle to create a clean break angle.',
    severity: 'moderate',
  },
  {
    id: 'cheap-tuner',
    symptom: 'Intonation seems off even after careful adjustment',
    cause: 'Inaccurate tuner. Cheap tuners can be off by several cents, and their tracking may be inconsistent.',
    fix: 'Use a strobe tuner (Peterson StroboClip HD or Peterson app) for intonation work. Standard needle/LED tuners are fine for tuning but not precise enough for accurate intonation setting.',
    severity: 'minor',
  },
];

// ── Setup Order ───────────────────────────────────────────────

export const SETUP_ORDER = [
  { step: 1, name: 'Truss Rod / Neck Relief', icon: '🔧', description: 'Adjust the neck bow so there\'s slight forward relief (0.008-0.012" at the 7th fret with string fretted at 1st and last fret).' },
  { step: 2, name: 'Nut Slot Height', icon: '🔩', description: 'File or replace nut slots so strings sit just above the 1st fret. Too high = sharp first position, too low = buzz.' },
  { step: 3, name: 'Bridge / Saddle Height', icon: '📏', description: 'Set string action to your preference. Measure at the 12th fret: ~4/64" bass side, ~3/64" treble side (adjust to taste).' },
  { step: 4, name: 'Pickup Height', icon: '🎛️', description: 'Set pickup distance from strings: too close causes magnetic pull (wolves notes/intonation). Neck ~3/32", bridge ~2/32" from strings.' },
  { step: 5, name: 'Intonation', icon: '🎯', description: 'Finally, adjust intonation using the 12th fret harmonic vs. fretted note test. This is ALWAYS the last step.' },
];

// ── String Gauge Impact Chart ─────────────────────────────────

export const GAUGE_IMPACTS = [
  { gauge: '8-38 (Extra Light)', tension: 'Very Low', compensationNeeded: 'Less', playability: 'Very easy bending, low resistance', intonationNotes: 'Saddles will be closer to neck. Easier to push sharp with heavy fretting.' },
  { gauge: '9-42 (Super Light)', tension: 'Low', compensationNeeded: 'Less', playability: 'Easy bending, standard for many players', intonationNotes: 'The most common gauge. Most factory setups are calibrated for 9s.' },
  { gauge: '10-46 (Light / Regular)', tension: 'Medium', compensationNeeded: 'Moderate', playability: 'Balanced feel, good for rhythm and lead', intonationNotes: 'Slightly more compensation needed than 9s. Great all-around choice.' },
  { gauge: '11-49 (Medium)', tension: 'Medium-High', compensationNeeded: 'More', playability: 'Stiffer feel, fuller tone, harder bends', intonationNotes: 'Noticeably more compensation needed. SRV\'s choice — requires a strong hand.' },
  { gauge: '12-54 (Heavy)', tension: 'High', compensationNeeded: 'Most', playability: 'Very stiff, huge tone, difficult bends', intonationNotes: 'Maximum compensation. Often used for drop tunings where lower tension needs to be offset.' },
  { gauge: '13-56 (Extra Heavy)', tension: 'Very High', compensationNeeded: 'Most', playability: 'Jazz/slide territory, minimal bending', intonationNotes: 'Used for jazz, slide, and baritone setups. May need nut slot widening.' },
];
