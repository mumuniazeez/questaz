import "@/global.css";
import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import { Convergence_400Regular } from "@expo-google-fonts/convergence";
import { Inter_400Regular, Inter_700Bold } from "@expo-google-fonts/inter";
import { useEffect } from "react";
import * as SplashScreen from "expo-splash-screen";
import { View, Text } from "react-native";
import { Image } from "expo-image";
import { SafeAreaView } from "react-native-safe-area-context";
import { verifyInstallation } from "nativewind";

export default function RootLayout() {
  verifyInstallation();

  const [loaded, error] = useFonts({
    Convergence_400Regular,
    Inter_400Regular,
    Inter_700Bold,
  });
  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  if (!loaded && !error)
    return (
      <SafeAreaView style={{ flex: 1 }}>
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Image
            source={require("@/assets/images/splash-icon.png")}
            style={{ width: 200, height: 200 }}
            contentFit="contain"
          />
          <Text
            style={{
              fontFamily: "Convergence_400Regular",
              fontSize: 54,
              marginTop: 10,
            }}
          >
            Questaz
          </Text>
        </View>
      </SafeAreaView>
    );

  return <Stack />;
}
