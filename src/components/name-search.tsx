import { TextInput } from 'react-native';

import { fontFamily, radius, type, useColors } from '@/theme';

export function NameSearch({
  value,
  onChangeText,
}: {
  value: string;
  onChangeText: (text: string) => void;
}) {
  const colors = useColors();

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
        ...type.body,
        fontFamily: fontFamily.regular,
        backgroundColor: colors.systemBackground,
        color: colors.label,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.separator,
        paddingHorizontal: 12,
        paddingVertical: 10,
      }}
    />
  );
}
