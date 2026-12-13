import { Stack, useLocalSearchParams } from 'expo-router';
import { Text, useColorScheme, View } from 'react-native';

import { getPart } from '@/data/catalog';
import { PartDetails } from '@/screens/part-details';
import { colors } from '@/theme/colors';

export default function PartDetailsRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const partId = Array.isArray(id) ? id[0] : id;
  const part = partId ? getPart(partId) : undefined;
  useColorScheme();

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
          <Text selectable style={{ color: colors.label }}>
            This part is not in the catalog.
          </Text>
        </View>
      )}
    </>
  );
}
