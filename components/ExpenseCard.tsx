// ExpenseCard — Single expense row card — Dark theme
import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, CardStyle } from '../constants/theme';
import { CATEGORIES, type Category } from '../utils/categories';
import { formatCurrency, getRelativeDate } from '../utils/formatters';
import type { Expense } from '../context/ExpenseContext';

type ExpenseCardProps = {
  expense: Expense;
  onPress: (id: string) => void;
};

export default function ExpenseCard({ expense, onPress }: ExpenseCardProps) {
  const cat = CATEGORIES[expense.category as Category];

  return (
    <Pressable
      onPress={() => onPress(expense.id)}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${expense.title}, ${formatCurrency(expense.amount)}`}
    >
      {/* Category icon */}
      <View style={[styles.iconWrap, { backgroundColor: cat.color + '25' }]}>
        <Ionicons name={cat.icon} size={22} color={cat.color} />
      </View>

      {/* Title & subtitle */}
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{expense.title}</Text>
        <Text style={styles.subtitle}>
          {cat.label} · {getRelativeDate(expense.date)}
        </Text>
      </View>

      {/* Amount */}
      <Text style={styles.amount}>{formatCurrency(expense.amount)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    ...CardStyle,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  cardPressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.8,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  info: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  title: {
    ...Typography.body,
    color: Colors.gray900,
    fontWeight: '600',
  },
  subtitle: {
    ...Typography.caption,
    color: Colors.gray500,
    marginTop: 2,
  },
  amount: {
    ...Typography.body,
    color: Colors.gray900,
    fontWeight: '700',
  },
});
