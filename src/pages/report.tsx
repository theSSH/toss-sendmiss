import { createRoute } from '@granite-js/react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ListHeader } from '@toss/tds-react-native';
import { adaptive } from '@toss/tds-colors';
import { Notice } from '../components/Notice';
import { Screen } from '../components/Screen';
import { StepItem } from '../components/StepItem';
import { reportSteps } from '../data/sendmiss';
import { spacing } from '../theme';

export const Route = createRoute('/report', {
  component: ReportPage,
});

function ReportPage() {
  return (
    <Screen>
      <ListHeader
        title={
          <ListHeader.TitleParagraph size={20} color={adaptive.grey900}>
            신고 방법
          </ListHeader.TitleParagraph>
        }
        upper={
          <ListHeader.DescriptionParagraph>
            아래 순서대로 진행하면 회수 가능성이 가장 높아요.
          </ListHeader.DescriptionParagraph>
        }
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

      <Notice
        variant="info"
        title="💡 빠른 회수의 핵심"
        description="착오송금은 시간이 생명이에요. 송금 직후 5분 안에 은행 콜센터에 연락하면 수취인이 돈을 인출하기 전에 회수될 가능성이 크게 높아져요."
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  steps: {
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
  },
});
