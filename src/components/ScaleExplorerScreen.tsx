import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {
  SCALES,
  SCALE_CATEGORIES,
  getScaleNotes,
  NOTE_DISPLAY,
  CHROMATIC,
} from '../data/musicData';
import type { Note } from '../types/music';

interface Props {
  selectedKey: Note;
  selectedScaleId: string;
  onKeySelect: (key: Note) => void;
  onScaleChange: (id: string) => void;
}

const CATEGORY_ORDER = ['major', 'minor', 'pentatonic', 'blues', 'modal', 'exotic', 'symmetrical'];

const colors = {
  bg: '#0f172a',
  surface: '#1e293b',
  surfaceLight: '#334155',
  border: '#475569',
  text: '#e2e8f0',
  textSecondary: '#94a3b8',
  amber: '#f59e0b',
  blue: '#3b82f6',
};

export default function ScaleExplorerScreen({
  selectedKey,
  selectedScaleId,
  onKeySelect,
  onScaleChange,
}: Props) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    SCALES[selectedScaleId]?.category ?? 'major'
  );

  const scale = SCALES[selectedScaleId];
  const scaleNotes = useMemo(
    () => (scale ? getScaleNotes(selectedKey, scale.intervals) : []),
    [selectedKey, scale]
  );

  const scalesInCategory = useMemo(
    () =>
      Object.values(SCALES).filter((s) => s.category === activeCategoryId),
    [activeCategoryId]
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Key Selector */}
      <Text style={styles.sectionTitle}>Key</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.pillRow}
      >
        {CHROMATIC.map((note) => {
          const active = note === selectedKey;
          return (
            <TouchableOpacity
              key={note}
              style={[styles.pill, active && styles.pillActive]}
              onPress={() => onKeySelect(note)}
            >
              <Text style={[styles.pillText, active && styles.pillTextActive]}>
                {NOTE_DISPLAY[note]}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Category Selector */}
      <Text style={styles.sectionTitle}>Category</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.pillRow}
      >
        {CATEGORY_ORDER.map((catId) => {
          const active = catId === activeCategoryId;
          return (
            <TouchableOpacity
              key={catId}
              style={[styles.pill, active && styles.pillActiveBlue]}
              onPress={() => setActiveCategoryId(catId)}
            >
              <Text
                style={[styles.pillText, active && styles.pillTextActive]}
              >
                {SCALE_CATEGORIES[catId]}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Scales in category */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.pillRow}
      >
        {scalesInCategory.map((s) => {
          const active = s.id === selectedScaleId;
          return (
            <TouchableOpacity
              key={s.id}
              style={[styles.pill, active && styles.pillActive]}
              onPress={() => onScaleChange(s.id)}
            >
              <Text style={[styles.pillText, active && styles.pillTextActive]}>
                {s.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {scale && (
        <>
          {/* Scale Info */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              {NOTE_DISPLAY[selectedKey]} {scale.name}
            </Text>
            <Text style={styles.description}>{scale.description}</Text>
            <Text style={styles.mood}>Mood: {scale.mood}</Text>
          </View>

          {/* Intervals & Degree Names */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Notes &amp; Intervals</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.intervalsRow}>
                {scaleNotes.map((note, i) => (
                  <View key={i} style={styles.intervalCell}>
                    <Text style={styles.intervalNote}>
                      {NOTE_DISPLAY[note]}
                    </Text>
                    {scale.degreeNames && scale.degreeNames[i] && (
                      <Text style={styles.intervalDegree}>
                        {scale.degreeNames[i]}
                      </Text>
                    )}
                  </View>
                ))}
              </View>
            </ScrollView>
          </View>

          {/* Chord Qualities & Roman Numerals */}
          {scale.chordQualities && scale.romanNumerals && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Diatonic Chords</Text>
              <View style={styles.chordGrid}>
                {scaleNotes.map((note, i) => (
                  <View key={i} style={styles.chordCell}>
                    <Text style={styles.romanNumeral}>
                      {scale.romanNumerals![i]}
                    </Text>
                    <Text style={styles.chordNote}>
                      {NOTE_DISPLAY[note]}
                    </Text>
                    <Text style={styles.chordQuality}>
                      {scale.chordQualities![i]}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Related Scales */}
          {scale.relatedScales && scale.relatedScales.length > 0 && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Related Scales</Text>
              <View style={styles.chipRow}>
                {scale.relatedScales.map((relId) => {
                  const rel = SCALES[relId];
                  if (!rel) return null;
                  return (
                    <TouchableOpacity
                      key={relId}
                      style={styles.chip}
                      onPress={() => {
                        setActiveCategoryId(rel.category);
                        onScaleChange(relId);
                      }}
                    >
                      <Text style={styles.chipText}>{rel.name}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}

          {/* Famous Songs */}
          {scale.famousSongs && scale.famousSongs.length > 0 && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Famous Songs</Text>
              {scale.famousSongs.map((song, i) => (
                <Text key={i} style={styles.songItem}>
                  • {song}
                </Text>
              ))}
            </View>
          )}

          {/* Tips */}
          {scale.tips ? (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Tips</Text>
              <Text style={styles.tipsText}>{scale.tips}</Text>
            </View>
          ) : null}
        </>
      )}

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    padding: 16,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 16,
    marginBottom: 8,
  },
  pillRow: {
    flexGrow: 0,
    marginBottom: 8,
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
  },
  pillActive: {
    backgroundColor: colors.amber,
    borderColor: colors.amber,
  },
  pillActiveBlue: {
    backgroundColor: colors.blue,
    borderColor: colors.blue,
  },
  pillText: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  pillTextActive: {
    color: '#0f172a',
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardTitle: {
    color: colors.amber,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  description: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 4,
  },
  mood: {
    color: colors.blue,
    fontSize: 13,
    fontStyle: 'italic',
  },
  intervalsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  intervalCell: {
    alignItems: 'center',
    backgroundColor: colors.surfaceLight,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    minWidth: 60,
  },
  intervalNote: {
    color: colors.amber,
    fontSize: 15,
    fontWeight: '700',
  },
  intervalDegree: {
    color: colors.textSecondary,
    fontSize: 11,
    marginTop: 4,
  },
  chordGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  chordCell: {
    alignItems: 'center',
    backgroundColor: colors.surfaceLight,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 10,
    minWidth: 70,
  },
  romanNumeral: {
    color: colors.blue,
    fontSize: 14,
    fontWeight: '700',
  },
  chordNote: {
    color: colors.text,
    fontSize: 13,
    marginTop: 2,
  },
  chordQuality: {
    color: colors.textSecondary,
    fontSize: 11,
    marginTop: 2,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: colors.surfaceLight,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipText: {
    color: colors.blue,
    fontSize: 13,
    fontWeight: '600',
  },
  songItem: {
    color: colors.text,
    fontSize: 13,
    lineHeight: 22,
  },
  tipsText: {
    color: colors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
});
