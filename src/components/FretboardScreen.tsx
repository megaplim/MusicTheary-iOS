import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import Svg, { Line, Rect, Circle, Text as SvgText } from 'react-native-svg';
import { SCALES, getScaleNotes, NOTE_DISPLAY, CHROMATIC } from '../data/musicData';
import { TUNINGS } from '../data/tunings';
import type { Note } from '../types/music';

interface Props {
  selectedKey: Note;
  selectedScaleId: string;
  selectedTuningId: string;
  onTuningChange: (id: string) => void;
}

const NUM_FRETS = 15;
const NUM_STRINGS = 6;
const STRING_SPACING = 28;
const TOP_PADDING = 24;

const FRET_MARKERS = [3, 5, 7, 9, 15];
const DOUBLE_MARKERS = [12];

const COLORS = {
  bg: '#0f172a',
  surface: '#1e293b',
  text: '#e2e8f0',
  textSecondary: '#94a3b8',
  amber: '#f59e0b',
  blue: '#3b82f6',
  fretWire: '#475569',
  string: '#94a3b8',
  nut: '#e2e8f0',
  dimmedDot: '#334155',
  dimmedText: '#475569',
};

function getNoteAtFret(openNote: Note, fret: number): Note {
  const idx = CHROMATIC.indexOf(openNote);
  return CHROMATIC[(idx + fret) % 12];
}

