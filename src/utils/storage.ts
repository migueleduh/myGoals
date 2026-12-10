// Codigo usado para implementação pura, sem o persist do zustand.

/* import AsyncStorage from "@react-native-async-storage/async-storage";

export async function saveData<T>(key: string, data: T): Promise<void> {
  const serialized = JSON.stringify(data);
  await AsyncStorage.setItem(key, serialized);
}

export async function loadData<T>(key: string): Promise<T | null> {
  const stored = await AsyncStorage.getItem(key);
  if (stored === null) return null;
  return JSON.parse(stored) as T;
}
*/   