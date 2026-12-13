import { FlatList, useColorScheme } from 'react-native';

import { PartCard } from '@/components/part-card';
import { catalog } from '@/data/catalog';
import { colors } from '@/theme/colors';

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
