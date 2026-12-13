import { Host, Picker } from '@expo/ui';
import { matchFont } from '@shopify/react-native-skia';
import { useMemo } from 'react';
import { ScrollView, Text, useColorScheme, View } from 'react-native';
import { Bar, CartesianChart } from 'victory-native';

import { COMPARE_ALL, specificationLabelsByCategory, type PartCategory } from '@/data/categories';
import { colors } from '@/theme/colors';
import type { Part } from '@/types/part';
import { parseSpecNumber, specValue } from '@/utils/spec-value';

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
    <ScrollView
      testID="compare-result"
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ gap: 16, paddingBottom: 24 }}>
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
        <CompareTable parts={parts} labels={[...labels]} />
      ) : (
        <CompareChart
          parts={parts}
          specLabel={specKey}
          axisColor={axisColor}
          gridColor={gridColor}
          barColor={barColor}
        />
      )}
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
}: {
  text: string;
  header?: boolean;
  first?: boolean;
}) {
  useColorScheme();
  return (
    <View
      style={{
        width: first ? 140 : 160,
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
  const font = useMemo(
    () =>
      matchFont({
        fontFamily: process.env.EXPO_OS === 'ios' ? 'Helvetica' : 'sans-serif',
        fontSize: 11,
      }),
    [],
  );
  const data = parts.map((part) => ({
    label: part.name,
    value: parseSpecNumber(specValue(part, specLabel)) ?? 0,
  }));
  const hasNumericValues = parts.some(
    (part) => parseSpecNumber(specValue(part, specLabel)) !== null,
  );

  if (!hasNumericValues) {
    return (
      <Text selectable style={{ color: colors.secondaryLabel }}>
        {specLabel} is not a numeric specification, so it cannot be plotted.
      </Text>
    );
  }

  return (
    <View testID="compare-chart" style={{ height: 280 }}>
      <CartesianChart
        data={data}
        xKey="label"
        yKeys={['value']}
        padding={12}
        domainPadding={{ left: 40, right: 40, top: 24 }}
        domain={{ y: [0] }}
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
            animate={{ type: 'timing', duration: 400 }}
          />
        )}
      </CartesianChart>
    </View>
  );
}
