export interface ReportStep {
  index: number;
  title: string;
  description: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface ReliefSection {
  heading: string;
  body: string;
}

export const reportSteps: ReportStep[] = [
  {
    index: 1,
    title: '송금한 은행 콜센터에 즉시 연락하기',
    description:
      '이체한 은행 고객센터로 바로 전화해 "착오송금 반환 신청"을 접수하세요. 빠를수록 수취인의 출금 전에 회수될 가능성이 높아져요.',
  },
  {
    index: 2,
    title: '수취인의 자진 반환 의사 확인',
    description:
      '은행이 수취인에게 연락해 반환 의사를 확인합니다. 동의하면 보통 영업일 기준 1~2일 내에 환수돼요.',
  },
  {
    index: 3,
    title: '수취인이 거부할 경우 예금보험공사에 신청',
    description:
      '자진 반환이 안 되면 예금보험공사의 "착오송금 반환지원제도"를 신청할 수 있어요. 5만원 이상 5천만원 이하의 송금이 대상이에요.',
  },
  {
    index: 4,
    title: '필요 서류와 증빙 준비하기',
    description:
      '거래내역서, 통장 사본, 신분증 등을 준비해두면 신청이 빠르게 진행됩니다. 송금 후 1년 이내에 신청해야 해요.',
  },
];

export const reliefSections: ReliefSection[] = [
  {
    heading: '제도 개요',
    body:
      '예금보험공사가 운영하는 제도로, 착오로 송금된 돈을 수취인이 자진 반환하지 않을 때 공사가 대신 회수해 주는 제도예요. 2021년 7월부터 시행됐어요.',
  },
  {
    heading: '신청 자격',
    body:
      '5만원 이상 5천만원 이하의 송금이 대상이에요. 송금일로부터 1년 이내에 신청해야 하며, 보이스피싱·사기 사건은 대상에서 제외됩니다.',
  },
  {
    heading: '신청 절차',
    body:
      '먼저 송금 은행에서 자진 반환을 시도하고, 실패한 경우 예금보험공사 홈페이지(kmrs.kdic.or.kr) 또는 본사 방문을 통해 신청할 수 있어요.',
  },
  {
    heading: '비용 안내',
    body:
      '회수에 들어간 비용(우편료, 지급 명령 비용 등)은 회수금에서 차감돼요. 평균적으로 회수금의 약 4~10% 수준이에요.',
  },
  {
    heading: '처리 기간',
    body:
      '평균 약 1~2개월 정도 걸려요. 수취인이 협조적이면 더 짧아질 수 있고, 법적 절차가 필요하면 더 길어질 수 있어요.',
  },
];

export const faqEntries: FaqEntry[] = [
  {
    id: 'faq-1',
    question: '송금하자마자 알아챘는데 취소할 수 있나요?',
    answer:
      '계좌이체 후에는 즉시 취소가 어렵습니다. 가장 먼저 송금 은행 고객센터에 전화해 "착오송금 반환"을 신청하세요. 빠르면 수취인 출금 전에 회수될 수 있어요.',
  },
  {
    id: 'faq-2',
    question: '수취인이 연락을 받지 않으면 어떻게 하나요?',
    answer:
      '은행을 통한 자진 반환이 어려우면, 예금보험공사의 착오송금 반환지원제도를 신청할 수 있어요. 공사가 수취인에게 직접 연락하고 필요 시 법적 절차도 대행합니다.',
  },
  {
    id: 'faq-3',
    question: '얼마까지 반환받을 수 있나요?',
    answer:
      '5만원 이상 5천만원 이하의 송금이 제도 대상이에요. 그 외 금액이거나 1년이 지난 송금은 민사소송 등 별도 절차를 검토해야 합니다.',
  },
  {
    id: 'faq-4',
    question: '비용은 누가 부담하나요?',
    answer:
      '회수에 든 우편료, 지급명령 비용 등은 회수된 금액에서 차감돼요. 사전에 별도로 부담해야 하는 비용은 없어요.',
  },
  {
    id: 'faq-5',
    question: '보이스피싱으로 송금한 돈도 신청할 수 있나요?',
    answer:
      '아니요. 보이스피싱·사기 등 범죄 관련 송금은 제도 대상이 아닙니다. 즉시 112(경찰)와 1332(금감원)에 신고하고, 송금 은행에 지급 정지를 요청하세요.',
  },
  {
    id: 'faq-6',
    question: '신청은 어디에서 하나요?',
    answer:
      '예금보험공사 착오송금반환지원 사이트(kmrs.kdic.or.kr) 또는 KDIC 본사 방문을 통해 신청할 수 있어요. 본 앱은 정보 안내용이며, 실제 신청은 공사 홈페이지를 통해 진행해야 해요.',
  },
];

export const emergencyContacts = [
  { label: '예금보험공사 (착오송금반환지원)', value: '1588-0037' },
  { label: '금융감독원 (보이스피싱·사기)', value: '1332' },
  { label: '경찰청 (긴급신고)', value: '112' },
];
