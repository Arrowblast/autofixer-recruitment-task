import { Link } from 'expo-router';
import { Pressable, Text, useColorScheme, View } from 'react-native';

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
        accessibilityLabel={part.name}>
        <PartCardBody part={part} />
      </Pressable>
    </Link>
  );
}

function PartCardBody({ part }: { part: Part }) {
  return (
    <View
      style={{
        backgroundColor: colors.secondarySystemBackground,
        borderRadius: 12,
        borderCurve: 'continuous',
        padding: 16,
        gap: 10,
        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
      }}>
      <Text selectable style={{ color: colors.label, fontSize: 17, fontWeight: '600' }}>
        {part.name}
      </Text>
      <View style={{ gap: 4 }}>
        <SpecRow label="Category" value={part.category} />
        <SpecRow label="Producer" value={part.producer} />
        <SpecRow label="Year of production" value={String(part.year)} />
      </View>
      <View style={{ height: 1, backgroundColor: colors.separator }} />
      <View style={{ gap: 4 }}>
        {part.specifications.map((specification) => (
          <SpecRow
            key={specification.label}
            label={specification.label}
            value={specification.value}
          />
        ))}
      </View>
    </View>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
      <Text selectable style={{ color: colors.secondaryLabel }}>
        {label}
      </Text>
      <Text
        selectable
        style={{
          color: colors.label,
          flexShrink: 1,
          textAlign: 'right',
          fontVariant: ['tabular-nums'],
        }}>
        {value}
      </Text>
    </View>
  );
}
