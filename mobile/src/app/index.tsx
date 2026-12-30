import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";import {Image} from "expo-image"
import { useEffect } from "react";
import { router } from "expo-router";

export default function Index() {  
  useEffect(() => {
    setTimeout(() => {
      router.replace("/onboarding");
    }, 2000);
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View className="flex-1 justify-center items-center">
        <Image
          source={require("@/assets/images/splash-icon.png")}
          style={{ width: 200, height: 200 }}
          contentFit="contain"
        />
        <Text className="font-convergence text-5xl mt-[10px]">Questaz</Text>
      </View>
    </SafeAreaView>
  );
}
