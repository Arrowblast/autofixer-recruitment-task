import { Host, Picker } from '@expo/ui';
import { matchFont } from '@shopify/react-native-skia';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, Text, useColorScheme, View } from 'react-native';
import { Easing, useReducedMotion } from 'react-native-reanimated';
import { Bar, CartesianChart } from 'victory-native';

import { COMPARE_ALL, specificationLabelsByCategory, type PartCategory } from '@/data/categories';
import { colors } from '@/theme/colors';
import type { Part } from '@/types/part';
import { isNumericSpecValue, parseSpecNumber, specValue } from '@/utils/spec-value';

const BAR_RISE_MS = 1400;
const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);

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
  const font = useMemo(
    () =>
      matchFont({
        fontFamily: process.env.EXPO_OS === 'ios' ? 'Helvetica' : 'sans-serif',
        fontSize: 11,
      }),
    [],
  );
  const selectionSignature = parts
    .map((part) => `${part.id}:${part.name}:${specValue(part, specLabel)}`)
    .join('|');
  const targetData = useMemo(
    () =>
      parts.map((part) => ({
        label: part.name,
        value: parseSpecNumber(specValue(part, specLabel)) ?? 0,
      })),
    [selectionSignature],
  );
  const yMax = Math.max(...targetData.map((item) => item.value), 1);
  const [chartData, setChartData] = useState(() =>
    reducedMotion ? targetData : targetData.map((item) => ({ ...item, value: 0 })),
  );
  const riseStarted = useRef(false);
  const riseTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const barAnimation = useMemo(
    () =>
      reducedMotion
        ? undefined
        : { type: 'timing' as const, duration: BAR_RISE_MS, easing: EASE_OUT },
    [reducedMotion],
  );

  useEffect(() => {
    riseStarted.current = false;
    if (riseTimeout.current) {
      clearTimeout(riseTimeout.current);
      riseTimeout.current = null;
    }
    if (reducedMotion) {
      setChartData(targetData);
      return;
    }

    setChartData(targetData.map((item) => ({ ...item, value: 0 })));
    riseTimeout.current = setTimeout(() => {
      if (!riseStarted.current) {
        riseStarted.current = true;
        setChartData(targetData);
      }
    }, 500);
    return () => {
      if (riseTimeout.current) {
        clearTimeout(riseTimeout.current);
        riseTimeout.current = null;
      }
    };
  }, [reducedMotion, targetData]);

  function startBarRise() {
    if (riseStarted.current || reducedMotion) {
      return;
    }
    riseStarted.current = true;
    if (riseTimeout.current) {
      clearTimeout(riseTimeout.current);
    }
    riseTimeout.current = setTimeout(() => setChartData(targetData), 120);
  }

  return (
    <View testID="compare-chart" style={{ flex: 1, padding: 10 }}>
      <CartesianChart
        data={chartData}
        xKey="label"
        yKeys={['value']}
        padding={8}
        domainPadding={{ left: 40, right: 40, top: 24 }}
        domain={{ y: [0, yMax] }}
        onChartBoundsChange={startBarRise}
        xAxis={{
          font,
          labelColor: axisColor,
          lineColor: gridColor,
          formatXLabel: (label) =>
            label.length > 12 ? `${label.slice(0, 11)}…` : label,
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
            innerPadding={0.3}
            animate={barAnimation}
          />
        )}
      </CartesianChart>
    </View>
  );
}
