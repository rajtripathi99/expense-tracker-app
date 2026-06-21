// Global expense state + AsyncStorage persistence — PRD Section 4.2 & 7
import React, { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { getExpenses, saveExpenses } from '../utils/storage';
import type { Category } from '../utils/categories';

// Re-export Expense type so existing imports still work
export type { Expense } from '../utils/types';
import type { Expense } from '../utils/types';

type ExpenseContextType = {
  expenses: Expense[];
  loading: boolean;
  addExpense: (expense: Omit<Expense, 'id' | 'createdAt'>) => Promise<void>;
  updateExpense: (id: string, data: Omit<Expense, 'id' | 'createdAt'>) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
  getExpenseById: (id: string) => Expense | undefined;
};

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

/** Generate a simple UUID */
const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
};

export const ExpenseProvider = ({ children }: { children: ReactNode }) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  // Load from AsyncStorage on mount
  useEffect(() => {
    (async () => {
      try {
        const stored = await getExpenses();
        setExpenses(stored);
      } catch (e) {
        console.error('Failed to load expenses:', e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const addExpense = useCallback(async (data: Omit<Expense, 'id' | 'createdAt'>) => {
    const newExpense: Expense = {
      ...data,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    setExpenses(prev => {
      const updated = [newExpense, ...prev];
      saveExpenses(updated);
      return updated;
    });
  }, []);

  const updateExpense = useCallback(async (id: string, data: Omit<Expense, 'id' | 'createdAt'>) => {
    setExpenses(prev => {
      const updated = prev.map(e =>
        e.id === id ? { ...e, ...data } : e
      );
      saveExpenses(updated);
      return updated;
    });
  }, []);

  const deleteExpense = useCallback(async (id: string) => {
    setExpenses(prev => {
      const updated = prev.filter(e => e.id !== id);
      saveExpenses(updated);
      return updated;
    });
  }, []);

  const getExpenseById = useCallback((id: string) => {
    return expenses.find(e => e.id === id);
  }, [expenses]);

  return (
    <ExpenseContext.Provider
      value={{ expenses, loading, addExpense, updateExpense, deleteExpense, getExpenseById }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpenses = (): ExpenseContextType => {
  const ctx = useContext(ExpenseContext);
  if (!ctx) throw new Error('useExpenses must be used within ExpenseProvider');
  return ctx;
};
