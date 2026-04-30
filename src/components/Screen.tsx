import React, { type PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { adaptive } from '@toss/tds-colors';
import { spacing } from '../theme';

interface ScreenProps {
  scrollable?: boolean;
}

export function Screen({ children, scrollable = true }: PropsWithChildren<ScreenProps>) {
  if (scrollable) {
    return (
      <ScrollView
        style={styles.root}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    );
  }
  return <View style={[styles.root, styles.scrollContent]}>{children}</View>;
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: adaptive.background,
  },
  scrollContent: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxxl,
  },
});
