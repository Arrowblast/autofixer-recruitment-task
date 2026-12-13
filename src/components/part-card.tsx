import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Pressable, Text, useColorScheme, View } from 'react-native';

import { getPartImage } from '@/data/part-images';
import { colors } from '@/theme/colors';
import type { Part } from '@/types/part';

export function PartCard({ part }: { part: Part }) {
  useColorScheme();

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
            borderRadius: 12,
            borderCurve: 'continuous',
            boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
          }}>
          <Image
            source={getPartImage(part.image)}
            contentFit="contain"
            style={{ width: '100%', aspectRatio: 1 }}
          />
          <View style={{ padding: 12, gap: 4 }}>
            <Text
              selectable
              numberOfLines={2}
              style={{ color: colors.label, fontSize: 17, fontWeight: '600' }}>
              {part.name}
            </Text>
            <Text selectable numberOfLines={1} style={{ color: colors.secondaryLabel }}>
              {part.producer}
            </Text>
          </View>
        </View>
      </Pressable>
    </Link>
  );
}
