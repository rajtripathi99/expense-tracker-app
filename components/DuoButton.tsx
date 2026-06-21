// DuoButton — Duolingo-style 3D push button with curved shadow
// The trick: an outer View with the shadow color + same borderRadius sits behind,
// and the inner Pressable moves down on press to "squish" into the shadow.
import React, { useState } from 'react';
import { View, Pressable, Text, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing } from '../constants/theme';

type DuoButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'danger' | 'ghost';
  fullWidth?: boolean;
  disabled?: boolean;
};

const VARIANT_STYLES = {
  primary: {
    bg: Colors.primary,
    shadow: Colors.primaryDark,
    text: '#FFFFFF',
  },
  danger: {
    bg: Colors.danger,
    shadow: Colors.dangerDark,
    text: '#FFFFFF',
  },
  ghost: {
    bg: Colors.surfaceLight,
    shadow: Colors.gray100,
    text: Colors.gray900,
  },
};

const SHADOW_HEIGHT = 4;

export default function DuoButton({
  label,
  onPress,
  variant = 'primary',
  fullWidth = false,
  disabled = false,
}: DuoButtonProps) {
  const [pressed, setPressed] = useState(false);
  const v = VARIANT_STYLES[variant];

  return (
    <View
      style={[
        styles.outerWrap,
        { backgroundColor: v.shadow, opacity: disabled ? 0.5 : 1 },
        fullWidth && styles.fullWidth,
      ]}
    >
      <Pressable
        onPressIn={() => !disabled && setPressed(true)}
        onPressOut={() => setPressed(false)}
        onPress={() => !disabled && onPress()}
        style={[
          styles.button,
          {
            backgroundColor: v.bg,
            marginBottom: pressed ? 0 : SHADOW_HEIGHT,
            marginTop: pressed ? SHADOW_HEIGHT : 0,
          },
        ]}
        accessibilityRole="button"
        accessibilityLabel={label}
      >
        <Text style={[styles.text, { color: v.text }]}>{label}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  outerWrap: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  fullWidth: {
    width: '100%',
  },
  button: {
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    ...Typography.button,
    textAlign: 'center',
  },
});
