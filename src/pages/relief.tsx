import { createRoute } from '@granite-js/react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Border, ListHeader, ListRow, Txt } from '@toss/tds-react-native';
import { adaptive } from '@toss/tds-colors';
import { Screen } from '../components/Screen';
import { emergencyContacts, reliefSections } from '../data/sendmiss';
import { brand, radius, spacing } from '../theme';

export const Route = createRoute('/relief', {
  component: ReliefPage,
});

function ReliefPage() {
  return (
    <Screen>
      <ListHeader
        title={
          <ListHeader.TitleParagraph size={20} color={adaptive.grey900}>
            반환지원제도
          </ListHeader.TitleParagraph>
        }
        upper={
          <ListHeader.DescriptionParagraph>
            예금보험공사(KDIC)가 잘못 보낸 돈의 회수를 도와주는 제도예요.
          </ListHeader.DescriptionParagraph>
        }
      />

      <View style={styles.list}>
        {reliefSections.map((section) => (
          <View key={section.heading} style={styles.section}>
            <Txt typography="t5" fontWeight="bold" color={adaptive.grey900} style={styles.sectionTitle}>
              {section.heading}
            </Txt>
            <Txt typography="t7" color={adaptive.grey700}>
              {section.body}
            </Txt>
          </View>
        ))}
      </View>

      <View style={styles.contactsHeader}>
        <ListHeader
          title={
            <ListHeader.TitleParagraph size={17} color={adaptive.grey900}>
              긴급 연락처
            </ListHeader.TitleParagraph>
          }
        />
      </View>

      <View style={styles.contacts}>
        {emergencyContacts.map((contact, idx) => (
          <View key={contact.label}>
            <ListRow
              contents={<ListRow.Texts type="1RowTypeA" top={contact.label} />}
              right={
                <Txt typography="t5" fontWeight="bold" color={brand.primary}>
                  {contact.value}
                </Txt>
              }
            />
            {idx < emergencyContacts.length - 1 ? <Border type="full" /> : null}
          </View>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    marginTop: spacing.lg,
  },
  section: {
    backgroundColor: adaptive.greyBackground,
    borderRadius: radius.lg,
    padding: spacing.xl,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    marginBottom: spacing.xs,
  },
  contactsHeader: {
    marginTop: spacing.xl,
  },
  contacts: {
    backgroundColor: adaptive.greyBackground,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.sm,
    marginHorizontal: -spacing.sm,
  },
});
