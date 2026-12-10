import type { GoalCategory } from "./Goal";

export default interface Habit {
    id: string;               // Identificador único do hábito
    user_id?: string;         // ID do usuário autenticado
    name: string;
    category?: GoalCategory;
    action: HabitType;
    description?: string;
    frequency: HabitFrequency;
    completed_dates: string[]; // Ex: ["2026-10-13", "2026-10-12"]
    current_streak: number;
    best_streak: number;
    created_at: string;
    lastRelapseDate?:string,
    }

export type HabitFrequency = 'daily' | 'weekly';
export type HabitType = 'build' | 'leave';

