// Root layout — wraps all screens with ExpenseProvider — PRD Section 4.3
import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ExpenseProvider } from '../context/ExpenseContext';
import { Colors } from '../constants/theme';

export default function RootLayout() {
  return (
    <ExpenseProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.background },
          animation: 'slide_from_right',
        }}
      />
    </ExpenseProvider>
  );
}
