import { FlatList, useColorScheme } from 'react-native';

import { PartCard } from '@/components/part-card';
import parts from '@/data/parts.json';
import { colors } from '@/theme/colors';
import type { Part } from '@/types/part';

const catalog = parts as Part[];

export function HomeScreen() {
  useColorScheme();

  return (
    <FlatList
      testID="part-list"
      data={catalog}
      keyExtractor={(part) => part.id}
      renderItem={({ item }) => <PartCard part={item} />}
      contentInsetAdjustmentBehavior="automatic"
      style={{ flex: 1, backgroundColor: colors.systemBackground }}
      contentContainerStyle={{ padding: 16, gap: 12 }}
    />
  );
}
