import { Host, Picker } from '@expo/ui';
import { matchFont } from '@shopify/react-native-skia';
import { useEffect, useMemo, useState } from 'react';
import { ScrollView, Text, useColorScheme, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import { Bar, CartesianChart } from 'victory-native';

import { COMPARE_ALL, specificationLabelsByCategory, type PartCategory } from '@/data/categories';
import { colors } from '@/theme/colors';
import type { Part } from '@/types/part';
import { isNumericSpecValue, parseSpecNumber, specValue } from '@/utils/spec-value';

const BAR_RISE_MS = 1000;
const BAR_SIDE_PAD = 20;
const BAR_INNER_PADDING = 0.3;
const BAR_LABEL_FONT_SIZE = 11;

export function ResultStep({
  category,
  parts,
  specKey,
  onSpecChange,
}: {
  category: PartCategory;
  parts: Part[];
  specKey: string;
  onSpecChange: (value: string) => void;
}) {
  const colorScheme = useColorScheme();
  const labels = specificationLabelsByCategory[category];
  const axisColor = colorScheme === 'dark' ? '#FFFFFF' : '#000000';
  const gridColor = colorScheme === 'dark' ? '#3A3A3C' : '#C6C6C8';
  const barColor = colorScheme === 'dark' ? '#0A84FF' : '#007AFF';

  return (
    <View testID="compare-result" style={{ flex: 1, gap: 16 }}>
      <Host matchContents={{ vertical: true }} style={{ width: '100%' }}>
        <Picker
          testID="compare-spec-picker"
          selectedValue={specKey}
          onValueChange={onSpecChange}
          accessibilityLabel="Specification">
          <Picker.Item label="Compare all" value={COMPARE_ALL} />
          {labels.map((label) => (
            <Picker.Item key={label} label={label} value={label} />
          ))}
        </Picker>
      </Host>
      {specKey === COMPARE_ALL ? (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 10 }}>
          <CompareTable parts={parts} labels={[...labels]} />
        </ScrollView>
      ) : isChartableSpec(parts, specKey) ? (
        <CompareChart
          key={specKey}
          parts={parts}
          specLabel={specKey}
          axisColor={axisColor}
          gridColor={gridColor}
          barColor={barColor}
        />
      ) : (
        <CompareSpecList parts={parts} specLabel={specKey} />
      )}
    </View>
  );
}

function isChartableSpec(parts: Part[], specLabel: string) {
  return parts.every((part) => isNumericSpecValue(specValue(part, specLabel)));
}

function CompareSpecList({ parts, specLabel }: { parts: Part[]; specLabel: string }) {
  return (
    <ScrollView
      testID="compare-spec-list"
      keyboardShouldPersistTaps="handled"
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingBottom: 10 }}>
      <View style={{ flexDirection: 'row' }}>
        <TableCell text="Part" header first flex />
        <TableCell text={specLabel} header flex />
      </View>
      {parts.map((part) => (
        <View key={part.id} style={{ flexDirection: 'row' }}>
          <TableCell text={part.name} first flex />
          <TableCell text={specValue(part, specLabel)} flex />
        </View>
      ))}
    </ScrollView>
  );
}

