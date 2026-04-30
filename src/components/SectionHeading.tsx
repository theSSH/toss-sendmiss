import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  spacingTop?: number;
}

export function SectionHeading({ title, subtitle, spacingTop = spacing.xxl }: SectionHeadingProps) {
  return (
    <View style={[styles.wrap, { marginTop: spacingTop }]}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.title,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: 4,
  },
});
