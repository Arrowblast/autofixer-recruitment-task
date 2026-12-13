import { Text, useColorScheme, View } from 'react-native';

import { colors } from '@/theme/colors';

export function CompareScreen() {
  useColorScheme();

  return (
    <View
      testID="compare-screen"
      style={{
        flex: 1,
        backgroundColor: colors.systemBackground,
        padding: 16,
        gap: 8,
      }}>
      <Text selectable style={{ color: colors.secondaryLabel }}>
        Choose parts from the catalog to compare their specifications.
      </Text>
    </View>
  );
}
