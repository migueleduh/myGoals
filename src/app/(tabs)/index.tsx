import { useEffect } from 'react';
import { Alert, AppState, ScrollView, Text, View } from 'react-native';
import Header from '../../components/Header';
import ScrollingWrapper from '../../components/ScrollingWrapper';
import CardStreak from '../../components/CardStreak';
import HabitCard from '../../components/HabitCard';
import { useGoalsStore } from '../../store/useGoalsStore';
import { getLocalDateString } from '../../utils/date';
import { ProgressRing } from '../../components/ProgressRing';

export default function HomeScreen() {
  const habits = useGoalsStore((state) => state.habits);
  const toggleHabitForToday = useGoalsStore((state) => state.toggleHabitForToday);
  const registerRelapse = useGoalsStore((state) => state.registerRelapse);
  const recalculateStreaks = useGoalsStore((state) => state.recalculateStreaks);
  const deleteHabit = useGoalsStore((state) => state.deleteHabit);
  const userName = useGoalsStore((state) => state.userName );

  useEffect(() => {
    recalculateStreaks();

    let midnightTimer: ReturnType<typeof setTimeout> | undefined;
    const scheduleNextMidnight = () => {
      const now = new Date();
      const nextMidnight = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1,
      );

      midnightTimer = setTimeout(() => {
        recalculateStreaks();
        scheduleNextMidnight();
      }, nextMidnight.getTime() - now.getTime());
    };

    scheduleNextMidnight();
    const appStateSubscription = AppState.addEventListener("change", (state) => {
      if (state !== "active") return;

      recalculateStreaks();
      if (midnightTimer) clearTimeout(midnightTimer);
      scheduleNextMidnight();
    });

    return () => {
      if (midnightTimer) clearTimeout(midnightTimer);
      appStateSubscription.remove();
    };
  }, [recalculateStreaks]);

  function checkHabitToday(habitId: string): boolean {
    const today = getLocalDateString();
    const habit = habits.find((h) => h.id === habitId);
    return habit?.completed_dates.includes(today) ?? false;
  }

  function confirmDeleteHabit(habitName: string, habitId: string) {
    Alert.alert(
      'Excluir hábito?',
      `Deseja excluir "${habitName}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => deleteHabit(habitId),
        },
      ],
    );
  }

  function confirmResetStreak(id:string){
    Alert.alert(
      'Resetar hábito?',
      `Deseja registrar uma recaida e zerar sua streak atual?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Registrar',
          style: 'destructive',
          onPress: () => registerRelapse(id),
        },
      ],
    );
  }

  const leaveHabits = habits.filter((habit) => habit.action === 'leave');
  const buildHabits = habits.filter((habit) => habit.action === 'build');
  const completedBuildHabits = buildHabits.filter((habit) => checkHabitToday(habit.id),).length;

  return (
    <ScrollingWrapper edges={["top", "left", "right"]}>
      <Header name={userName ? userName : ''} />

      <View className=" mx-4 rounded-2xl border border-zinc-800 bg-zinc-900 px-[18px] py-5">
          <Text className="flex-1 text-[11px] font-medium uppercase tracking-[1px] text-neutral-500  pl-2 mb-3">SEU DIA</Text>
           <View className="flex-row items-center gap-4">
              <ProgressRing
                tasks={buildHabits.length}
                completed={completedBuildHabits}
              />

              <View className="flex-1">
                  <Text className="text-3xl font-bold text-zinc-100">
                    {completedBuildHabits}
                    <Text className="text-lg font-normal text-neutral-500">
                      {' / '}{buildHabits.length}
                    </Text>
                  </Text>
                  <Text className="text-xs text-neutral-500">
                    hábitos concluídos
                  </Text>
              </View>
          </View>
      </View>

      {leaveHabits.length > 0 ? (
        <ScrollView
          horizontal
          className="mt-7"
          contentContainerClassName="gap-4 px-[17px] pb-2"
          showsHorizontalScrollIndicator={false}
        >
          {leaveHabits.map((habit) => (
            <CardStreak
                key={habit.id}
                title={habit.name}
                days={habit.current_streak}
                currentStreak={habit.current_streak}
                bestStreak={habit.best_streak}
                onRegisterRelapse={() => confirmResetStreak(habit.id)}
                onDelete={() => confirmDeleteHabit(habit.name, habit.id)}
            />
          ))}
        </ScrollView>
      ) : (
        <View className="h-[180px] items-center justify-center px-8">
          <Text className="text-center text-base text-neutral-500">
            Você ainda não cadastrou hábitos para deixar.
          </Text>
          <Text className="mt-2 text-center text-sm text-neutral-600">
            Toque no botão + para adicionar.
          </Text>
        </View>
      )}

      <View className="mt-7 px-4">
        <Text className="text-[15px] font-bold text-zinc-100">
          Rotina de hoje
        </Text>
        <Text className="mt-1 text-[11px] text-zinc-500">
          Pequenos hábitos. Consistência diária.
        </Text>

        <View
          className={`mt-4 gap-3 ${
            buildHabits.length === 0
              ? 'min-h-32 items-center justify-center'
              : ''
          }`}
        >
          {buildHabits.length === 0 ? (
            <Text className="text-center text-base text-neutral-500">
                Você ainda não cadastrou hábitos para construir.
            </Text>
          ) : (
            buildHabits.map((habit) => (
              <HabitCard
                key={habit.id}
                name={habit.name}
                currentStreak={habit.current_streak}
                completed={checkHabitToday(habit.id)}
                onToggle={() => toggleHabitForToday(habit.id)}
                onDelete={() => confirmDeleteHabit(habit.name, habit.id)}
              />
            ))
          )}
        </View>
      </View>
    </ScrollingWrapper>
  );
}