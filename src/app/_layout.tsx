import "../../global.css";
import { Stack } from "expo-router";
import { useEffect } from "react";
import { Platform } from "react-native";
import { StatusBar } from "expo-status-bar";
import { NavigationBar } from "expo-navigation-bar";
export default function RootLayout() {

  useEffect(() => {
    if (Platform.OS === "android") {
      StatusBar.setStyle("light", false);
      NavigationBar.setHidden(true);
    }
  }, []);


  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="NameIntro" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="Modal"
        options={{
          presentation: "transparentModal",
          animation: "slide_from_bottom",
          title: "Modal",
          headerShown: false,
        }}
      />
    </Stack>
  );
}