function CompareTable({ parts, labels }: { parts: Part[]; labels: string[] }) {
  return (
    <ScrollView horizontal testID="compare-table">
      <View>
        <View style={{ flexDirection: 'row' }}>
          <TableCell text="Specification" header first />
          {parts.map((part) => (
            <TableCell key={part.id} text={part.name} header />
          ))}
        </View>
        {labels.map((label) => (
          <View key={label} style={{ flexDirection: 'row' }}>
            <TableCell text={label} first />
            {parts.map((part) => (
              <TableCell key={part.id} text={specValue(part, label)} />
            ))}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

function TableCell({
  text,
  header,
  first,
  flex,
}: {
  text: string;
  header?: boolean;
  first?: boolean;
  flex?: boolean;
}) {
  useColorScheme();
  return (
    <View
      style={{
        width: flex ? undefined : first ? 140 : 160,
        flex: flex ? 1 : undefined,
        padding: 10,
        borderBottomWidth: 1,
        borderColor: colors.separator,
        backgroundColor: header ? colors.secondarySystemBackground : colors.systemBackground,
      }}>
      <Text
        selectable
        style={{
          color: colors.label,
          fontWeight: header ? '600' : '400',
        }}>
        {text}
      </Text>
    </View>
  );
}

function CompareChart({
  parts,
  specLabel,
  axisColor,
  gridColor,
  barColor,
}: {
  parts: Part[];
  specLabel: string;
  axisColor: string;
  gridColor: string;
  barColor: string;
}) {
  const reducedMotion = useReducedMotion();
  const fontFamily = process.env.EXPO_OS === 'ios' ? 'Helvetica' : 'sans-serif';
  const font = useMemo(
    () =>
      matchFont({
        fontFamily,
        fontSize: BAR_LABEL_FONT_SIZE,
      }),
    [fontFamily],
  );
  const barLabelFont = useMemo(
    () =>
      matchFont({
        fontFamily,
        fontSize: BAR_LABEL_FONT_SIZE,
        fontWeight: 'bold',
      }),
    [fontFamily],
  );
  const [chartWidth, setChartWidth] = useState(0);
  const selectionSignature = parts
    .map((part) => `${part.id}:${part.name}:${specValue(part, specLabel)}`)
    .join('|');
  const targetData = useMemo(
    () =>
      parts.map((part) => ({
        label: `${part.name}\n${specValue(part, specLabel)}`,
        value: parseSpecNumber(specValue(part, specLabel)) ?? 0,
      })),
    [selectionSignature],
  );
  const barCount = Math.max(targetData.length, 1);
  const xDomainPadding = useMemo(() => {
    if (chartWidth <= 0) {
      return BAR_SIDE_PAD;
    }
    const barWidth = ((1 - BAR_INNER_PADDING) * chartWidth) / barCount;
    return barWidth / 2 + BAR_SIDE_PAD;
  }, [barCount, chartWidth]);
  const yMax = Math.max(...targetData.map((item) => item.value), 1);
  const [riseProgress, setRiseProgress] = useState(reducedMotion ? 1 : 0);
  const chartData = useMemo(
    () =>
      targetData.map((item) => ({
        ...item,
        value: item.value * riseProgress,
      })),
    [riseProgress, targetData],
  );

  useEffect(() => {
    if (reducedMotion) {
      setRiseProgress(1);
      return;
    }

    setRiseProgress(0);
    let frame = 0;
    const start = Date.now();
    const tick = () => {
      const t = Math.min(1, (Date.now() - start) / BAR_RISE_MS);
      setRiseProgress(1 - (1 - t) ** 3);
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion, targetData]);

  return (
    <View
      testID="compare-chart"
      style={{ flex: 1, padding: 10 }}
      onLayout={(event) => setChartWidth(event.nativeEvent.layout.width)}>
      <CartesianChart
        data={chartData}
        xKey="label"
        yKeys={['value']}
        padding={{ left: 8, right: 8, top: 8, bottom: BAR_LABEL_FONT_SIZE * 2 + 16 }}
        domainPadding={{ left: xDomainPadding, right: xDomainPadding, top: 24 }}
        domain={{ y: [0, yMax] }}
        xAxis={{
          font: barLabelFont,
          labelColor: axisColor,
          lineColor: gridColor,
          formatXLabel: (label) => label,
        }}
        yAxis={[
          {
            font,
            labelColor: axisColor,
            lineColor: gridColor,
          },
        ]}
        frame={{ lineColor: gridColor }}>
        {({ points, chartBounds }) => (
          <Bar
            points={points.value}
            chartBounds={chartBounds}
            color={barColor}
            roundedCorners={{ topLeft: 6, topRight: 6 }}
            innerPadding={BAR_INNER_PADDING}
            barCount={barCount}
          />
        )}
      </CartesianChart>
    </View>
  );
}
