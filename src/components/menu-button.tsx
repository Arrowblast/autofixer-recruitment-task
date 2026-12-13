import { useNavigation } from 'expo-router';
import { Pressable, View } from 'react-native';

import { radius, useColors } from '@/theme';

export function MenuButton() {
  const navigation = useNavigation();
  const colors = useColors();

  const barStyle = {
    height: 2,
    backgroundColor: colors.navy,
    borderRadius: radius.sm,
  };

  return (
    <Pressable
      testID="home-menu"
      accessibilityRole="button"
      accessibilityLabel="Open menu"
      onPress={() => navigation.dispatch({ type: 'OPEN_DRAWER' })}
      style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: 22, gap: 5 }}>
        <View style={barStyle} />
        <View style={barStyle} />
        <View style={barStyle} />
      </View>
    </Pressable>
  );
}
