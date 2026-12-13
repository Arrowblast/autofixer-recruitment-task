import { FlatList, useColorScheme } from 'react-native';

import { PartCard } from '@/components/part-card';
import { catalog } from '@/data/catalog';
import { colors } from '@/theme/colors';

export function HomeScreen() {
  useColorScheme();

  return (
    <FlatList
      key="part-grid"
      testID="part-list"
      data={catalog}
      keyExtractor={(part) => part.id}
      numColumns={2}
      renderItem={({ item }) => <PartCard part={item} />}
      contentInsetAdjustmentBehavior="automatic"
      style={{ flex: 1, backgroundColor: colors.systemBackground }}
      columnWrapperStyle={{ gap: 12 }}
      contentContainerStyle={{ padding: 16, gap: 12 }}
    />
  );
}
