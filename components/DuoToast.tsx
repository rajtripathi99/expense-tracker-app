// DuoToast — Duolingo-style toast notification from top
import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing } from '../constants/theme';

type DuoToastProps = {
  visible: boolean;
  message: string;
  variant?: 'success' | 'error' | 'info';
  duration?: number;
  onHide?: () => void;
};

const VARIANT_CONFIG = {
  success: {
    bg: Colors.success,
    shadow: Colors.successDark,
    icon: 'checkmark-circle' as const,
  },
  error: {
    bg: Colors.danger,
    shadow: Colors.dangerDark,
    icon: 'alert-circle' as const,
  },
  info: {
    bg: Colors.primary,
    shadow: Colors.primaryDark,
    icon: 'information-circle' as const,
  },
};

export default function DuoToast({
  visible,
  message,
  variant = 'success',
  duration = 1500,
  onHide,
}: DuoToastProps) {
  const insets = useSafeAreaInsets();
  const translateY = useRef(new Animated.Value(-120)).current;
  const config = VARIANT_CONFIG[variant];

  useEffect(() => {
    if (visible) {
      // Slide in
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        tension: 80,
        friction: 10,
      }).start();

      // Auto-hide
      const timer = setTimeout(() => {
        Animated.timing(translateY, {
          toValue: -120,
          duration: 250,
          useNativeDriver: true,
        }).start(() => {
          onHide?.();
        });
      }, duration);

      return () => clearTimeout(timer);
    } else {
      translateY.setValue(-120);
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.wrapper,
        { paddingTop: insets.top + Spacing.sm, transform: [{ translateY }] },
      ]}
    >
      {/* Outer shadow layer — same Duolingo 3D trick as buttons */}
      <View style={[styles.outerWrap, { backgroundColor: config.shadow }]}>
        <View style={[styles.inner, { backgroundColor: config.bg }]}>
          <Ionicons name={config.icon} size={24} color="#FFFFFF" />
          <Text style={styles.text}>{message}</Text>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    paddingHorizontal: Spacing.base,
  },
  outerWrap: {
    borderRadius: 16,
    overflow: 'hidden',
    paddingBottom: 4,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: Spacing.base,
  },
  text: {
    ...Typography.button,
    color: '#FFFFFF',
    marginLeft: Spacing.md,
    flex: 1,
  },
});