export default function FretboardScreen({
  selectedKey,
  selectedScaleId,
  selectedTuningId,
  onTuningChange,
}: Props) {
  const { width: screenWidth } = useWindowDimensions();
  const tuning = TUNINGS.find(t => t.id === selectedTuningId) ?? TUNINGS[0];
  const scale = SCALES[selectedScaleId] ?? SCALES.major;
  const scaleNotes = useMemo(
    () => getScaleNotes(selectedKey, scale.intervals),
    [selectedKey, scale.intervals],
  );

  // Dynamic sizing: fit all frets to screen width (minus padding)
  const availableWidth = screenWidth - 32; // 16px padding each side
  const NUT_WIDTH = 40;
  const FRET_SPACING = (availableWidth - NUT_WIDTH - 10) / NUM_FRETS;
  const SVG_WIDTH = availableWidth;
  const SVG_HEIGHT = TOP_PADDING + STRING_SPACING * (NUM_STRINGS - 1) + 48;

  const fretX = (fret: number) => {
    if (fret === 0) return NUT_WIDTH / 2;
    return NUT_WIDTH + FRET_SPACING * (fret - 0.5);
  };

  const stringY = (stringIndex: number) => {
    // stringIndex 0 = low E (bottom), 5 = high e (top)
    return TOP_PADDING + (NUM_STRINGS - 1 - stringIndex) * STRING_SPACING;
  };

  return (
    <View style={styles.container}>
      {/* Tuning Selector */}
      <Text style={styles.sectionLabel}>Tuning</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tuningScroll}
        contentContainerStyle={styles.tuningScrollContent}
      >
        {TUNINGS.map(t => (
          <TouchableOpacity
            key={t.id}
            style={[
              styles.tuningChip,
              t.id === tuning.id && styles.tuningChipActive,
            ]}
            onPress={() => onTuningChange(t.id)}
          >
            <Text
              style={[
                styles.tuningChipText,
                t.id === tuning.id && styles.tuningChipTextActive,
              ]}
              numberOfLines={1}
            >
              {t.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Tuning Description */}
      <Text style={styles.tuningDesc}>{tuning.description}</Text>

      {/* Fretboard */}
      <View style={styles.fretboardContainer}>
        <Svg width={SVG_WIDTH} height={SVG_HEIGHT}>
          {/* Background */}
          <Rect x={0} y={0} width={SVG_WIDTH} height={SVG_HEIGHT} fill={COLORS.surface} rx={8} />

          {/* Nut */}
          <Line
            x1={NUT_WIDTH}
            y1={TOP_PADDING - 6}
            x2={NUT_WIDTH}
            y2={TOP_PADDING + (NUM_STRINGS - 1) * STRING_SPACING + 6}
            stroke={COLORS.nut}
            strokeWidth={4}
          />

          {/* Fret wires */}
          {Array.from({ length: NUM_FRETS }, (_, i) => i + 1).map(fret => (
            <Line
              key={`fret-${fret}`}
              x1={NUT_WIDTH + FRET_SPACING * fret}
              y1={TOP_PADDING - 4}
              x2={NUT_WIDTH + FRET_SPACING * fret}
              y2={TOP_PADDING + (NUM_STRINGS - 1) * STRING_SPACING + 4}
              stroke={COLORS.fretWire}
              strokeWidth={1.5}
            />
          ))}

          {/* Fret markers (single dots) */}
          {FRET_MARKERS.map(fret => (
            <Circle
              key={`marker-${fret}`}
              cx={NUT_WIDTH + FRET_SPACING * (fret - 0.5)}
              cy={TOP_PADDING + ((NUM_STRINGS - 1) * STRING_SPACING) / 2}
              r={4}
              fill={COLORS.fretWire}
            />
          ))}

          {/* Fret markers (double dots at 12) */}
          {DOUBLE_MARKERS.map(fret => (
            <React.Fragment key={`dmarker-${fret}`}>
              <Circle
                cx={NUT_WIDTH + FRET_SPACING * (fret - 0.5)}
                cy={TOP_PADDING + STRING_SPACING * 1}
                r={4}
                fill={COLORS.fretWire}
              />
              <Circle
                cx={NUT_WIDTH + FRET_SPACING * (fret - 0.5)}
                cy={TOP_PADDING + STRING_SPACING * (NUM_STRINGS - 2)}
                r={4}
                fill={COLORS.fretWire}
              />
            </React.Fragment>
          ))}

          {/* Strings */}
          {Array.from({ length: NUM_STRINGS }, (_, i) => i).map(strIdx => {
            const thickness = 1 + (NUM_STRINGS - 1 - strIdx) * 0.4;
            return (
              <Line
                key={`string-${strIdx}`}
                x1={0}
                y1={stringY(strIdx)}
                x2={SVG_WIDTH}
                y2={stringY(strIdx)}
                stroke={COLORS.string}
                strokeWidth={thickness}
                opacity={0.6}
              />
            );
          })}

          {/* Notes on fretboard */}
          {Array.from({ length: NUM_STRINGS }, (_, strIdx) => strIdx).map(strIdx => {
            const openNote = tuning.strings[strIdx];
            return Array.from({ length: NUM_FRETS + 1 }, (_, fret) => fret).map(fret => {
              const note = getNoteAtFret(openNote, fret);
              const isInScale = scaleNotes.includes(note);
              const isRoot = note === selectedKey;
              const cx = fretX(fret);
              const cy = stringY(strIdx);

              if (!isInScale) return null;

              const fillColor = isRoot ? COLORS.amber : COLORS.blue;
              const shortName = note.length > 1 ? note.replace('#', '♯') : note;

              const dotR = Math.min(11, FRET_SPACING * 0.35);

              return (
                <React.Fragment key={`note-${strIdx}-${fret}`}>
                  <Circle cx={cx} cy={cy} r={dotR} fill={fillColor} opacity={0.9} />
                  <SvgText
                    x={cx}
                    y={cy + 3.5}
                    fontSize={Math.min(9, dotR * 0.8)}
                    fontWeight="bold"
                    fill="#fff"
                    textAnchor="middle"
                  >
                    {shortName}
                  </SvgText>
                </React.Fragment>
              );
            });
          })}

          {/* Fret numbers */}
          {Array.from({ length: NUM_FRETS + 1 }, (_, fret) => fret).map(fret => (
            <SvgText
              key={`fnum-${fret}`}
              x={fretX(fret)}
              y={TOP_PADDING + (NUM_STRINGS - 1) * STRING_SPACING + 24}
              fontSize={9}
              fill={COLORS.textSecondary}
              textAnchor="middle"
            >
              {fret}
            </SvgText>
          ))}
        </Svg>
      </View>

      {/* Legend */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: COLORS.amber }]} />
          <Text style={styles.legendText}>Root ({selectedKey})</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: COLORS.blue }]} />
          <Text style={styles.legendText}>Scale note</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    padding: 16,
  },
  sectionLabel: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  tuningScroll: {
    maxHeight: 44,
    marginBottom: 8,
  },
  tuningScrollContent: {
    gap: 8,
    paddingRight: 16,
  },
  tuningChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  tuningChipActive: {
    backgroundColor: COLORS.blue,
    borderColor: COLORS.blue,
  },
  tuningChipText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  tuningChipTextActive: {
    color: '#fff',
    fontWeight: '700',
  },
  tuningDesc: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginBottom: 16,
    lineHeight: 18,
  },
  fretboardContainer: {
    marginBottom: 12,
    alignItems: 'center',
  },
  legend: {
    flexDirection: 'row',
    gap: 20,
    justifyContent: 'center',
    paddingVertical: 8,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    color: COLORS.text,
    fontSize: 13,
  },
});
