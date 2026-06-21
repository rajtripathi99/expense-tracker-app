// SummaryCard — Daily / Monthly totals — Dark theme
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, CardStyle } from '../constants/theme';
import { formatCurrency } from '../utils/formatters';

type SummaryCardProps = {
  label: string;
  amount: number;
  period: 'daily' | 'monthly';
};

export default function SummaryCard({ label, amount, period }: SummaryCardProps) {
  const icon = period === 'daily' ? 'today-outline' : 'calendar-outline';

  return (
    <View style={styles.card}>
      <View style={styles.iconRow}>
        <Ionicons name={icon} size={18} color={Colors.primary} />
        <Text style={styles.label}>{label}</Text>
      </View>
      <Text style={styles.amount}>{formatCurrency(amount)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    ...CardStyle,
    flex: 1,
    borderTopWidth: 3,
    borderTopColor: Colors.primary,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  label: {
    ...Typography.caption,
    color: Colors.gray500,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginLeft: 6,
  },
  amount: {
    ...Typography.display,
    color: Colors.gray900,
  },
});
