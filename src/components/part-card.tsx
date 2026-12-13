import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { getPartImage } from '@/data/part-images';
import { radius, shadows, type, useColors } from '@/theme';
import type { Part } from '@/types/part';

export function PartCard({ part }: { part: Part }) {
  const colors = useColors();

  return (
    <Link
      href={{
        pathname: '/part/[id]',
        params: { id: part.id },
      }}
      asChild>
      <Pressable
        testID={`part-${part.id}`}
        accessibilityRole="button"
        accessibilityLabel={`${part.name}, ${part.producer}`}
        style={{ flex: 1 }}>
        <View
          style={{
            flex: 1,
            overflow: 'hidden',
            backgroundColor: colors.secondarySystemBackground,
            borderRadius: radius.lg,
            boxShadow: shadows.card,
          }}>
          <Image
            source={getPartImage(part.image)}
            contentFit="contain"
            style={{ width: '100%', aspectRatio: 1, backgroundColor: colors.systemBackground }}
          />
          <View style={{ padding: 12, gap: 4 }}>
            <Text
              selectable
              numberOfLines={2}
              style={{ ...type.headline, color: colors.label }}>
              {part.name}
            </Text>
            <Text
              selectable
              numberOfLines={1}
              style={{ ...type.subhead, color: colors.secondaryLabel }}>
              {part.producer}
            </Text>
          </View>
        </View>
      </Pressable>
    </Link>
  );
}
