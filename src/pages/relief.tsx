import { createRoute } from '@granite-js/react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from '../components/Card';
import { Screen } from '../components/Screen';
import { SectionHeading } from '../components/SectionHeading';
import { emergencyContacts, reliefSections } from '../data/sendmiss';
import { colors, radius, spacing, typography } from '../theme';

export const Route = createRoute('/relief', {
  component: ReliefPage,
});

function ReliefPage() {
  return (
    <Screen>
      <SectionHeading
        title="반환지원제도"
        subtitle="예금보험공사(KDIC)가 잘못 보낸 돈의 회수를 도와주는 제도예요."
        spacingTop={0}
      />

      <View style={styles.list}>
        {reliefSections.map((section) => (
          <Card key={section.heading} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.heading}</Text>
            <Text style={styles.sectionBody}>{section.body}</Text>
          </Card>
        ))}
      </View>

      <SectionHeading title="긴급 연락처" />
      <View style={styles.contacts}>
        {emergencyContacts.map((contact) => (
          <View key={contact.label} style={styles.contactRow}>
            <Text style={styles.contactLabel}>{contact.label}</Text>
            <Text style={styles.contactValue}>{contact.value}</Text>
          </View>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.md,
  },
  section: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.subtitle,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  sectionBody: {
    ...typography.body,
    color: colors.textSecondary,
  },
  contacts: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  contactRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.divider,
  },
  contactLabel: {
    ...typography.body,
    color: colors.textSecondary,
    flex: 1,
    marginRight: spacing.md,
  },
  contactValue: {
    ...typography.subtitle,
    color: colors.primary,
  },
});
