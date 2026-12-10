import { useSyncExternalStore } from "react";
import { Redirect } from "expo-router";
import { View } from "react-native";
import { useGoalsStore } from "../store/useGoalsStore";

function subscribeToHydration(onStoreChange: () => void) {
  const unsubscribe = useGoalsStore.persist.onFinishHydration(onStoreChange);
  if (useGoalsStore.persist.hasHydrated()) {
    onStoreChange();
  }
  return unsubscribe;
}

function getHydrationSnapshot() {
  return useGoalsStore.persist.hasHydrated();
}

export default function Index() {
  const introduction = useGoalsStore((state) => state.introduction);
  const hasHydrated = useSyncExternalStore(
    subscribeToHydration,
    getHydrationSnapshot,
    () => false,
  );

  if (!hasHydrated) {
    return <View className="flex-1 bg-zinc-900" />;
  }

  return <Redirect href={introduction ? "/(tabs)" : "/NameIntro"} />;
}
