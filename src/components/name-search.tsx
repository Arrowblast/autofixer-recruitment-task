import { TextInput, useColorScheme } from 'react-native';

import { colors } from '@/theme/colors';

export function NameSearch({
  value,
  onChangeText,
}: {
  value: string;
  onChangeText: (text: string) => void;
}) {
  useColorScheme();

  return (
    <TextInput
      testID="name-search"
      value={value}
      onChangeText={onChangeText}
      placeholder="Search by name"
      placeholderTextColor={colors.secondaryLabel}
      autoCapitalize="none"
      autoCorrect={false}
      returnKeyType="search"
      accessibilityLabel="Search by name"
      style={{
        backgroundColor: colors.secondarySystemBackground,
        color: colors.label,
        borderRadius: 12,
        borderCurve: 'continuous',
        paddingHorizontal: 12,
        paddingVertical: 10,
      }}
    />
  );
}
