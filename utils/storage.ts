// AsyncStorage read/write helpers — PRD Section 7
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Expense } from './types';

const STORAGE_KEY = '@spendwise:expenses';

/** Read all expenses from storage */
export const getExpenses = async (): Promise<Expense[]> => {
  const json = await AsyncStorage.getItem(STORAGE_KEY);
  return json ? JSON.parse(json) : [];
};

/** Write all expenses to storage (full overwrite) */
export const saveExpenses = async (expenses: Expense[]): Promise<void> => {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
};
