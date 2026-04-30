import { createRoute } from '@granite-js/react-native';
import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Border, ListHeader, Txt } from '@toss/tds-react-native';
import { adaptive } from '@toss/tds-colors';
import { Screen } from '../components/Screen';
import { faqEntries, type FaqEntry } from '../data/sendmiss';
import { brand, radius, spacing } from '../theme';

export const Route = createRoute('/faq', {
  component: FaqPage,
});

function FaqPage() {
  const [expandedId, setExpandedId] = useState<string | null>(faqEntries[0]?.id ?? null);

  return (
    <Screen>
      <ListHeader
        title={
          <ListHeader.TitleParagraph size={20} color={adaptive.grey900}>
            자주 묻는 질문
          </ListHeader.TitleParagraph>
        }
        upper={
          <ListHeader.DescriptionParagraph>
            궁금한 항목을 눌러 답변을 확인해 보세요.
          </ListHeader.DescriptionParagraph>
        }
      />

      <View style={styles.list}>
        {faqEntries.map((entry, idx) => (
          <View key={entry.id}>
            <FaqItem
              entry={entry}
              expanded={expandedId === entry.id}
              onToggle={() => setExpandedId(expandedId === entry.id ? null : entry.id)}
            />
            {idx < faqEntries.length - 1 ? <Border type="full" /> : null}
          </View>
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
        <Txt typography="t5" fontWeight="bold" color={adaptive.grey900} style={styles.question}>
          {entry.question}
        </Txt>
        <Txt
          typography="t4"
          color={expanded ? brand.primary : adaptive.grey500}
          style={styles.chevron}
        >
          {expanded ? '−' : '+'}
        </Txt>
      </View>
      {expanded ? (
        <Txt typography="t7" color={adaptive.grey700} style={styles.answer}>
          {entry.answer}
        </Txt>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  list: {
    marginTop: spacing.lg,
    backgroundColor: adaptive.greyBackground,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
  },
  item: {
    paddingVertical: spacing.lg,
  },
  itemPressed: {
    opacity: 0.7,
  },
  questionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  question: {
    flex: 1,
    marginRight: spacing.md,
  },
  chevron: {
    width: 22,
    textAlign: 'center',
  },
  answer: {
    marginTop: spacing.md,
  },
});
