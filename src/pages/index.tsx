import { createRoute } from '@granite-js/react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ListRow, Top, Txt } from '@toss/tds-react-native';
import { adaptive } from '@toss/tds-colors';
import { Notice } from '../components/Notice';
import { Screen } from '../components/Screen';
import { brand, spacing } from '../theme';

export const Route = createRoute('/', {
  component: HomePage,
});

function HomePage() {
  const navigation = Route.useNavigation();

  const menu = [
    {
      emoji: '📞',
      title: '신고 방법',
      description: '가장 먼저 해야 할 4단계',
      onPress: () => navigation.navigate('/report'),
    },
    {
      emoji: '🏛',
      title: '반환지원제도',
      description: '예금보험공사 KDIC 안내',
      onPress: () => navigation.navigate('/relief'),
    },
    {
      emoji: '❓',
      title: '자주 묻는 질문',
      description: '6가지 핵심 질문과 답변',
      onPress: () => navigation.navigate('/faq'),
    },
    {
      emoji: '🔐',
      title: '개인정보 처리방침',
      description: '본 앱의 정보 수집·이용 안내',
      onPress: () => navigation.navigate('/privacy'),
    },
  ];

  return (
    <Screen>
      <Top
        upper={
          <Txt typography="t7" fontWeight="bold" color={brand.primary}>
            잘못 보냈어요?
          </Txt>
        }
        title={
          <Top.TitleParagraph size={22} color={adaptive.grey900}>
            당황하지 말고{'\n'}하나씩 따라해 보세요
          </Top.TitleParagraph>
        }
        subtitle2={
          <Top.SubtitleParagraph color={adaptive.grey600}>
            착오송금 신고 절차와 예금보험공사 반환지원제도 정보를 한 곳에 모았어요.
          </Top.SubtitleParagraph>
        }
      />

      <View style={styles.notice}>
        <Notice
          title="⚠️ 안내"
          description="본 앱은 정보 제공용이에요. 실제 신고와 반환 신청은 송금 은행 또는 예금보험공사를 통해 직접 진행해야 해요."
        />
      </View>

      <View style={styles.menu}>
        {menu.map((item) => (
          <ListRow
            key={item.title}
            withArrow
            onPress={item.onPress}
            left={
              <View style={styles.emojiBox}>
                <Txt typography="t4">{item.emoji}</Txt>
              </View>
            }
            contents={
              <ListRow.Texts type="2RowTypeA" top={item.title} bottom={item.description} />
            }
          />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  notice: {
    marginTop: spacing.xl,
    marginBottom: spacing.xxl,
  },
  menu: {
    marginHorizontal: -spacing.xl,
  },
  emojiBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: brand.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
