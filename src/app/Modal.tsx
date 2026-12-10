import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import SelectorType from "../components/SelectorType";
import type Goal from "../types/Goal";
import type { GoalCategory } from "../types/Goal";
import type Habit from "../types/Habit";
import type { HabitType } from "../types/Habit";
import { useGoalsStore } from "../store/useGoalsStore";
import { GOAL_CATEGORY_OPTIONS } from "../utils/goalCategories";

const ACTION_OPTIONS = [
  { label: "Construir", value: "build" },
  { label: "Deixar", value: "leave" },
];

function createLocalId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

function isValidDeadline(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;

  const [, yearValue, monthValue, dayValue] = match;
  const year = Number(yearValue);
  const month = Number(monthValue);
  const day = Number(dayValue);
  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

export default function Modal() {
  const router = useRouter();
  const addGoal = useGoalsStore((state) => state.addGoal);
  const addHabit = useGoalsStore((state) => state.addHabit);
  const [valueSelector, setValue] = useState("Habit");
  const [action, setAction] = useState<HabitType>("build");
  const [name, setName] = useState("");
  const [category, setCategory] = useState<GoalCategory | null>(null);
  const [isCategoryListOpen, setCategoryListOpen] = useState(false);
  const [deadline, setDeadline] = useState("");
  const [formError, setFormError] = useState("");

  const closeModal = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  const handleCreate = () => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      setFormError("Informe um título.");
      return;
    }

    if (!category) {
      setFormError("Selecione uma categoria.");
      return;
    }

    const createdAt = new Date().toISOString();
    const id = createLocalId();

    if (valueSelector === "Goal") {
      if (!isValidDeadline(deadline)) {
        setFormError("Informe um prazo válido no formato AAAA-MM-DD.");
        return;
      }

      const newGoal: Goal = {
        id,
        name: trimmedName,
        category,
        deadline,
        progress: 0,
        created_at: createdAt,
      };

      addGoal(newGoal);
    } else {
      const newHabit: Habit = {
        id,
        name: trimmedName,
        category,
        action,
        frequency: "daily",
        completed_dates: [],
        current_streak: 0,
        best_streak: 0,
        created_at: createdAt,
      };

      addHabit(newHabit);
    }

    closeModal();
  };

  const selectedCategory = GOAL_CATEGORY_OPTIONS.find(
    (option) => option.value === category,
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View className="flex-1 justify-end">
        <Pressable
          className="absolute inset-0 bg-black/60"
          accessibilityRole="button"
          accessibilityLabel="Fechar formulário"
          onPress={closeModal}
        />
        <SafeAreaView
          className="flex-1 justify-end"
          edges={["top"]}
          pointerEvents="box-none"
        >
          <ScrollView
            className="rounded-tl-3xl rounded-tr-3xl bg-zinc-900"
            style={{ maxHeight: "90%", flexGrow: 0 }}
            contentContainerClassName="gap-4 px-7 pb-8 pt-12"
            keyboardShouldPersistTaps="handled"
          >
            <Text className="text-xl font-bold text-white">Criar novo</Text>

            {valueSelector === "Habit" && (
              <SelectorType
                value={action}
                onChange={(value) => {
                  if (value === "build" || value === "leave") {
                    setAction(value);
                  }
                }}
                options={ACTION_OPTIONS}
              />
            )}

            <View className="w-full">
              <Text className="pb-2 text-neutral-500">Título</Text>
              <TextInput
                value={name}
                onChangeText={(text) => {
                  setName(text);
                  setFormError("");
                }}
                placeholder={
                  valueSelector === "Goal"
                    ? "Ex: Concluir um curso"
                    : "Ex: Ler 20 páginas por dia"
                }
                accessibilityLabel="Título"
                className="mb-4 rounded-xl border border-neutral-500 bg-zinc-800 px-3 py-3 text-white placeholder:text-neutral-500"
              />

              <Text className="pb-2 text-neutral-500">Categoria</Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Selecionar categoria"
                accessibilityState={{ expanded: isCategoryListOpen }}
                className="mb-2 rounded-xl border border-neutral-500 bg-zinc-800 px-3 py-3"
                onPress={() => setCategoryListOpen((open) => !open)}
              >
                <Text
                  className={
                    selectedCategory ? "text-white" : "text-neutral-500"
                  }
                >
                  {selectedCategory?.label ?? "Selecione uma categoria"}
                </Text>
              </Pressable>

              {isCategoryListOpen && (
                <ScrollView
                  className="mb-4 rounded-xl border border-neutral-700 bg-zinc-800"
                  style={{ maxHeight: 180 }}
                  keyboardShouldPersistTaps="handled"
                >
                  {GOAL_CATEGORY_OPTIONS.map((option) => (
                    <Pressable
                      key={option.value}
                      accessibilityRole="button"
                      accessibilityState={{
                        selected: category === option.value,
                      }}
                      className="px-3 py-2.5 active:bg-zinc-700"
                      onPress={() => {
                        setCategory(option.value);
                        setCategoryListOpen(false);
                        setFormError("");
                      }}
                    >
                      <Text className="text-sm text-white">
                        {option.label}
                      </Text>
                    </Pressable>
                  ))}
                </ScrollView>
              )}

              {valueSelector === "Goal" && (
                <>
                  <Text className="pb-2 text-neutral-500">Prazo</Text>
                  <TextInput
                    value={deadline}
                    onChangeText={(text) => {
                      setDeadline(text);
                      setFormError("");
                    }}
                    placeholder="AAAA-MM-DD (ex: 2027-03-31)"
                    accessibilityLabel="Prazo da meta"
                    className="mb-4 rounded-xl border border-neutral-500 bg-zinc-800 px-3 py-3 text-white placeholder:text-neutral-500"
                  />
                </>
              )}

              <SelectorType
                value={valueSelector}
                onChange={(value) => {
                  setValue(value);
                  setFormError("");
                }}
              />
            </View>

            {formError ? (
              <Text className="text-sm text-red-400">{formError}</Text>
            ) : null}

            <Pressable
              accessibilityRole="button"
              className="rounded-2xl bg-emerald-500 px-8 py-4"
              onPress={handleCreate}
            >
              <Text className="text-center font-semibold text-black">
                {valueSelector === "Goal" ? "Criar Meta" : "Criar Hábito"}
              </Text>
            </Pressable>
          </ScrollView>
        </SafeAreaView>
      </View>
    </KeyboardAvoidingView>
  );
}
