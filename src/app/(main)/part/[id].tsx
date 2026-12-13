import { Stack, useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

import { getPart } from '@/data/catalog';
import { PartDetails } from '@/screens/part-details';
import { type, useColors } from '@/theme';

export default function PartDetailsRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const partId = Array.isArray(id) ? id[0] : id;
  const part = partId ? getPart(partId) : undefined;
  const colors = useColors();

  return (
    <>
      <Stack.Title>Details</Stack.Title>
      {part ? (
        <PartDetails part={part} />
      ) : (
        <View
          style={{
            flex: 1,
            backgroundColor: colors.systemBackground,
            padding: 16,
          }}>
          <Text selectable style={{ ...type.body, color: colors.label }}>
            This part is not in the catalog.
          </Text>
        </View>
      )}
    </>
  );
}
