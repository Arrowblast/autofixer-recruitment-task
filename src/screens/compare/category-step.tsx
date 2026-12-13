import { Host, List, ListItem } from '@expo/ui';
import { useColorScheme } from 'react-native';

import { partCategories, type PartCategory } from '@/data/categories';
import { colors } from '@/theme/colors';

export function CategoryStep({
  selected,
  onSelect,
}: {
  selected: PartCategory | null;
  onSelect: (category: PartCategory) => void;
}) {
  useColorScheme();

  return (
    <Host style={{ flex: 1 }} testID="compare-category-list">
      <List>
        {partCategories.map((category) => {
          const isSelected = selected === category;
          return (
            <ListItem
              key={category}
              testID={`compare-category-${category}`}
              onPress={() => onSelect(category)}
              trailing={isSelected ? '✓' : undefined}
              colors={
                isSelected
                  ? { containerColor: colors.accent, contentColor: colors.onAccent }
                  : undefined
              }>
              {category}
            </ListItem>
          );
        })}
      </List>
    </Host>
  );
}
