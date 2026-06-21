// Shared types — PRD Section 4.2
import type { Category } from '../utils/categories';

export type Expense = {
  id: string;
  title: string;
  amount: number;
  category: Category;
  date: string;       // ISO 8601: "2025-06-21"
  note?: string;
  createdAt: string;   // ISO timestamp
};
