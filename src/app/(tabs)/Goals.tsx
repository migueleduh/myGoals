import { useState } from 'react';
import { View, Text } from 'react-native';
import Header from '../../components/Header';
import ScreenWrapper from '../../components/ScrollingWrapper';
import GoalCard from '../../components/GoalCard';
import type  Goal  from '../../types/Goal';
import { useGoalsStore } from '../../store/useGoalsStore';

export default function GoalsScreen() {
  const goals = useGoalsStore((state) => state.goals);
  const updateGoalProgress = useGoalsStore((state) => state.increaseGoalProgress);

  return (
    <ScreenWrapper edges={["top", "left", "right"]}>
      <Header  subtitle="Pequenos Passos, Grandes mudanças" isHome={false} title='Suas Metas' />
      <View className="flex-1 gap-8 px-4 pb-6">
        {goals.map((goal) => (
        <GoalCard
          key={goal.id}
          goal={goal}
          onUpdate={() => updateGoalProgress(goal.id)}
        />
        ))}
        {goals.length === 0 ? (
        <Text className="text-center text-sm text-neutral-500">
          Você ainda não tem metas cadastradas.
        </Text>
        ) : null}
      </View>
    </ScreenWrapper>
  );
}