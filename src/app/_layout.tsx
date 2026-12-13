import {
  Montserrat_400Regular,
  Montserrat_600SemiBold,
  Montserrat_700Bold,
  Montserrat_900Black,
  useFonts,
} from '@expo-google-fonts/montserrat';
import { ThemeProvider, DarkTheme, DefaultTheme, type Theme } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { colors } from '@/theme/colors';

SplashScreen.preventAutoHideAsync();

const AutoFixerLight: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.accent,
    background: colors.systemBackground,
    card: colors.systemBackground,
    text: colors.label,
    border: colors.separator,
    notification: colors.accent,
  },
};

const AutoFixerDark: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: '#EA580C',
    background: '#1B2431',
    card: '#1B2431',
    text: '#F8FAFC',
    border: '#3A4554',
    notification: '#EA580C',
  },
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_600SemiBold,
    Montserrat_700Bold,
    Montserrat_900Black,
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider value={colorScheme === 'dark' ? AutoFixerDark : AutoFixerLight}>
        <Drawer screenOptions={{ headerShown: false }}>
          <Drawer.Screen
            name="(main)"
            options={{
              drawerLabel: 'Home',
              title: 'Home',
            }}
          />
          <Drawer.Screen
            name="compare"
            options={{
              drawerLabel: 'Compare parts',
              title: 'Compare parts',
              headerShown: true,
            }}
          />
        </Drawer>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
