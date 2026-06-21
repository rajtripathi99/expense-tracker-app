// Add / Edit Expense Screen — Dark theme
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Pressable,
  Platform,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import DateTimePicker, { type DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, CardStyle } from '../constants/theme';
import { useExpenses } from '../context/ExpenseContext';
import { CATEGORY_LIST, type Category } from '../utils/categories';
import { formatDate, getToday } from '../utils/formatters';
import CategoryChip from '../components/CategoryChip';
import DuoButton from '../components/DuoButton';
import DuoToast from '../components/DuoToast';

export default function AddExpenseScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ id?: string }>();
  const { addExpense, updateExpense, deleteExpense, getExpenseById } = useExpenses();

  const isEditing = !!params.id;
  const existingExpense = isEditing ? getExpenseById(params.id!) : undefined;

  const [amount, setAmount] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>('food');
  const [date, setDate] = useState(getToday());
  const [note, setNote] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    if (existingExpense) {
      setAmount(existingExpense.amount.toString());
      setTitle(existingExpense.title);
      setCategory(existingExpense.category);
      setDate(existingExpense.date);
      setNote(existingExpense.note || '');
    }
  }, [existingExpense]);

  const handleSave = async () => {
    const parsedAmount = parseFloat(amount);
    if (!title.trim()) {
      Alert.alert('Missing Title', 'Please enter a title for the expense.');
      return;
    }
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid amount greater than 0.');
      return;
    }

    const data = {
      title: title.trim(),
      amount: parsedAmount,
      category,
      date,
      note: note.trim() || undefined,
    };

    if (isEditing && params.id) {
      await updateExpense(params.id, data);
    } else {
      await addExpense(data);
    }

    setShowToast(true);
  };

  const handleDelete = async () => {
    if (params.id) {
      await deleteExpense(params.id);
      router.back();
    }
  };

  const onDateChange = (_event: DateTimePickerEvent, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      const y = selectedDate.getFullYear();
      const m = String(selectedDate.getMonth() + 1).padStart(2, '0');
      const d = String(selectedDate.getDate()).padStart(2, '0');
      setDate(`${y}-${m}-${d}`);
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.gray900} />
        </Pressable>
        <Text style={styles.headerTitle}>
          {isEditing ? 'Edit Expense' : 'Add Expense'}
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Amount */}
        <Text style={styles.fieldLabel}>Amount</Text>
        <View style={styles.inputContainer}>
          <Text style={styles.currencySymbol}>₹</Text>
          <TextInput
            style={styles.amountInput}
            value={amount}
            onChangeText={setAmount}
            placeholder="0"
            placeholderTextColor={Colors.gray300}
            keyboardType="decimal-pad"
            accessibilityLabel="Expense amount"
          />
        </View>

        {/* Title */}
        <Text style={styles.fieldLabel}>Title</Text>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            value={title}
            onChangeText={setTitle}
            placeholder="e.g. Lunch"
            placeholderTextColor={Colors.gray300}
            accessibilityLabel="Expense title"
          />
        </View>

        {/* Category */}
        <Text style={styles.fieldLabel}>Category</Text>
        <View style={styles.chipContainer}>
          {CATEGORY_LIST.map(cat => (
            <CategoryChip
              key={cat}
              category={cat}
              selected={category === cat}
              onPress={() => setCategory(cat)}
            />
          ))}
        </View>

        {/* Date */}
        <Text style={styles.fieldLabel}>Date</Text>
        <Pressable
          style={styles.inputContainer}
          onPress={() => setShowDatePicker(true)}
        >
          <Ionicons name="calendar-outline" size={20} color={Colors.primary} style={{ marginRight: Spacing.sm }} />
          <Text style={styles.dateText}>{formatDate(date)}</Text>
        </Pressable>

        {showDatePicker && (
          <DateTimePicker
            value={new Date(date + 'T00:00:00')}
            mode="date"
            display="default"
            onChange={onDateChange}
          />
        )}

        {/* Note */}
        <Text style={styles.fieldLabel}>Note (optional)</Text>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            value={note}
            onChangeText={setNote}
            placeholder="e.g. Biryani at Zain's"
            placeholderTextColor={Colors.gray300}
            multiline
            accessibilityLabel="Expense note"
          />
        </View>

        {/* Save Button */}
        <View style={styles.buttonArea}>
          <DuoButton
            label={isEditing ? 'Update Expense' : 'Save Expense'}
            onPress={handleSave}
            fullWidth
          />

          {isEditing && (
            <View style={{ marginTop: Spacing.base }}>
              {showDeleteConfirm ? (
                <View>
                  <Text style={styles.deleteConfirmText}>Are you sure you want to delete this expense?</Text>
                  <View style={styles.deleteConfirmRow}>
                    <View style={{ flex: 1, marginRight: Spacing.sm }}>
                      <DuoButton
                        label="Yes, Delete"
                        onPress={handleDelete}
                        variant="danger"
                        fullWidth
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <DuoButton
                        label="Cancel"
                        onPress={() => setShowDeleteConfirm(false)}
                        variant="ghost"
                        fullWidth
                      />
                    </View>
                  </View>
                </View>
              ) : (
                <DuoButton
                  label="Delete Expense"
                  onPress={() => setShowDeleteConfirm(true)}
                  variant="danger"
                  fullWidth
                />
              )}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Success Toast */}
      <DuoToast
        visible={showToast}
        message={isEditing ? 'Expense updated! ✅' : 'Expense saved! 💰'}
        variant="success"
        onHide={() => {
          setShowToast(false);
          router.back();
        }}
      />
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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.base,
    paddingBottom: Spacing.xxxl,
  },
  fieldLabel: {
    ...Typography.caption,
    color: Colors.gray500,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.sm,
    marginTop: Spacing.lg,
  },
  inputContainer: {
    ...CardStyle,
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.base,
  },
  currencySymbol: {
    ...Typography.heading,
    color: Colors.primary,
    marginRight: Spacing.sm,
  },
  amountInput: {
    flex: 1,
    ...Typography.display,
    color: Colors.gray900,
    padding: 0,
  },
  textInput: {
    flex: 1,
    ...Typography.body,
    color: Colors.gray900,
    padding: 0,
  },
  dateText: {
    ...Typography.body,
    color: Colors.gray900,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  buttonArea: {
    marginTop: Spacing.xxl,
  },

  deleteConfirmText: {
    ...Typography.body,
    color: Colors.gray900,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  deleteConfirmRow: {
    flexDirection: 'row',
  },
});
