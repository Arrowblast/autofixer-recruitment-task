import { Collapsible, Column, Host, Row, Spacer, Text } from '@expo/ui';
import { Image } from 'expo-image';
import { useState, type ReactNode } from 'react';
import {
  ScrollView,
  Text as RNText,
  useWindowDimensions,
  View,
  type LayoutChangeEvent,
} from 'react-native';

import { getPartImage } from '@/data/part-images';
import { fontFamily, radius, type, useColors, type ThemeColors } from '@/theme';
import type { Part } from '@/types/part';

export function PartDetails({ part }: { part: Part }) {
  const [descriptionOpen, setDescriptionOpen] = useState(false);
  const [specificationsOpen, setSpecificationsOpen] = useState(true);
  const { width: windowWidth } = useWindowDimensions();
  const [cardSize, setCardSize] = useState((windowWidth - 44) / 2);
  const colors = useColors();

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
            borderRadius: radius.lg,
          }}>
          <Image
            source={getPartImage(part.image)}
            contentFit="contain"
            accessibilityLabel={part.name}
            style={{ width: '100%', height: '100%', backgroundColor: colors.systemBackground }}
          />
        </View>
        <View
          testID="part-details-summary"
          style={{
            width: cardSize,
            height: cardSize,
            justifyContent: 'center',
            gap: 6,
            overflow: 'hidden',
            backgroundColor: colors.secondarySystemBackground,
            borderRadius: radius.lg,
            padding: 16,
          }}>
          <RNText
            selectable
            testID="part-details-name"
            style={{ ...type.headline, color: colors.label }}>
            {part.name}
          </RNText>
          <Field label="Category" value={part.category} colors={colors} />
          <Field label="Producer" value={part.producer} colors={colors} />
          <Field label="Year of production" value={String(part.year)} colors={colors} />
        </View>
      </View>
      <DetailsAccordion
        testID="part-details-description"
        label="Description"
        isOpen={descriptionOpen}
        onOpenChange={setDescriptionOpen}
        colors={colors}>
        <Column spacing={8} style={{ paddingTop: 12 }}>
          <Text
            textStyle={{
              color: colors.label,
              fontFamily: fontFamily.regular,
              fontSize: type.body.fontSize,
            }}>
            {part.description}
          </Text>
        </Column>
      </DetailsAccordion>
      <DetailsAccordion
        label="Specifications"
        isOpen={specificationsOpen}
        onOpenChange={setSpecificationsOpen}
        colors={colors}>
        <Column spacing={8} style={{ paddingTop: 12 }}>
          {part.specifications.map((specification) => (
            <Row key={specification.label} alignment="center">
              <Text
                textStyle={{
                  color: colors.secondaryLabel,
                  fontFamily: fontFamily.regular,
                  fontSize: type.subhead.fontSize,
                }}>
                {specification.label}
              </Text>
              <Spacer flexible />
              <Text
                textStyle={{
                  color: colors.label,
                  textAlign: 'right',
                  fontFamily: fontFamily.regular,
                  fontSize: type.subhead.fontSize,
                }}>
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
  colors,
}: {
  testID?: string;
  label: string;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
  colors: ThemeColors;
}) {
  return (
    <View
      testID={testID}
      style={{
        backgroundColor: colors.secondarySystemBackground,
        borderRadius: radius.lg,
        padding: 16,
      }}>
      <Host matchContents={{ vertical: true }} style={{ width: '100%' }}>
        <Collapsible
          isOpen={isOpen}
          onOpenChange={onOpenChange}
          label={label}
          labelStyle={{
            color: colors.label,
            fontSize: type.headline.fontSize,
            fontFamily: fontFamily.semibold,
          }}>
          {children}
        </Collapsible>
      </Host>
    </View>
  );
}

function Field({
  label,
  value,
  colors,
}: {
  label: string;
  value: string;
  colors: ThemeColors;
}) {
  return (
    <View style={{ gap: 2 }}>
      <RNText selectable style={{ ...type.caption, color: colors.secondaryLabel }}>
        {label}
      </RNText>
      <RNText
        selectable
        style={{ ...type.subhead, color: colors.label, fontVariant: ['tabular-nums'] }}>
        {value}
      </RNText>
    </View>
  );
}
