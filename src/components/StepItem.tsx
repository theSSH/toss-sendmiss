import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';

interface StepItemProps {
  index: number;
  title: string;
  description: string;
  isLast?: boolean;
}

export function StepItem({ index, title, description, isLast = false }: StepItemProps) {
  return (
    <View style={styles.row}>
      <View style={styles.indicatorColumn}>
        <View style={styles.bullet}>
          <Text style={styles.bulletText}>{index}</Text>
        </View>
        {!isLast && <View style={styles.line} />}
      </View>
      <View style={[styles.content, isLast && styles.lastContent]}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
  indicatorColumn: {
    alignItems: 'center',
    marginRight: spacing.lg,
  },
  bullet: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bulletText: {
    color: colors.textOnPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: colors.divider,
    marginVertical: spacing.xs,
  },
  content: {
    flex: 1,
    paddingBottom: spacing.xl,
  },
  lastContent: {
    paddingBottom: 0,
  },
  title: {
    ...typography.subtitle,
    color: colors.textPrimary,
    marginBottom: 4,
    marginTop: 2,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
  },
});
