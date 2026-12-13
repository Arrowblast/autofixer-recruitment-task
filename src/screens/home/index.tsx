import { Stack } from 'expo-router';
import { useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryFilter } from '@/components/category-filter';
import { MenuButton } from '@/components/menu-button';
import { NameSearch } from '@/components/name-search';
import { PartCard } from '@/components/part-card';
import type { PartCategory } from '@/data/categories';
import { catalog } from '@/data/catalog';
import { type, useColors } from '@/theme';
import type { Part } from '@/types/part';

export function HomeScreen() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<PartCategory | null>(null);
  const colors = useColors();

  const parts = catalog.filter((part) => matchesFilters(part, query, category));

  return (
    <SafeAreaView
      edges={['top']}
      style={{ flex: 1, backgroundColor: colors.systemBackground }}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={{ paddingHorizontal: 16, paddingTop: 10, gap: 10 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <MenuButton />
          <Text selectable testID="home-title" style={{ flex: 1, ...type.largeTitle }}>
            <Text style={{ color: colors.accent }}>Auto</Text>
            <Text style={{ color: colors.navy }}>Fixer</Text>
          </Text>
        </View>
        <NameSearch value={query} onChangeText={setQuery} />
        <CategoryFilter selected={category} onSelect={setCategory} />
      </View>
      <FlatList
        key="part-grid"
        testID="part-list"
        data={parts}
        keyExtractor={(part) => part.id}
        numColumns={2}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => <PartCard part={item} />}
        contentInsetAdjustmentBehavior="automatic"
        style={{ flex: 1, backgroundColor: colors.systemBackground }}
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        ListEmptyComponent={
          <Text
            selectable
            testID="part-list-empty"
            style={{
              ...type.body,
              color: colors.secondaryLabel,
              textAlign: 'center',
              padding: 24,
            }}>
            No parts match these filters.
          </Text>
        }
      />
    </SafeAreaView>
  );
}

function matchesFilters(part: Part, query: string, category: PartCategory | null) {
  const matchesCategory = category === null || part.category === category;
  const matchesName = part.name.toLowerCase().includes(query.trim().toLowerCase());
  return matchesCategory && matchesName;
}
