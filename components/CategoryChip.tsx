// CategoryChip — Colored pill badge — Dark theme
import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '../constants/theme';
import { CATEGORIES, type Category } from '../utils/categories';

type CategoryChipProps = {
  category: Category;
  selected: boolean;
  onPress: () => void;
};

export default function CategoryChip({ category, selected, onPress }: CategoryChipProps) {
  const meta = CATEGORIES[category];

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        {
          backgroundColor: selected ? meta.color : Colors.surfaceLight,
          borderColor: selected ? meta.color : Colors.gray100,
          transform: [{ scale: selected ? 1.05 : 1 }],
        },
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${meta.label} category`}
      accessibilityState={{ selected }}
    >
      <Ionicons
        name={meta.icon}
        size={16}
        color={selected ? '#FFFFFF' : meta.color}
        style={styles.icon}
      />
      <Text
        style={[
          styles.label,
          { color: selected ? '#FFFFFF' : Colors.gray900 },
        ]}
      >
        {meta.label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.base,
    borderRadius: 24,
    borderWidth: 2,
    marginRight: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  icon: {
    marginRight: 6,
  },
  label: {
    ...Typography.caption,
    fontWeight: '600',
  },
});
