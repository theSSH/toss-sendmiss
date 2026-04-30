import { createRoute } from '@granite-js/react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from '../components/Card';
import { Screen } from '../components/Screen';
import { SectionHeading } from '../components/SectionHeading';
import { StepItem } from '../components/StepItem';
import { reportSteps } from '../data/sendmiss';
import { colors, spacing, typography } from '../theme';

export const Route = createRoute('/report', {
  component: ReportPage,
});

function ReportPage() {
  return (
    <Screen>
      <SectionHeading
        title="신고 방법"
        subtitle="아래 순서대로 진행하면 회수 가능성이 가장 높아요."
        spacingTop={0}
      />

      <View style={styles.steps}>
        {reportSteps.map((step, idx) => (
          <StepItem
            key={step.index}
            index={step.index}
            title={step.title}
            description={step.description}
            isLast={idx === reportSteps.length - 1}
          />
        ))}
      </View>

      <Card variant="soft" style={styles.tip}>
        <Text style={styles.tipTitle}>💡 빠른 회수의 핵심</Text>
        <Text style={styles.tipBody}>
          착오송금은 시간이 생명이에요. 송금 직후 5분 안에 은행 콜센터에 연락하면 수취인이 돈을 인출하기
          전에 회수될 가능성이 크게 높아져요.
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  steps: {
    marginBottom: spacing.xl,
  },
  tip: {
    marginTop: spacing.lg,
  },
  tipTitle: {
    ...typography.subtitle,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  tipBody: {
    ...typography.body,
    color: colors.textSecondary,
  },
});
