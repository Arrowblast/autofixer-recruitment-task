import { useNavigation } from 'expo-router';
import { Pressable, useColorScheme, View } from 'react-native';

import { colors } from '@/theme/colors';

export function MenuButton() {
  const navigation = useNavigation();
  useColorScheme();

  const barStyle = {
    height: 2,
    backgroundColor: colors.label,
    borderRadius: 1,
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
