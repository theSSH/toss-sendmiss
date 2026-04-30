import { createRoute } from '@granite-js/react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from '../components/Card';
import { MenuRow } from '../components/MenuRow';
import { Screen } from '../components/Screen';
import { colors, spacing, typography } from '../theme';

export const Route = createRoute('/', {
  component: HomePage,
});

function HomePage() {
  const navigation = Route.useNavigation();

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>잘못 보냈어요?</Text>
        <Text style={styles.title}>당황하지 말고{'\n'}하나씩 따라해 보세요</Text>
        <Text style={styles.subtitle}>
          착오송금 신고 절차와 예금보험공사 반환지원제도 정보를 한 곳에 모았어요.
        </Text>
      </View>

      <Card variant="warning" style={styles.disclaimer}>
        <Text style={styles.disclaimerTitle}>⚠️ 안내</Text>
        <Text style={styles.disclaimerBody}>
          본 앱은 정보 제공용이에요. 실제 신고와 반환 신청은 송금 은행 또는 예금보험공사를 통해 직접
          진행해야 해요.
        </Text>
      </Card>

      <View style={styles.menu}>
        <MenuRow
          emoji="📞"
          title="신고 방법"
          description="가장 먼저 해야 할 4단계"
          onPress={() => navigation.navigate('/report')}
        />
        <MenuRow
          emoji="🏛"
          title="반환지원제도"
          description="예금보험공사 KDIC 안내"
          onPress={() => navigation.navigate('/relief')}
        />
        <MenuRow
          emoji="❓"
          title="자주 묻는 질문"
          description="6가지 핵심 질문과 답변"
          onPress={() => navigation.navigate('/faq')}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: spacing.xl,
  },
  eyebrow: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.display,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.md,
  },
  disclaimer: {
    marginBottom: spacing.xxl,
  },
  disclaimerTitle: {
    ...typography.subtitle,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  disclaimerBody: {
    ...typography.body,
    color: colors.textSecondary,
  },
  menu: {
    marginTop: spacing.xs,
  },
});
