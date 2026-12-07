import { Pressable, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import type  Goal  from "../types/Goal";
import { GOAL_CATEGORY_OPTIONS } from "../utils/goalCategories";

type GoalCardProps = {
  goal: Goal;
  onIncrease?: () => void;
  onDecrease?: () => void;
  onDelete?: () => void;
};

function formatDeadline(deadline: string) {
  const date = new Date(`${deadline}T12:00:00`);
  const formatted = new Intl.DateTimeFormat("pt-BR", {
    month: "short",
    year: "numeric",
  }).format(date);

  return formatted.charAt(0).toLocaleUpperCase("pt-BR") + formatted.slice(1);
}

export default function GoalCard({
  goal,
  onIncrease,
  onDecrease,
  onDelete,
}: GoalCardProps) {
  const progress = Math.min(100, Math.max(0, goal.progress));
  const category =
    GOAL_CATEGORY_OPTIONS.find((option) => option.value === goal.category)
      ?.label ?? goal.category;

  return (
    <View className="rounded-2xl border border-zinc-800 bg-zinc-900 p-[18px]">
      <View className="flex-row items-center gap-3">
        <View className="h-10 w-10 items-center justify-center rounded-xl bg-zinc-800">
          <Text className="text-lg" accessibilityLabel={category}>
            🌐
          </Text>
        </View>

        <View className="flex-1">
          <Text className="self-start rounded-full bg-zinc-800 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-400">
            {category}
          </Text>
          <Text className="mt-1 text-[13px] font-semibold text-zinc-100">
            {goal.name}
          </Text>
        </View>

        <Text className="text-2xl font-bold text-emerald-500">
          {progress}%
        </Text>
      </View>

      <View
        className="mt-3 h-1.5 overflow-hidden rounded-full bg-zinc-800"
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 0, max: 100, now: progress }}
      >
        <View
          className="h-full rounded-full bg-emerald-500"
          style={{ width: `${progress}%` }}
        />
      </View>

      <View className="mt-3 flex-row items-center justify-between">
        <Text className="text-xs text-neutral-500">
          Até {formatDeadline(goal.deadline)}
        </Text>
        <View className="flex-row items-center gap-2">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Diminuir progresso da meta ${goal.name} em 5%`}
            accessibilityState={{ disabled: progress <= 0 }}
            className={`rounded-lg border border-zinc-700 px-3 py-1.5 ${
              progress <= 0 ? "opacity-40" : "active:bg-zinc-800"
            }`}
            disabled={progress <= 0}
            onPress={onDecrease}
          >
            <Text className="text-xs font-medium text-zinc-300">-5%</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Aumentar progresso da meta ${goal.name} em 5%`}
            accessibilityState={{ disabled: progress >= 100 }}
            className={`rounded-lg border border-emerald-900 px-3 py-1.5 ${
              progress >= 100 ? "opacity-40" : "active:bg-emerald-950"
            }`}
            disabled={progress >= 100}
            onPress={onIncrease}
          >
            <Text className="text-xs font-medium text-emerald-500">+5%</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Excluir meta: ${goal.name}`}
            className="h-10 w-10 items-center justify-center rounded-lg active:bg-zinc-800"
            hitSlop={4}
            onPress={onDelete}
          >
            <Ionicons name="trash-outline" size={18} color="#ef4444" />
          </Pressable>
        </View>
      </View>
    </View>
  );
}
