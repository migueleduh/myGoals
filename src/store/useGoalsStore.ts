import { create } from "zustand";
import type Goal from "../types/Goal";
import type Habit from "../types/Habit";
import { getLocalDateString } from "../utils/date";
import { diffInDays } from "../utils/daysDiff";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createJSONStorage, persist } from "zustand/middleware";


type GoalHabitState = {
  goals: Goal[];
  habits: Habit[];
  introduction: boolean;
  userName: string | null;
  addGoal: (goal: Goal) => void;
  addHabit: (habit: Habit) => void;
  increaseGoalProgress: (id: string) => void;
  decreaseGoalProgress: (id: string) => void;
  toggleHabitForToday: (id: string) => void;
  registerRelapse: (id:string) => void;
  deleteGoal: (id: string) => void;
  deleteHabit: (id: string) => void;
  completeIntro: () => void;
  saveName: (name:string) => void;
  recalculateStreaks: () => void;
};

function getCleanDayCount(habit: Habit) {
  const cleanSince =
    habit.lastRelapseDate ??
    getLocalDateString(new Date(habit.created_at));

  return Math.max(0, diffInDays(cleanSince));
}

export const useGoalsStore = create<GoalHabitState>()(
  persist(
    (set, get) => ({
  goals: [],
  habits: [],
  userName: null,
  introduction: false,
  
  completeIntro: () => {
    set(({introduction: true}));
  },    

  saveName: (name) => {
    set(({userName: name.charAt(0).toUpperCase() + name.slice(1)}));
  },

  addGoal: (goal) => {
    set((state) => ({ goals: [goal, ...state.goals] }));
  },

  addHabit: (habit) => {
    set((state) => ({ habits: [habit, ...state.habits] }));
  },

  deleteGoal: (id) => {
    set((state) => ({goals: state.goals.filter((goal) =>   goal.id !== id ) }));
  },

  deleteHabit: (id) => {
    set((state) => ({habits: state.habits.filter((habit) => habit.id !== id )}));
  },

  increaseGoalProgress: (id) => {
    set((state) => ({
      goals: state.goals.map((goal) =>
        goal.id === id
          ? {
              ...goal,
              progress: Math.min(100, Math.max(0, goal.progress + 5)),
            }
          : goal,
      ),
    }));
  },

  recalculateStreaks: () => {
    const habits = get().habits;
    const updatedHabits = habits.map((habit) => {
      if (habit.action !== "leave") return habit;

      const currentStreak = getCleanDayCount(habit);
      const bestStreak = Math.max(habit.best_streak, currentStreak);

      if (
        habit.current_streak === currentStreak &&
        habit.best_streak === bestStreak
      ) {
        return habit;
      }

      return {
        ...habit,
        current_streak: currentStreak,
        best_streak: bestStreak,
      };
    });

    if (updatedHabits.some((habit, index) => habit !== habits[index])) {
      set({ habits: updatedHabits });
    }
  },

  decreaseGoalProgress: (id) => {
    set((state) => ({
      goals: state.goals.map((goal) =>
        goal.id === id
          ? {
              ...goal,
              progress: Math.min(100, Math.max(0, goal.progress - 5)),
            }
          : goal,
      ),
    }));
  },

  toggleHabitForToday: (id) => {
    const today = getLocalDateString();
    const habit = get().habits.find((h) => h.id === id);
    if (!habit) return;

    const alreadyCompleted = habit.completed_dates.includes(today);
    
    let newStreak: number;
    if (alreadyCompleted) {
      newStreak = habit.current_streak - 1;
    } else if (habit.completed_dates.length === 0) {
      newStreak = 1;
    } else {
      const lastReleased = habit.completed_dates.reduce((latest, date) =>
        date > latest ? date : latest
      );
      newStreak = diffInDays(lastReleased) > 1 ? 1 : habit.current_streak + 1;
    }

    const updatedHabit: Habit = {
      ...habit,
      completed_dates: alreadyCompleted
        ? habit.completed_dates.filter((date) => date !== today)
        : [...habit.completed_dates, today],
      current_streak: newStreak,
        best_streak: alreadyCompleted
        ? habit.best_streak
        : Math.max(habit.best_streak, newStreak)
    };

    set((state) => ({
      habits: state.habits.map((h) => (h.id === id ? updatedHabit : h)),
    }));
  },

  registerRelapse: (id) => {
    const today = getLocalDateString();
    const habit = get().habits.find((h) => h.id === id);
    if (!habit || habit.action !== "leave") return;

    const updatedHabit: Habit = {
      ...habit,
      completed_dates: habit.completed_dates.filter((date) => date !== today),
      current_streak: 0,
      best_streak: Math.max(habit.best_streak, getCleanDayCount(habit)),
      lastRelapseDate: today,
    };

    set((state) => ({
      habits: state.habits.map((h) => (h.id === id ? updatedHabit : h)),
    }));
    },
    }),
    {
      name: "goal-habit-store",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        goals: state.goals,
        habits: state.habits,
        introduction: state.introduction,
        userName: state.userName,
      }),
    },
  ),
);
