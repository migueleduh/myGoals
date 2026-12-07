import { Alert, View, Text } from 'react-native';
import Header from '../../components/Header';
import ScrollingWrapper from '../../components/ScrollingWrapper';
import GoalCard from '../../components/GoalCard';
import { useGoalsStore } from '../../store/useGoalsStore';

export default function GoalsScreen() {
  const goals = useGoalsStore((state) => state.goals);
  const increaseGoalProgress = useGoalsStore(
    (state) => state.increaseGoalProgress,
  );
  const decreaseGoalProgress = useGoalsStore(
    (state) => state.decreaseGoalProgress,
  );
  const deleteGoal = useGoalsStore((state) => state.deleteGoal);

  function confirmDeleteGoal(goalName: string, goalId: string) {
    Alert.alert(
      'Excluir meta?',
      `Deseja excluir "${goalName}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => deleteGoal(goalId),
        },
      ],
    );
  }

  return (
    <ScrollingWrapper edges={["top", "left", "right"]} fillMax={true}>
      <Header  subtitle="Pequenos Passos, Grandes mudanças" isHome={false} title='Suas Metas' />
      <View className={`flex-1 gap-8 px-4 pb-6 ${goals.length === 0 ? 'items-center justify-center' : ''}  `}>
        {goals.map((goal) => (
        <GoalCard
          key={goal.id}
          goal={goal}
          onIncrease={() => increaseGoalProgress(goal.id)}
          onDecrease={() => decreaseGoalProgress(goal.id)}
          onDelete={() => confirmDeleteGoal(goal.name, goal.id)}
        />
        ))}
        {goals.length === 0 ? (
        <Text className="text-center text-md text-neutral-500">
          Você ainda não tem metas cadastradas.
          {"\n"}
          Clique no botão central.
        </Text>
        ) : null}
      </View>
    </ScrollingWrapper>
  );
}