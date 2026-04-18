import React from 'react';
import { View, ScrollView, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Text } from 'react-native';
import Svg, { Circle, Path, Text as SvgText, G } from 'react-native-svg';
import { CIRCLE_KEYS, getCircleDistance, SCALES, getScaleNotes, CHROMATIC } from '../data/musicData';
import { Note } from '../types/music';

interface CircleOfFifthsScreenProps {
  selectedKey: Note;
  selectedScaleId: string;
  onKeySelect: (key: Note) => void;
}

const CX = 160;
const CY = 160;
const OUTER_R = 150;
const MAJOR_R = 120;
const MINOR_R = 90;
const INNER_R = 65;

function polarToXY(angleDeg: number, radius: number): { x: number; y: number } {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: CX + radius * Math.cos(angleRad),
    y: CY + radius * Math.sin(angleRad),
  };
}

function arcPath(innerR: number, outerR: number, startDeg: number, endDeg: number): string {
  const start1 = polarToXY(startDeg, outerR);
  const end1 = polarToXY(endDeg, outerR);
  const start2 = polarToXY(endDeg, innerR);
  const end2 = polarToXY(startDeg, innerR);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;

  return [
    `M ${start1.x} ${start1.y}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${end1.x} ${end1.y}`,
    `L ${start2.x} ${start2.y}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${end2.x} ${end2.y}`,
    'Z',
  ].join(' ');
}

const CircleOfFifthsScreen: React.FC<CircleOfFifthsScreenProps> = ({
  selectedKey,
  selectedScaleId,
  onKeySelect,
}) => {
  const scale = SCALES[selectedScaleId] ?? SCALES.major;
  const scaleNotes = getScaleNotes(selectedKey, scale.intervals);

  const getSegmentColor = (key: Note): string => {
    if (key === selectedKey) return '#f59e0b';
    const dist = getCircleDistance(selectedKey, key);
    if (dist === 1) return '#1d4ed8';
    if (dist === 6) return '#5b21b6';
    return '#1e293b';
  };

  const isNoteInScale = (note: Note): boolean => {
    return scaleNotes.includes(note);
  };

  const currentCircleKey = CIRCLE_KEYS.find((ck) => ck.key === selectedKey);
  const sharpsFlats = currentCircleKey ? currentCircleKey.sharpsFlats : 0;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.title}>Circle of Fifths</Text>

      <View style={styles.svgContainer}>
        <Svg width={320} height={320} viewBox="0 0 320 320">
          {CIRCLE_KEYS.map((ck, i) => {
            const segmentAngle = 30;
            const startAngle = i * segmentAngle - segmentAngle / 2;
            const endAngle = startAngle + segmentAngle;
            const midAngle = i * segmentAngle;
            const color = getSegmentColor(ck.key);
            const inScale = isNoteInScale(ck.key);

            const majorLabelPos = polarToXY(midAngle, (OUTER_R + MAJOR_R) / 2);
            const minorLabelPos = polarToXY(midAngle, (MINOR_R + INNER_R) / 2);

            return (
              <G key={ck.key} onPress={() => onKeySelect(ck.key)}>
                {/* Outer ring (major) */}
                <Path
                  d={arcPath(MAJOR_R, OUTER_R, startAngle, endAngle)}
                  fill={color}
                  stroke="#0f172a"
                  strokeWidth={1.5}
                  opacity={inScale ? 1 : 0.5}
                />
                {/* Inner ring (minor) */}
                <Path
                  d={arcPath(INNER_R, MINOR_R, startAngle, endAngle)}
                  fill={color}
                  stroke="#0f172a"
                  strokeWidth={1.5}
                  opacity={inScale ? 0.8 : 0.35}
                />
                {/* Major key label */}
                <SvgText
                  x={majorLabelPos.x}
                  y={majorLabelPos.y}
                  fill={inScale ? '#ffffff' : '#94a3b8'}
                  fontSize={12}
                  fontWeight="bold"
                  textAnchor="middle"
                  alignmentBaseline="central"
                >
                  {ck.majorLabel}
                </SvgText>
                {/* Minor key label */}
                <SvgText
                  x={minorLabelPos.x}
                  y={minorLabelPos.y}
                  fill={inScale ? '#e2e8f0' : '#64748b'}
                  fontSize={9}
                  textAnchor="middle"
                  alignmentBaseline="central"
                >
                  {ck.minorLabel}
                </SvgText>
              </G>
            );
          })}
          {/* Center circle */}
          <Circle cx={CX} cy={CY} r={INNER_R} fill="#0f172a" />
          <SvgText
            x={CX}
            y={CY - 8}
            fill="#f59e0b"
            fontSize={22}
            fontWeight="bold"
            textAnchor="middle"
            alignmentBaseline="central"
          >
            {selectedKey}
          </SvgText>
          <SvgText
            x={CX}
            y={CY + 14}
            fill="#94a3b8"
            fontSize={10}
            textAnchor="middle"
            alignmentBaseline="central"
          >
            {scale.name}
          </SvgText>
        </Svg>
      </View>

      {/* Legend / Info Section */}
      <View style={styles.infoSection}>
        <Text style={styles.infoTitle}>{selectedKey} {scale.name}</Text>
        <Text style={styles.infoSubtitle}>
          {sharpsFlats === 0
            ? 'No sharps or flats'
            : sharpsFlats > 0
            ? `${sharpsFlats} sharp${sharpsFlats > 1 ? 's' : ''}`
            : `${Math.abs(sharpsFlats)} flat${Math.abs(sharpsFlats) > 1 ? 's' : ''}`}
        </Text>

        <View style={styles.scaleNotesRow}>
          {scaleNotes.map((note, idx) => (
            <View key={idx} style={styles.scaleNoteBadge}>
              <Text style={styles.scaleNoteText}>{note}</Text>
            </View>
          ))}
        </View>

        <View style={styles.legendRow}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#f59e0b' }]} />
            <Text style={styles.legendText}>Selected</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#1d4ed8' }]} />
            <Text style={styles.legendText}>Neighbor</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#5b21b6' }]} />
            <Text style={styles.legendText}>Tritone</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  contentContainer: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#e2e8f0',
    marginBottom: 16,
  },
  svgContainer: {
    width: 320,
    height: 320,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoSection: {
    width: '100%',
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
    alignItems: 'center',
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#f59e0b',
    marginBottom: 4,
  },
  infoSubtitle: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 12,
  },
  scaleNotesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 16,
  },
  scaleNoteBadge: {
    backgroundColor: '#0f172a',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  scaleNoteText: {
    color: '#e2e8f0',
    fontSize: 14,
    fontWeight: '600',
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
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
    color: '#94a3b8',
    fontSize: 12,
  },
});

export default CircleOfFifthsScreen;
