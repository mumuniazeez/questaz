import "@/global.css";
import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import { Convergence_400Regular } from "@expo-google-fonts/convergence";
import { Inter_400Regular, Inter_700Bold } from "@expo-google-fonts/inter";
import { useEffect } from "react";
import * as SplashScreen from "expo-splash-screen";

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Convergence_400Regular,
    Inter_400Regular,
    Inter_700Bold,
  });
  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return <Stack />;
}
