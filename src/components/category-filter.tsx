import { Pressable, ScrollView, Text, useColorScheme, View } from 'react-native';

import { specificationLabelsByCategory, type PartCategory } from '@/data/categories';
import { colors } from '@/theme/colors';

const categories = Object.keys(specificationLabelsByCategory) as PartCategory[];

export function CategoryFilter({
  selected,
  onSelect,
}: {
  selected: PartCategory | null;
  onSelect: (category: PartCategory | null) => void;
}) {
  useColorScheme();

  return (
    <View>
      <ScrollView
        horizontal
        testID="category-filter"
        keyboardShouldPersistTaps="handled"
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8 }}>
        <CategoryChip
          label="All"
          testID="category-all"
          selected={selected === null}
          onPress={() => onSelect(null)}
        />
        {categories.map((category) => (
          <CategoryChip
            key={category}
            label={category}
            testID={`category-${category}`}
            selected={selected === category}
            onPress={() => onSelect(category)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

function CategoryChip({
  label,
  testID,
  selected,
  onPress,
}: {
  label: string;
  testID: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={{
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 999,
        borderCurve: 'continuous',
        backgroundColor: selected ? colors.accent : colors.secondarySystemBackground,
      }}>
      <Text style={{ color: selected ? colors.onAccent : colors.label }}>{label}</Text>
    </Pressable>
  );
}
