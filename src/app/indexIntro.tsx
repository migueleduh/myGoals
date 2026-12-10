import { Pressable, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useGoalsStore } from "../store/useGoalsStore";

export default function IndexIntro() {
  const router = useRouter();
  const completeIntro = useGoalsStore((state) => state.completeIntro);

  const handleContinue = () => {
    completeIntro();
    router.replace("/(tabs)");
  };

  return (
    <SafeAreaView className="flex-1 bg-zinc-900">
      <View className="flex-1 justify-between px-7 pb-7 pt-5">
        <View className="flex-row items-center justify-between">
          <Text className="text-xs font-extrabold tracking-[3px] text-white">
            MYGOALS
          </Text>
          <View className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
        </View>

        <View className="flex-1 justify-center py-10">
          <View className="mb-10 h-52 w-52 self-center items-center justify-center rounded-full border border-emerald-500/20 bg-emerald-500/10">
            <View className="h-36 w-36 items-center justify-center rounded-full border-[3px] border-emerald-500/50">
              <View className="h-24 w-24 items-center justify-center rounded-full bg-emerald-500">
                <Ionicons name="checkmark" size={54} color="#09090B" />
              </View>
            </View>
          </View>

          <Text className="text-center text-[36px] font-bold leading-[43px] text-white">
            Bem-vindo ao MyGoals
          </Text>
          <Text className="mt-4 self-center text-center text-base leading-7 text-zinc-400">
            Suas metas começam com um passo. Defina o que importa e acompanhe seu
            progresso, um dia de cada vez.
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          className="min-h-14 flex-row items-center justify-center gap-3 rounded-2xl bg-emerald-500 px-6 py-4 active:bg-emerald-400"
          onPress={handleContinue}
        >
          <Text className="text-base font-bold text-zinc-950">Ir para HOme</Text>
          <Ionicons name="arrow-forward" size={20} color="#09090B" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}