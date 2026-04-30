import { createRoute } from '@granite-js/react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ListHeader, Txt } from '@toss/tds-react-native';
import { adaptive } from '@toss/tds-colors';
import { Screen } from '../components/Screen';
import { privacyPolicy } from '../data/sendmiss';
import { radius, spacing } from '../theme';

export const Route = createRoute('/privacy', {
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <Screen>
      <ListHeader
        title={
          <ListHeader.TitleParagraph size={20} color={adaptive.grey900}>
            개인정보 처리방침
          </ListHeader.TitleParagraph>
        }
        upper={
          <ListHeader.DescriptionParagraph>
            {`${privacyPolicy.serviceName}\n시행일: ${privacyPolicy.effectiveDate}`}
          </ListHeader.DescriptionParagraph>
        }
      />

      <View style={styles.preamble}>
        <Txt typography="t7" color={adaptive.grey700}>
          본 처리방침은 「개인정보 보호법」 제30조에 따라 정보주체의 개인정보를 보호하고 관련 고충을
          신속하게 처리하기 위해 수립·공개합니다. 본 서비스는 개인 식별 정보를 수집하지 않는 정보 안내
          미니앱이며, 운영을 위해 처리되는 비식별 정보의 항목과 목적은 아래와 같습니다.
        </Txt>
      </View>

      <View style={styles.sections}>
        {privacyPolicy.sections.map((section) => (
          <View key={section.heading} style={styles.section}>
            <Txt typography="t5" fontWeight="bold" color={adaptive.grey900} style={styles.heading}>
              {section.heading}
            </Txt>
            <Txt typography="t7" color={adaptive.grey700}>
              {section.body}
            </Txt>
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <Txt typography="t7" color={adaptive.grey600}>
          {`문의: ${privacyPolicy.contactEmail}`}
        </Txt>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  preamble: {
    marginTop: spacing.lg,
    padding: spacing.xl,
    borderRadius: radius.lg,
    backgroundColor: adaptive.greyBackground,
  },
  sections: {
    marginTop: spacing.xl,
  },
  section: {
    marginBottom: spacing.xxl,
  },
  heading: {
    marginBottom: spacing.sm,
  },
  footer: {
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: adaptive.hairlineBorder,
  },
});
