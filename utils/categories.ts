// Category metadata — PRD Section 6
import { type ComponentProps } from 'react';
import { Ionicons } from '@expo/vector-icons';

export type Category =
  | 'food'
  | 'transport'
  | 'shopping'
  | 'entertainment'
  | 'health'
  | 'bills'
  | 'other';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

export interface CategoryMeta {
  label: string;
  icon: IoniconName;
  color: string;
}

export const CATEGORIES: Record<Category, CategoryMeta> = {
  food: { label: 'Food', icon: 'restaurant', color: '#FF9500' },
  transport: { label: 'Transport', icon: 'bus', color: '#5856D6' },
  shopping: { label: 'Shopping', icon: 'bag-handle', color: '#FF2D55' },
  entertainment: { label: 'Entertainment', icon: 'film', color: '#AF52DE' },
  health: { label: 'Health', icon: 'medkit', color: '#34C759' },
  bills: { label: 'Bills', icon: 'receipt', color: '#1CB0F6' },
  other: { label: 'Other', icon: 'ellipsis-horizontal', color: '#8E8E93' },
};

export const CATEGORY_LIST: Category[] = [
  'food',
  'transport',
  'shopping',
  'entertainment',
  'health',
  'bills',
  'other',
];
