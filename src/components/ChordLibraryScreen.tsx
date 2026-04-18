import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Svg, { Line, Circle as SvgCircle, Rect, Text as SvgText, G } from 'react-native-svg';
import type { Note } from '../types/music';
import { CHORD_DATABASE, type ChordEntry, type ChordFingering } from '../data/chords';
import { SCALES, getScaleNotes, NOTE_DISPLAY, CHROMATIC } from '../data/musicData';

// ── Constants ────────────────────────────────────────────────────────────────

const DIAGRAM_WIDTH = 140;
const DIAGRAM_HEIGHT = 160;
const TOP_MARGIN = 25;
const LEFT_MARGIN = 25;
const STRING_SPACING = (DIAGRAM_WIDTH - 2 * LEFT_MARGIN) / 5;
const FRET_SPACING = (DIAGRAM_HEIGHT - TOP_MARGIN - 15) / 5;

const CATEGORY_LABELS: Record<string, string> = {
  major: 'Major',
  minor: 'Minor',
  '7th': '7th',
  maj7: 'Maj7',
  min7: 'Min7',
  sus: 'Sus',
  add: 'Add',
  dim: 'Dim',
  aug: 'Aug',
  power: 'Power',
};

const CATEGORY_ORDER = ['major', 'minor', '7th', 'maj7', 'min7', 'sus', 'add', 'dim', 'aug', 'power'];

// Map root string to Note for scale matching
const ROOT_TO_NOTE: Record<string, Note> = {
  C: 'C', 'C#': 'C#', Db: 'C#', D: 'D', 'D#': 'D#', Eb: 'D#',
  E: 'E', F: 'F', 'F#': 'F#', Gb: 'F#', G: 'G', 'G#': 'G#',
  Ab: 'G#', A: 'A', 'A#': 'A#', Bb: 'A#', B: 'B',
};

// ── Props ────────────────────────────────────────────────────────────────────

interface Props {
  selectedKey: Note;
  selectedScaleId: string;
}

// ── Chord Diagram Component ─────────────────────────────────────────────────

function ChordDiagramSvg({ fingering, chordName }: { fingering: ChordFingering; chordName: string }) {
  const { frets, baseFret, barre } = fingering;
  const nutY = TOP_MARGIN;

  return (
    <Svg width={DIAGRAM_WIDTH} height={DIAGRAM_HEIGHT}>
      {/* Nut or top line */}
      <Line
        x1={LEFT_MARGIN}
        y1={nutY}
        x2={LEFT_MARGIN + STRING_SPACING * 5}
        y2={nutY}
        stroke={baseFret <= 1 ? colors.text : colors.border}
        strokeWidth={baseFret <= 1 ? 3 : 1}
      />

      {/* Fret lines */}
      {Array.from({ length: 5 }).map((_, i) => {
        const y = nutY + FRET_SPACING * (i + 1);
        return (
          <Line
            key={`fret-${i}`}
            x1={LEFT_MARGIN}
            y1={y}
            x2={LEFT_MARGIN + STRING_SPACING * 5}
            y2={y}
            stroke={colors.border}
            strokeWidth={1}
          />
        );
      })}

      {/* String lines */}
      {Array.from({ length: 6 }).map((_, i) => {
        const x = LEFT_MARGIN + STRING_SPACING * i;
        return (
          <Line
            key={`str-${i}`}
            x1={x}
            y1={nutY}
            x2={x}
            y2={nutY + FRET_SPACING * 5}
            stroke={colors.border}
            strokeWidth={1}
          />
        );
      })}

      {/* Base fret label */}
      {baseFret > 1 && (
        <SvgText
          x={LEFT_MARGIN - 14}
          y={nutY + FRET_SPACING * 0.7}
          fontSize={10}
          fill={colors.textSecondary}
          textAnchor="middle"
          fontWeight="bold"
        >
          {baseFret}
        </SvgText>
      )}

      {/* Open / muted string markers */}
      {frets.map((f, i) => {
        const x = LEFT_MARGIN + STRING_SPACING * i;
        if (f === 0) {
          return (
            <SvgCircle
              key={`open-${i}`}
              cx={x}
              cy={nutY - 9}
              r={4}
              stroke={colors.textSecondary}
              strokeWidth={1.5}
              fill="none"
            />
          );
        }
        if (f === -1) {
          return (
            <G key={`mute-${i}`}>
              <Line
                x1={x - 3.5}
                y1={nutY - 13}
                x2={x + 3.5}
                y2={nutY - 5}
                stroke={colors.textSecondary}
                strokeWidth={1.5}
              />
              <Line
                x1={x + 3.5}
                y1={nutY - 13}
                x2={x - 3.5}
                y2={nutY - 5}
                stroke={colors.textSecondary}
                strokeWidth={1.5}
              />
            </G>
          );
        }
        return null;
      })}

      {/* Barre */}
      {barre && (
        <Line
          x1={LEFT_MARGIN + STRING_SPACING * barre.fromString}
          y1={nutY + FRET_SPACING * (barre.fret - baseFret + 1) - FRET_SPACING / 2}
          x2={LEFT_MARGIN + STRING_SPACING * barre.toString}
          y2={nutY + FRET_SPACING * (barre.fret - baseFret + 1) - FRET_SPACING / 2}
          stroke={colors.text}
          strokeWidth={6}
          strokeLinecap="round"
        />
      )}

      {/* Finger dots */}
      {frets.map((f, i) => {
        if (f <= 0) return null;
        const fretPos = f - (baseFret - 1);
        if (fretPos < 1 || fretPos > 5) return null;
        const x = LEFT_MARGIN + STRING_SPACING * i;
        const y = nutY + FRET_SPACING * fretPos - FRET_SPACING / 2;
        return (
          <SvgCircle
            key={`dot-${i}`}
            cx={x}
            cy={y}
            r={6}
            fill={colors.amber}
          />
        );
      })}
    </Svg>
  );
}

