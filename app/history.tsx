// History Screen — with month navigation
import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SectionList,
  Pressable,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, CardStyle } from '../constants/theme';
import { useExpenses } from '../context/ExpenseContext';
import { CATEGORY_LIST, type Category } from '../utils/categories';
import { formatDateHeader, formatCurrency } from '../utils/formatters';
import ExpenseCard from '../components/ExpenseCard';
import CategoryChip from '../components/CategoryChip';
import EmptyState from '../components/EmptyState';

type SectionData = {
  title: string;
  data: Array<{
    id: string;
    title: string;
    amount: number;
    category: Category;
    date: string;
    note?: string;
    createdAt: string;
  }>;
};

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function HistoryScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { expenses } = useExpenses();
  const [filter, setFilter] = useState<Category | 'all'>('all');

  // Month navigation state — start with current month
  const now = new Date();
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth()); // 0-indexed

  const isCurrentMonth =
    selectedYear === now.getFullYear() && selectedMonth === now.getMonth();

  // Build "YYYY-MM" prefix for filtering
  const monthPrefix = `${selectedYear}-${String(selectedMonth + 1).padStart(2, '0')}`;

  const goToPrevMonth = () => {
    if (selectedMonth === 0) {
      setSelectedMonth(11);
      setSelectedYear(y => y - 1);
    } else {
      setSelectedMonth(m => m - 1);
    }
  };

  const goToNextMonth = () => {
    if (isCurrentMonth) return; // can't go to future
    if (selectedMonth === 11) {
      setSelectedMonth(0);
      setSelectedYear(y => y + 1);
    } else {
      setSelectedMonth(m => m + 1);
    }
  };

  // Filter by month + category
  const { sections, monthTotal, expenseCount } = useMemo(() => {
    // First filter by month
    const monthFiltered = expenses.filter(e => e.date.startsWith(monthPrefix));

    // Then filter by category
    const filtered = filter === 'all'
      ? monthFiltered
      : monthFiltered.filter(e => e.category === filter);

    const total = monthFiltered.reduce((sum, e) => sum + e.amount, 0);

    const sorted = [...filtered].sort((a, b) => {
      if (b.date !== a.date) return b.date.localeCompare(a.date);
      return b.createdAt.localeCompare(a.createdAt);
    });

    const groups: Record<string, typeof sorted> = {};
    for (const exp of sorted) {
      if (!groups[exp.date]) groups[exp.date] = [];
      groups[exp.date].push(exp);
    }

    const sectionList: SectionData[] = Object.entries(groups).map(([dateKey, data]) => ({
      title: formatDateHeader(dateKey),
      data,
    }));

    return { sections: sectionList, monthTotal: total, expenseCount: monthFiltered.length };
  }, [expenses, filter, monthPrefix]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.gray900} />
        </Pressable>
        <Text style={styles.headerTitle}>All Expenses</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Month Navigator */}
      <View style={styles.monthNav}>
        <Pressable onPress={goToPrevMonth} style={styles.monthArrow}>
          <Ionicons name="chevron-back" size={24} color={Colors.primary} />
        </Pressable>

        <View style={styles.monthCenter}>
          <Text style={styles.monthLabel}>
            {MONTH_NAMES[selectedMonth]} {selectedYear}
          </Text>
          <Text style={styles.monthTotal}>
            {formatCurrency(monthTotal)} · {expenseCount} expense{expenseCount !== 1 ? 's' : ''}
          </Text>
        </View>

        <Pressable
          onPress={goToNextMonth}
          style={[styles.monthArrow, isCurrentMonth && { opacity: 0.3 }]}
          disabled={isCurrentMonth}
        >
          <Ionicons name="chevron-forward" size={24} color={Colors.primary} />
        </Pressable>
      </View>

      {/* Category filter chips */}
      <View style={styles.filterRow}>
        <Pressable
          onPress={() => setFilter('all')}
          style={[
            styles.allChip,
            {
              backgroundColor: filter === 'all' ? Colors.primary : Colors.surfaceLight,
              borderColor: filter === 'all' ? Colors.primary : Colors.gray100,
            },
          ]}
        >
          <Text
            style={[
              styles.allChipText,
              { color: filter === 'all' ? '#FFFFFF' : Colors.gray900 },
            ]}
          >
            All
          </Text>
        </Pressable>
        {CATEGORY_LIST.map(cat => (
          <CategoryChip
            key={cat}
            category={cat}
            selected={filter === cat}
            onPress={() => setFilter(filter === cat ? 'all' : cat)}
          />
        ))}
      </View>

      {/* Expense list */}
      {sections.length === 0 ? (
        <EmptyState
          message={
            filter === 'all'
              ? `No expenses in ${MONTH_NAMES[selectedMonth]}.`
              : 'No expenses in this category.'
          }
        />
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id}
          renderSectionHeader={({ section }) => (
            <Text style={styles.sectionDate}>{section.title}</Text>
          )}
          renderItem={({ item }) => (
            <ExpenseCard
              expense={item}
              onPress={(id) => router.push({ pathname: '/add', params: { id } })}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          stickySectionHeadersEnabled={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray100,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  headerTitle: {
    ...Typography.heading,
    color: Colors.gray900,
  },
  monthNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray100,
  },
  monthArrow: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: Colors.surfaceLight,
  },
  monthCenter: {
    alignItems: 'center',
  },
  monthLabel: {
    ...Typography.heading,
    color: Colors.gray900,
  },
  monthTotal: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '600',
    marginTop: 2,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: Spacing.base,
    paddingBottom: Spacing.sm,
  },
  allChip: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.base,
    borderRadius: 24,
    borderWidth: 2,
    marginRight: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  allChipText: {
    ...Typography.caption,
    fontWeight: '600',
  },
  sectionDate: {
    ...Typography.caption,
    color: Colors.gray500,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
    paddingHorizontal: Spacing.base,
  },
  listContent: {
    paddingHorizontal: Spacing.base,
    paddingBottom: Spacing.xxxl,
  },
});
