import React, { type PropsWithChildren } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { colors, radius, spacing } from '../theme';

interface CardProps {
  variant?: 'default' | 'soft' | 'warning';
  style?: ViewStyle;
}

export function Card({ children, variant = 'default', style }: PropsWithChildren<CardProps>) {
  const variantStyle =
    variant === 'soft'
      ? styles.soft
      : variant === 'warning'
        ? styles.warning
        : styles.default;
  return <View style={[styles.base, variantStyle, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.lg,
    padding: spacing.xl,
  },
  default: {
    backgroundColor: colors.surface,
  },
  soft: {
    backgroundColor: colors.primarySoft,
  },
  warning: {
    backgroundColor: colors.warningSoft,
    borderWidth: 1,
    borderColor: '#FFE8B0',
  },
});