// ── Main Screen ──────────────────────────────────────────────────────────────

function noteInScale(root: string, scaleNotes: Note[]): boolean {
  const n = ROOT_TO_NOTE[root];
  return n ? scaleNotes.includes(n) : false;
}

export default function ChordLibraryScreen({ selectedKey, selectedScaleId }: Props) {
  const [selectedRoot, setSelectedRoot] = useState<Note | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const scale = SCALES[selectedScaleId];
  const scaleNotes = useMemo(
    () => (scale ? getScaleNotes(selectedKey, scale.intervals) : []),
    [selectedKey, scale],
  );

  // Unique categories from data
  const categories = useMemo(() => {
    const cats = new Set<string>();
    CHORD_DATABASE.forEach(c => cats.add(c.category));
    return CATEGORY_ORDER.filter(c => cats.has(c));
  }, []);

  // Filtered chord list
  const filtered = useMemo(() => {
    return CHORD_DATABASE.filter(c => {
      if (selectedRoot !== 'all') {
        const rootNote = ROOT_TO_NOTE[c.root];
        if (rootNote !== selectedRoot) return false;
      }
      if (selectedCategory !== 'all' && c.category !== selectedCategory) return false;
      return true;
    });
  }, [selectedRoot, selectedCategory]);

  // Scale degree context
  const degreeInfo = useMemo(() => {
    if (!scale?.chordQualities) return null;
    return scaleNotes.map((note, i) => ({
      note,
      quality: scale.chordQualities![i],
      roman: scale.romanNumerals?.[i] ?? '',
    }));
  }, [scale, scaleNotes]);

  const screenWidth = Dimensions.get('window').width;
  const cardWidth = (screenWidth - 48) / 2; // 2 columns with gaps

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Key filter */}
      <Text style={styles.sectionLabel}>Key</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillScroll}>
        <TouchableOpacity
          onPress={() => setSelectedRoot('all')}
          style={[styles.pill, selectedRoot === 'all' && styles.pillActive]}
        >
          <Text style={[styles.pillText, selectedRoot === 'all' && styles.pillTextActive]}>All</Text>
        </TouchableOpacity>
        {CHROMATIC.map(note => (
          <TouchableOpacity
            key={note}
            onPress={() => setSelectedRoot(note)}
            style={[styles.pill, selectedRoot === note && styles.pillActive]}
          >
            <Text style={[styles.pillText, selectedRoot === note && styles.pillTextActive]}>
              {NOTE_DISPLAY[note].split('/')[0]}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Quality / category filter */}
      <Text style={styles.sectionLabel}>Quality</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillScroll}>
        <TouchableOpacity
          onPress={() => setSelectedCategory('all')}
          style={[styles.pill, selectedCategory === 'all' && styles.pillActive]}
        >
          <Text style={[styles.pillText, selectedCategory === 'all' && styles.pillTextActive]}>All</Text>
        </TouchableOpacity>
        {categories.map(cat => (
          <TouchableOpacity
            key={cat}
            onPress={() => setSelectedCategory(cat)}
            style={[styles.pill, selectedCategory === cat && styles.pillActive]}
          >
            <Text style={[styles.pillText, selectedCategory === cat && styles.pillTextActive]}>
              {CATEGORY_LABELS[cat] ?? cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Scale degree context */}
      {degreeInfo && (
        <View style={styles.scaleContext}>
          <Text style={styles.scaleContextTitle}>
            Diatonic chords in {NOTE_DISPLAY[selectedKey].split('/')[0]} {scale?.name}:
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.degreeRow}>
              {degreeInfo.map((d, i) => (
                <View key={i} style={styles.degreeBadge}>
                  <Text style={styles.degreeRoman}>{d.roman}</Text>
                  <Text style={styles.degreeNote}>{NOTE_DISPLAY[d.note].split('/')[0]}</Text>
                  <Text style={styles.degreeQuality}>{d.quality}</Text>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>
      )}

      {/* Results count */}
      <Text style={styles.resultCount}>{filtered.length} chord{filtered.length !== 1 ? 's' : ''}</Text>

      {/* Chord grid — 2 columns */}
      <View style={styles.grid}>
        {filtered.map(chord => {
          const variant = chord.variants[0];
          const inKey = noteInScale(chord.root, scaleNotes);
          return (
            <View
              key={chord.symbol}
              style={[
                styles.card,
                { width: cardWidth },
                inKey && styles.cardInKey,
              ]}
            >
              <ChordDiagramSvg fingering={variant.fingering} chordName={chord.symbol} />
              <Text style={[styles.chordName, inKey && styles.chordNameInKey]}>
                {chord.symbol}
              </Text>
              <Text style={styles.chordPosition}>{variant.name}</Text>
            </View>
          );
        })}
      </View>

      {filtered.length === 0 && (
        <Text style={styles.emptyText}>No chords match the current filters.</Text>
      )}
    </ScrollView>
  );
}

// ── Theme colors ─────────────────────────────────────────────────────────────

const colors = {
  bg: '#0f172a',
  surface: '#1e293b',
  surfaceLight: '#334155',
  border: '#475569',
  text: '#e2e8f0',
  textSecondary: '#94a3b8',
  amber: '#f59e0b',
};

// ── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  sectionLabel: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 12,
    marginBottom: 6,
  },
  pillScroll: {
    marginBottom: 8,
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 6,
  },
  pillActive: {
    backgroundColor: colors.amber,
    borderColor: colors.amber,
  },
  pillText: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  pillTextActive: {
    color: '#0f172a',
  },
  scaleContext: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
    marginTop: 8,
    marginBottom: 8,
  },
  scaleContextTitle: {
    color: colors.textSecondary,
    fontSize: 11,
    marginBottom: 8,
  },
  degreeRow: {
    flexDirection: 'row',
    gap: 6,
  },
  degreeBadge: {
    alignItems: 'center',
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.3)',
  },
  degreeRoman: {
    color: colors.amber,
    fontSize: 12,
    fontWeight: '700',
  },
  degreeNote: {
    color: colors.text,
    fontSize: 11,
    fontWeight: '600',
  },
  degreeQuality: {
    color: colors.textSecondary,
    fontSize: 9,
  },
  resultCount: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 8,
    marginBottom: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 8,
    alignItems: 'center',
  },
  cardInKey: {
    borderColor: 'rgba(245, 158, 11, 0.35)',
  },
  chordName: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
    marginTop: 2,
  },
  chordNameInKey: {
    color: colors.amber,
  },
  chordPosition: {
    color: colors.textSecondary,
    fontSize: 11,
    marginTop: 1,
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 40,
  },
});
