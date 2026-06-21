// Home Screen (Dashboard) — Dark theme
import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing } from '../constants/theme';
import { useExpenses } from '../context/ExpenseContext';
import { getToday, getMonthPrefix } from '../utils/formatters';
import SummaryCard from '../components/SummaryCard';
import ExpenseCard from '../components/ExpenseCard';
import DuoButton from '../components/DuoButton';
import EmptyState from '../components/EmptyState';

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { expenses, loading } = useExpenses();

  const todayTotal = useMemo(() => {
    const today = getToday();
    return expenses
      .filter(e => e.date === today)
      .reduce((sum, e) => sum + e.amount, 0);
  }, [expenses]);

  const monthTotal = useMemo(() => {
    const prefix = getMonthPrefix();
    return expenses
      .filter(e => e.date.startsWith(prefix))
      .reduce((sum, e) => sum + e.amount, 0);
  }, [expenses]);

  const recentExpenses = useMemo(() => {
    return [...expenses]
      .sort((a, b) => {
        if (b.date !== a.date) return b.date.localeCompare(a.date);
        return b.createdAt.localeCompare(a.createdAt);
      })
      .slice(0, 5);
  }, [expenses]);

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });

  if (loading) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>👋 Hey there!</Text>
          <Text style={styles.date}>{dateStr}</Text>
        </View>

        {/* Summary Cards */}
        <View style={styles.summaryRow}>
          <SummaryCard label="Today" amount={todayTotal} period="daily" />
          <View style={{ width: Spacing.md }} />
          <SummaryCard label="This Month" amount={monthTotal} period="monthly" />
        </View>

        {/* Recent Expenses */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Expenses</Text>
          {expenses.length > 0 && (
            <Pressable onPress={() => router.push('/history')}>
              <Text style={styles.seeAll}>See All →</Text>
            </Pressable>
          )}
        </View>

        {recentExpenses.length === 0 ? (
          <EmptyState />
        ) : (
          recentExpenses.map(expense => (
            <ExpenseCard
              key={expense.id}
              expense={expense}
              onPress={(id) => router.push({ pathname: '/add', params: { id } })}
            />
          ))
        )}

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Floating Add Button */}
      <View style={[styles.fabContainer, { paddingBottom: insets.bottom + Spacing.base }]}>
        <DuoButton
          label="+ Add Expense"
          onPress={() => router.push('/add')}
          fullWidth
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.base,
  },
  header: {
    marginBottom: Spacing.xl,
    marginTop: Spacing.sm,
  },
  greeting: {
    ...Typography.display,
    color: Colors.gray900,
  },
  date: {
    ...Typography.body,
    color: Colors.gray500,
    marginTop: Spacing.xs,
  },
  summaryRow: {
    flexDirection: 'row',
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.base,
  },
  sectionTitle: {
    ...Typography.heading,
    color: Colors.gray900,
  },
  seeAll: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '700',
  },
  fabContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.base,
    backgroundColor: Colors.background,
  },
  loadingText: {
    ...Typography.body,
    color: Colors.gray500,
    textAlign: 'center',
    marginTop: 100,
  },
});
