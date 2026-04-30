import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Txt } from '@toss/tds-react-native';
import { adaptive } from '@toss/tds-colors';
import { brand, spacing } from '../theme';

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
          <Txt typography="t7" fontWeight="bold" color="#FFFFFF">
            {String(index)}
          </Txt>
        </View>
        {!isLast && <View style={styles.line} />}
      </View>
      <View style={[styles.content, isLast && styles.lastContent]}>
        <Txt typography="t5" fontWeight="bold" color={adaptive.grey900} style={styles.title}>
          {title}
        </Txt>
        <Txt typography="t7" color={adaptive.grey700}>
          {description}
        </Txt>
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
    backgroundColor: brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: adaptive.hairlineBorder,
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
    marginBottom: 4,
    marginTop: 2,
  },
});
