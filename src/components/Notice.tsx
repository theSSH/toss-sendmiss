import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Txt } from '@toss/tds-react-native';
import { adaptive } from '@toss/tds-colors';
import { brand, radius, spacing } from '../theme';

interface NoticeProps {
  title: string;
  description: string;
  variant?: 'warning' | 'info';
}

export function Notice({ title, description, variant = 'warning' }: NoticeProps) {
  const isWarning = variant === 'warning';
  return (
    <View
      style={[
        styles.root,
        {
          backgroundColor: isWarning ? brand.warningSoft : brand.primarySoft,
          borderColor: isWarning ? brand.warningBorder : brand.primary,
        },
      ]}
    >
      <Txt typography="t6" fontWeight="bold" color={adaptive.grey900} style={styles.title}>
        {title}
      </Txt>
      <Txt typography="t7" color={adaptive.grey700}>
        {description}
      </Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    borderRadius: radius.lg,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    borderWidth: 1,
  },
  title: {
    marginBottom: spacing.xs,
  },
});
