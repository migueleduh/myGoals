import { useEffect, useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useGoalsStore } from "../store/useGoalsStore";

export default function NameIntro() {
  const [name, setName] = useState("");
  const [error, setErro] = useState("");
  const [isNameFocused, setNameFocused] = useState(false);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const saveName = useGoalsStore((state) => state.saveName);

  useEffect(() => {
    const showSubscription = Keyboard.addListener("keyboardDidShow", (event) => {
      Keyboard.scheduleLayoutAnimation(event);
      setKeyboardVisible(true);
    });
    const hideSubscription = Keyboard.addListener("keyboardDidHide", (event) => {
      Keyboard.scheduleLayoutAnimation(event);
      setKeyboardVisible(false);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  const handleSubmit = () => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      setErro("Preencha o campo acima");
      return;
    }
    saveName(trimmedName);

    router.push("/indexIntro");
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-zinc-900"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <SafeAreaView className="flex-1 bg-zinc-900">
        <ScrollView
          className="flex-1"
          contentContainerClassName={`grow px-7 py-8 ${
            isKeyboardVisible ? "justify-start" : "justify-center"
          }`}
          keyboardShouldPersistTaps="handled"
        >
          <Text className="text-white text-[13px] font-bold">
            MYGOALS
          </Text>
          <View className="mb-[22px] mt-[18px] h-1 w-11 rounded-full bg-emerald-500" />

          <Text className="max-w-[340px] text-emerald-500 text-[34px] font-bold leading-[40px]">
            Como podemos te chamar?
          </Text>
          <Text className="mt-[18px] max-w-[360px] text-emerald-600 text-[17px] leading-[26px]">
            Digite seu nome para começarmos a preparar sua jornada.
          </Text>

          <View className="mt-[30px]">
            <Text className="mb-2 text-sm font-semibold text-emerald-600">
              Seu nome
            </Text>
            <TextInput
              className={`min-h-[54px] rounded-2xl border bg-zinc-800 px-4 text-base text-white focus:outline-none ${
                isNameFocused ? "border-emerald-500" : "border-zinc-700"
              }`}
              value={name}
              onChangeText={(text) => {
                setName(text);
                if (error) setErro("");
              }}
              placeholder="Ex.: Ana"
              placeholderTextColor="#8A9690"
              selectionColor="#10B981"
              accessibilityLabel="Seu nome"
              autoCapitalize="words"
              autoCorrect={false}
              returnKeyType="done"
              onFocus={() => setNameFocused(true)}
              onBlur={() => setNameFocused(false)}
            />
          </View>

          {error ? (
            <Text className="mt-3 text-sm text-red-400">{error}</Text>
          ) : null}

          <Pressable
            accessibilityRole="button"
            className="mt-6 min-h-[56px] items-center justify-center rounded-2xl bg-emerald-500 px-6 py-4 active:bg-emerald-400"
            onPress={handleSubmit}
          >
            <Text className="text-center text-base font-bold text-zinc-950">
              Continuar
            </Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}
