import { createRoute } from '@granite-js/react-native';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../components/Screen';
import { SectionHeading } from '../components/SectionHeading';
import { faqEntries, type FaqEntry } from '../data/sendmiss';
import { colors, radius, spacing, typography } from '../theme';

export const Route = createRoute('/faq', {
  component: FaqPage,
});

function FaqPage() {
  const [expandedId, setExpandedId] = useState<string | null>(faqEntries[0]?.id ?? null);

  return (
    <Screen>
      <SectionHeading
        title="자주 묻는 질문"
        subtitle="궁금한 항목을 눌러 답변을 확인해 보세요."
        spacingTop={0}
      />

      <View style={styles.list}>
        {faqEntries.map((entry) => (
          <FaqItem
            key={entry.id}
            entry={entry}
            expanded={expandedId === entry.id}
            onToggle={() => setExpandedId(expandedId === entry.id ? null : entry.id)}
          />
        ))}
      </View>
    </Screen>
  );
}

interface FaqItemProps {
  entry: FaqEntry;
  expanded: boolean;
  onToggle: () => void;
}

function FaqItem({ entry, expanded, onToggle }: FaqItemProps) {
  return (
    <Pressable
      onPress={onToggle}
      style={({ pressed }) => [styles.item, pressed && styles.itemPressed]}
      accessibilityRole="button"
      accessibilityState={{ expanded }}
    >
      <View style={styles.questionRow}>
        <Text style={styles.question}>{entry.question}</Text>
        <Text style={[styles.chevron, expanded && styles.chevronExpanded]}>›</Text>
      </View>
      {expanded ? <Text style={styles.answer}>{entry.answer}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.md,
  },
  item: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.divider,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    marginBottom: spacing.md,
    backgroundColor: colors.background,
  },
  itemPressed: {
    backgroundColor: colors.surfaceAlt,
  },
  questionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  question: {
    ...typography.subtitle,
    color: colors.textPrimary,
    flex: 1,
    marginRight: spacing.md,
  },
  chevron: {
    fontSize: 22,
    color: colors.textTertiary,
    transform: [{ rotate: '90deg' }],
  },
  chevronExpanded: {
    transform: [{ rotate: '-90deg' }],
    color: colors.primary,
  },
  answer: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.md,
  },
});
