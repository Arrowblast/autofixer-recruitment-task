import { Host, List, ListItem } from '@expo/ui';

import { partCategories, type PartCategory } from '@/data/categories';
import { useColors } from '@/theme';

export function CategoryStep({
  selected,
  onSelect,
}: {
  selected: PartCategory | null;
  onSelect: (category: PartCategory) => void;
}) {
  const colors = useColors();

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
