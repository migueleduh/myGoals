import { ScrollView, Text, View, Alert } from 'react-native';
import Header from '../../components/Header';
import ScrollingWrapper from '../../components/ScrollingWrapper';
import CardStreak from '../../components/CardStreak';
import HabitCard from '../../components/HabitCard';
import { useGoalsStore } from '../../store/useGoalsStore';
import {getLocalDateString} from '../../utils/date';



export default function HomeScreen() {
const habits = useGoalsStore((state) => state.habits);
const toggleHabitForToday = useGoalsStore((state) => state.toggleHabitForToday);
const registerRelapse = useGoalsStore((state) => state.registerRelapse);
const deleteHabit = useGoalsStore((state) => state.deleteHabit);


  function checkHabitToday(habitId: string): boolean {
    const today = getLocalDateString();
    const habit = habits.find((h) => h.id === habitId);
    if (!habit) return false;
  
    return habit.completed_dates.includes(today) ? true : false;
  }   

  function confirmDeleteHabit(habitName:string, habitId:string){
    Alert.alert(
  "Excluir hábito?",
  `Deseja excluir "${habitName}"?`,
  [
    { text: "Cancelar", style: "cancel" },
    {
      text: "Excluir",
      style: "destructive",
      onPress: () => deleteHabit(habitId),
    },
  ],
);
  }


  return (
    <ScrollingWrapper edges={["top", "left", "right"]}>
      <Header name="Miguel" />
    
        <ScrollView
          horizontal
          className="mt-1"
          contentContainerClassName="gap-4 px-[17px] pb-2"
          showsHorizontalScrollIndicator={false}
        >
          {habits.map((habit) => {
            if(habit.action === 'leave')
              return(<CardStreak
              title={habit.name}
                days={habit.current_streak}
                currentStreak={habit.current_streak}
                bestStreak={habit.best_streak}
                 onRegisterRelapse={() => registerRelapse(habit.id)}
                onDelete={() => confirmDeleteHabit(habit.name, habit.id)}
                key={habit.id}
                {...habit}
              />
            )
            return null;
          }
      )}
        </ScrollView>

        <View className="mt-7 px-4">
          <Text className="text-[15px] font-bold text-zinc-100">
            Rotina de hoje
          </Text>
          <Text className="mt-1 text-[11px] text-zinc-500">
            Pequenos hábitos. Consistência diária.
          </Text>

          <View className="mt-4 gap-3">
            {habits.map((habit) => {
             if(habit.action === 'build') 
                return ( <HabitCard
                  key={habit.id}
                  name={habit.name}
                  currentStreak={habit.current_streak}
                  completed={checkHabitToday(habit.id)}
                  onToggle={() => toggleHabitForToday(habit.id)}
                  onDelete={() => confirmDeleteHabit(habit.name, habit.id)}
                />
              )

              return;
            })}
          </View>
        </View>
    </ScrollingWrapper>
  );

 
}