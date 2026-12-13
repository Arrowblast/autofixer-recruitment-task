import { Collapsible, Column, Host, Row, Spacer, Text } from '@expo/ui';
import { Image } from 'expo-image';
import { useState, type ReactNode } from 'react';
import {
  ScrollView,
  Text as RNText,
  useColorScheme,
  useWindowDimensions,
  View,
  type LayoutChangeEvent,
} from 'react-native';

import { getPartImage } from '@/data/part-images';
import { colors } from '@/theme/colors';
import type { Part } from '@/types/part';

export function PartDetails({ part }: { part: Part }) {
  const [descriptionOpen, setDescriptionOpen] = useState(false);
  const [specificationsOpen, setSpecificationsOpen] = useState(true);
  const { width: windowWidth } = useWindowDimensions();
  const [cardSize, setCardSize] = useState((windowWidth - 44) / 2);
  useColorScheme();

  function handleHeaderLayout(event: LayoutChangeEvent) {
    const next = (event.nativeEvent.layout.width - 12) / 2;
    setCardSize((current) => (Math.abs(current - next) < 1 ? current : next));
  }

  return (
    <ScrollView
      testID="part-details"
      contentInsetAdjustmentBehavior="automatic"
      style={{ flex: 1, backgroundColor: colors.systemBackground }}
      contentContainerStyle={{ padding: 16, gap: 16 }}>
      <View
        style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}
        onLayout={handleHeaderLayout}>
        <View
          testID="part-details-image"
          style={{
            width: cardSize,
            height: cardSize,
            overflow: 'hidden',
            backgroundColor: colors.secondarySystemBackground,
            borderRadius: 12,
            borderCurve: 'continuous',
          }}>
          <Image
            source={getPartImage(part.image)}
            contentFit="contain"
            accessibilityLabel={part.name}
            style={{ width: '100%', height: '100%' }}
          />
        </View>
        <View
          testID="part-details-summary"
          style={{
            width: cardSize,
            height: cardSize,
            justifyContent: 'center',
            gap: 8,
            overflow: 'hidden',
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
          <Field label="Category" value={part.category} />
          <Field label="Producer" value={part.producer} />
          <Field label="Year of production" value={String(part.year)} />
        </View>
      </View>
      <DetailsAccordion
        testID="part-details-description"
        label="Description"
        isOpen={descriptionOpen}
        onOpenChange={setDescriptionOpen}>
        <Column spacing={8} style={{ paddingTop: 12 }}>
          <Text textStyle={{ color: colors.label }}>{part.description}</Text>
        </Column>
      </DetailsAccordion>
      <DetailsAccordion
        label="Specifications"
        isOpen={specificationsOpen}
        onOpenChange={setSpecificationsOpen}>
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
      </DetailsAccordion>
    </ScrollView>
  );
}

function DetailsAccordion({
  testID,
  label,
  isOpen,
  onOpenChange,
  children,
}: {
  testID?: string;
  label: string;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
}) {
  return (
    <View
      testID={testID}
      style={{
        backgroundColor: colors.secondarySystemBackground,
        borderRadius: 12,
        borderCurve: 'continuous',
        padding: 16,
      }}>
      <Host matchContents={{ vertical: true }} style={{ width: '100%' }}>
        <Collapsible
          isOpen={isOpen}
          onOpenChange={onOpenChange}
          label={label}
          labelStyle={{ color: colors.label, fontSize: 17, fontWeight: '600' }}>
          {children}
        </Collapsible>
      </Host>
    </View>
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
