import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import { CHORD_PROGRESSIONS, CHROMATIC } from '../data/musicData';
import { TUNINGS } from '../data/tunings';
import {
  INTONATION_CONCEPTS,
  BRIDGE_TYPES,
  SETUP_ORDER,
} from '../data/intonation';
import { PICKUP_TYPES } from '../data/pickups';
import type { Note } from '../types/music';

interface Props {
  selectedKey: Note;
  selectedScaleId: string;
  selectedTuningId: string;
  onKeySelect: (key: Note) => void;
  onScaleChange: (id: string) => void;
  onTuningChange: (id: string) => void;
}

const COLORS = {
  bg: '#0f172a',
  surface: '#1e293b',
  surfaceLight: '#273548',
  text: '#e2e8f0',
  textSecondary: '#94a3b8',
  amber: '#f59e0b',
  blue: '#3b82f6',
  border: '#334155',
};

const STANDARD_TUNING: Note[] = ['E', 'A', 'D', 'G', 'B', 'E'];

const CAGED_TEXT = `The CAGED system maps the entire fretboard using five open chord shapes: C, A, G, E, and D.

Each shape can be moved up the neck as a barre chord to play any root note. The shapes interlock — they connect end-to-end across the fretboard in the order C→A→G→E→D→C…

**C Shape** — Root on the 5th string. The barre version is uncommon, but the scale pattern around it is very useful for soloing.

**A Shape** — Root on the 5th string. This is the standard barre chord form (e.g., B at fret 2). One of the most-used shapes.

**G Shape** — Root on the 6th string. Awkward as a full barre chord, but the surrounding scale pattern connects the E and D shapes.

**E Shape** — Root on the 6th string. The most common barre chord (e.g., F at fret 1). Comfortable and widely used.

**D Shape** — Root on the 4th string. Used mostly in upper positions. The triadic shape is great for partial chords and double stops.

Practice: Pick any note. Find all five CAGED positions for its major chord. Then play the associated major scale pattern around each shape. This maps the entire neck.`;

/* ─── Section wrapper ─────────────────────────────────────── */

function ExpandableSection({
  title,
  icon,
  children,
}: {
  title: string;
  icon: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <View style={styles.card}>
      <TouchableOpacity
        style={styles.cardHeader}
        onPress={() => setOpen(o => !o)}
        activeOpacity={0.7}
      >
        <Text style={styles.cardIcon}>{icon}</Text>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.chevron}>{open ? '▲' : '▼'}</Text>
      </TouchableOpacity>
      {open && <View style={styles.cardBody}>{children}</View>}
    </View>
  );
}

/* ─── Feature sections ────────────────────────────────────── */

function SongwritingSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const allProgressions = Object.entries(CHORD_PROGRESSIONS).flatMap(
    ([scaleId, progs]) =>
      progs.map((p, i) => ({ ...p, id: `${scaleId}-${i}`, scaleId })),
  );

  return (
    <View>
      {allProgressions.map(prog => {
        const isExpanded = expandedId === prog.id;
        return (
          <TouchableOpacity
            key={prog.id}
            style={styles.listItem}
            onPress={() => setExpandedId(isExpanded ? null : prog.id)}
            activeOpacity={0.7}
          >
            <Text style={styles.listTitle}>{prog.name}</Text>
            <Text style={styles.listNumerals}>
              {prog.numerals.join(' – ')}
            </Text>
            {isExpanded && (
              <View style={styles.detailBox}>
                <Text style={styles.detailText}>{prog.description}</Text>
                {prog.rhythm && (
                  <Text style={styles.detailMeta}>
                    Rhythm: {prog.rhythm}
                  </Text>
                )}
                <Text style={styles.detailMeta}>
                  Scale: {prog.scaleId}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

function TuningSection() {
  const grouped = TUNINGS.reduce<Record<string, typeof TUNINGS>>((acc, t) => {
    const cat = t.style || 'Other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(t);
    return acc;
  }, {});

  return (
    <View>
      {Object.entries(grouped).map(([category, tunings]) => (
        <View key={category} style={{ marginBottom: 12 }}>
          <Text style={styles.groupHeader}>{category}</Text>
          {tunings.map(t => (
            <View key={t.id} style={styles.listItem}>
              <Text style={styles.listTitle}>{t.name}</Text>
              <Text style={styles.listMeta}>
                {t.strings.join(' – ')}
              </Text>
              <Text style={styles.detailText}>{t.description}</Text>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

function IntonationSection() {
  return (
    <View>
      <Text style={styles.subHeader}>Core Concepts</Text>
      {INTONATION_CONCEPTS.map((concept, idx) => (
        <View key={concept.id} style={styles.listItem}>
          <Text style={styles.listTitle}>
            {idx + 1}. {concept.title}
          </Text>
          <Text style={styles.detailText}>{concept.content}</Text>
        </View>
      ))}

      <Text style={styles.subHeader}>Bridge Types</Text>
      {BRIDGE_TYPES.map(bridge => (
        <View key={bridge.id} style={styles.listItem}>
          <Text style={styles.listTitle}>{bridge.name}</Text>
          <Text style={styles.detailText}>{bridge.description}</Text>
          <Text style={styles.detailMeta}>
            Tools: {bridge.toolsNeeded.join(', ')}
          </Text>
        </View>
      ))}

      <Text style={styles.subHeader}>Setup Order</Text>
      {SETUP_ORDER.map((step, idx) => (
        <View key={idx} style={styles.listItem}>
          <Text style={styles.listTitle}>
            {step.icon} {step.step}. {step.name}
          </Text>
          <Text style={styles.detailText}>{step.description}</Text>
        </View>
      ))}
    </View>
  );
}

function PickupSection() {
  return (
    <View>
      {PICKUP_TYPES.map(pickup => (
        <View key={pickup.id} style={styles.listItem}>
          <Text style={styles.listTitle}>{pickup.name}</Text>
          <Text style={styles.listMeta}>
            {pickup.category} · Output: {pickup.output}
          </Text>
          <Text style={styles.detailText}>{pickup.description}</Text>
          <Text style={styles.detailText}>{pickup.tone}</Text>
          {pickup.bestFor.length > 0 && (
            <Text style={styles.detailMeta}>
              Best for: {pickup.bestFor.join(', ')}
            </Text>
          )}
        </View>
      ))}
    </View>
  );
}

function CagedSection() {
  return (
    <View>
      {CAGED_TEXT.split('\n\n').map((para, i) => (
        <Text key={i} style={[styles.detailText, { marginBottom: 10 }]}>
          {para.replace(/\*\*/g, '')}
        </Text>
      ))}
    </View>
  );
}

function TabAnalyzerSection() {
  const [input, setInput] = useState('');
  const [results, setResults] = useState<string[][] | null>(null);

  const analyze = () => {
    const lines = input
      .split('\n')
      .map(l => l.trim())
      .filter(l => /^[eEBbGgDdAa]?\|?[\d\-|h p/\\~xX ]+$/.test(l));

    // Take up to 6 lines that look like tab lines
    const tabLines = lines
      .map(l => l.replace(/^[eEBbGgDdAa]\|?/, '').replace(/\|/g, ''))
      .slice(0, 6);

    if (tabLines.length === 0) {
      setResults(null);
      return;
    }

    // Parse fret numbers from each line; strings in tab top-to-bottom = high e to low E
    const tuning = [...STANDARD_TUNING].reverse(); // tab order: high e, B, G, D, A, E

    const parsed: string[][] = tabLines.map((line, strIdx) => {
      const openNote = tuning[strIdx] ?? 'E';
      const frets = line.match(/\d+/g) ?? [];
      return frets.map(f => {
        const fretNum = parseInt(f, 10);
        const chromIdx = CHROMATIC.indexOf(openNote as Note);
        return CHROMATIC[(chromIdx + fretNum) % 12];
      });
    });

    setResults(parsed);
  };

  return (
    <View>
      <Text style={styles.detailText}>
        Paste guitar tab below (up to 6 lines). Numbers are read as fret
        positions from standard tuning.
      </Text>
      <TextInput
        style={styles.textInput}
        multiline
        numberOfLines={8}
        placeholder={`e|--0--3--5--|\nB|--1--1--1--|\nG|--0--0--0--|`}
        placeholderTextColor={COLORS.textSecondary}
        value={input}
        onChangeText={setInput}
        autoCapitalize="none"
        autoCorrect={false}
      />
      <TouchableOpacity style={styles.analyzeBtn} onPress={analyze}>
        <Text style={styles.analyzeBtnText}>Analyze</Text>
      </TouchableOpacity>
      {results && (
        <View style={{ marginTop: 12 }}>
          <Text style={styles.subHeader}>Detected Notes</Text>
          {results.map((notes, i) => (
            <Text key={i} style={styles.detailMeta}>
              String {i + 1}: {notes.join(', ') || '—'}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
}

/* ─── Main screen ─────────────────────────────────────────── */

export default function MoreScreen({
  selectedKey,
  selectedScaleId,
  selectedTuningId,
  onKeySelect,
  onScaleChange,
  onTuningChange,
}: Props) {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.heading}>More Tools</Text>

      <ExpandableSection title="Songwriting Tips" icon="🎵">
        <SongwritingSection />
      </ExpandableSection>

      <ExpandableSection title="Tuning Reference" icon="🎸">
        <TuningSection />
      </ExpandableSection>

      <ExpandableSection title="Intonation Guide" icon="🎯">
        <IntonationSection />
      </ExpandableSection>

      <ExpandableSection title="Pickup Guide" icon="🔊">
        <PickupSection />
      </ExpandableSection>

      <ExpandableSection title="CAGED System" icon="📐">
        <CagedSection />
      </ExpandableSection>

      <ExpandableSection title="Tab Analyzer" icon="📝">
        <TabAnalyzerSection />
      </ExpandableSection>
    </ScrollView>
  );
}

/* ─── Styles ──────────────────────────────────────────────── */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  heading: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 16,
  },

  /* Card / Section */
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  cardIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  cardTitle: {
    flex: 1,
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
  },
  chevron: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  cardBody: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },

  /* Lists */
  listItem: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  listTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 2,
  },
  listNumerals: {
    color: COLORS.amber,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  listMeta: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginBottom: 4,
  },
  detailBox: {
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 8,
  },
  detailText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
  detailMeta: {
    color: COLORS.blue,
    fontSize: 12,
    marginTop: 4,
  },
  groupHeader: {
    color: COLORS.amber,
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  subHeader: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
    marginTop: 12,
    marginBottom: 8,
  },

  /* Tab Analyzer */
  textInput: {
    backgroundColor: COLORS.surfaceLight,
    color: COLORS.text,
    fontFamily: 'monospace',
    fontSize: 13,
    borderRadius: 8,
    padding: 12,
    marginTop: 10,
    minHeight: 120,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  analyzeBtn: {
    backgroundColor: COLORS.blue,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  analyzeBtnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
});
