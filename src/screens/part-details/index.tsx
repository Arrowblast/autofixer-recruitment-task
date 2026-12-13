import { Collapsible, Column, Host, Row, Spacer, Text } from '@expo/ui';
import { useState } from 'react';
import { ScrollView, Text as RNText, useColorScheme, View } from 'react-native';

import { colors } from '@/theme/colors';
import type { Part } from '@/types/part';

export function PartDetails({ part }: { part: Part }) {
  const [specificationsOpen, setSpecificationsOpen] = useState(true);
  useColorScheme();

  return (
    <ScrollView
      testID="part-details"
      contentInsetAdjustmentBehavior="automatic"
      style={{ flex: 1, backgroundColor: colors.systemBackground }}
      contentContainerStyle={{ padding: 16, gap: 16 }}>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <View
          testID="part-details-image"
          style={{
            flex: 1,
            minHeight: 140,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: colors.secondarySystemBackground,
            borderRadius: 12,
            borderCurve: 'continuous',
            padding: 16,
          }}>
          <RNText selectable style={{ color: colors.secondaryLabel }}>
            Image
          </RNText>
        </View>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            gap: 8,
            backgroundColor: colors.secondarySystemBackground,
            borderRadius: 12,
            borderCurve: 'continuous',
            padding: 16,
          }}>
          <RNText
            selectable
            testID="part-details-name"
            style={{ color: colors.label, fontSize: 17, fontWeight: '600' }}>
            {part.name}
          </RNText>
          <Field label="Producer" value={part.producer} />
          <Field label="Year of production" value={String(part.year)} />
        </View>
      </View>
      <View
        style={{
          backgroundColor: colors.secondarySystemBackground,
          borderRadius: 12,
          borderCurve: 'continuous',
          padding: 16,
        }}>
        <Host matchContents={{ vertical: true }} style={{ width: '100%' }}>
          <Collapsible
            isOpen={specificationsOpen}
            onOpenChange={setSpecificationsOpen}
            label="Specifications"
            labelStyle={{ color: colors.label, fontSize: 17, fontWeight: '600' }}>
            <Column spacing={8} style={{ paddingTop: 12 }}>
              {part.specifications.map((specification) => (
                <Row key={specification.label} alignment="center">
                  <Text textStyle={{ color: colors.secondaryLabel }}>{specification.label}</Text>
                  <Spacer flexible />
                  <Text textStyle={{ color: colors.label, textAlign: 'right' }}>
                    {specification.value}
                  </Text>
                </Row>
              ))}
            </Column>
          </Collapsible>
        </Host>
      </View>
    </ScrollView>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ gap: 2 }}>
      <RNText selectable style={{ color: colors.secondaryLabel, fontSize: 13 }}>
        {label}
      </RNText>
      <RNText
        selectable
        style={{ color: colors.label, fontVariant: ['tabular-nums'] }}>
        {value}
      </RNText>
    </View>
  );
}
