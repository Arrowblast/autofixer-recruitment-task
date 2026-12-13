import { Checkbox, Host, List, ListItem, Text } from '@expo/ui';
import { useColorScheme } from 'react-native';

import { colors } from '@/theme/colors';
import type { Part } from '@/types/part';

export function PartsStep({
  parts,
  selectedIds,
  onToggle,
}: {
  parts: Part[];
  selectedIds: string[];
  onToggle: (id: string, selected: boolean) => void;
}) {
  useColorScheme();

  if (parts.length === 0) {
    return (
      <Host matchContents={{ vertical: true }} style={{ width: '100%' }}>
        <Text textStyle={{ color: colors.secondaryLabel }}>No parts in this category.</Text>
      </Host>
    );
  }

  return (
    <Host style={{ flex: 1 }} testID="compare-part-list">
      <List>
        {parts.map((part) => {
          const selected = selectedIds.includes(part.id);
          return (
            <ListItem
              key={part.id}
              testID={`compare-part-${part.id}`}
              supportingText={part.producer}
              onPress={() => onToggle(part.id, !selected)}
              leading={
                <Checkbox
                  value={selected}
                  onValueChange={(next) => onToggle(part.id, next)}
                />
              }>
              {part.name}
            </ListItem>
          );
        })}
      </List>
    </Host>
  );
}
