# sendmiss · 착오송금 - 잘못보냈어요

토스 앱 안에서 동작하는 **앱인토스(Apps in Toss) 미니앱**입니다.
잘못 송금한 사용자가 신고 절차와 예금보험공사(KDIC) 반환지원제도 정보를
빠르게 확인할 수 있도록 정리한 정보 안내 앱입니다.

> ⚠️ **본 앱은 정보 제공용입니다.** 실제 신고와 반환 신청은 송금 은행 또는
> 예금보험공사 홈페이지([kmrs.kdic.or.kr](https://kmrs.kdic.or.kr))를 통해
> 직접 진행해야 합니다.

## 기술 스택

- **Granite** (Toss의 React Native 마이크로서비스 프레임워크)
- **@apps-in-toss/framework** (앱인토스 SDK 플러그인)
- **@toss/tds-react-native** (TDS — 토스 디자인 시스템)
- TypeScript / React 19 / React Native 0.84

## 화면 구성

| 경로        | 설명                                     |
| ----------- | ---------------------------------------- |
| `/`         | 홈 — 면책 안내 + 메뉴 진입               |
| `/report`   | 신고 방법 4단계 + 빠른 회수 팁           |
| `/relief`   | 반환지원제도 안내 + 긴급 연락처          |
| `/faq`      | 자주 묻는 질문 6개 (펼침/접힘)           |
| `/privacy`  | 개인정보 처리방침 (10개 섹션)            |

UI는 모두 **TDS (`@toss/tds-react-native`)** 컴포넌트로 작성됐고
(Top, ListRow, ListHeader, Border, Txt 등), 데이터는 `src/data/sendmiss.ts`의
정적 더미 데이터로 시작합니다. 이후 KDIC API 또는 자체 백엔드 연동 시
동일 인터페이스로 교체할 수 있도록 설계했어요.

## 로컬 실행

```bash
npm install
npm run dev          # Granite dev 서버 실행
npm run typecheck    # 타입 체크
npm run lint         # 린트
npm run build        # .ait 번들 생성 (콘솔 업로드용)
```

## 미리보기 (3가지 경로)

Granite은 React Native 기반이라 **웹 미리보기는 지원하지 않아요.** 화면을 직접 보려면
다음 중 하나가 필요해요.

### 1. Android 폰 (Mac 필요 없음, 가장 빠름)

1. 폰 설정 → 보안 → "알 수 없는 앱 설치" 허용
2. [granite GitHub Releases](https://github.com/toss/granite/releases)에서
   `granite_android.zip` 다운로드 → 압축 해제 → APK를 폰으로 옮겨서 설치
3. PC에서 `npm run dev` 실행 → 콘솔에 표시되는 dev 서버 URL 확인
   (예: `http://192.168.x.x:8081`)
4. 폰의 Granite Test App 실행 → "Open Dev Server" → dev 서버 URL 입력

PC와 폰이 같은 Wi-Fi에 있어야 해요. 또는 USB 연결 후
`adb reverse tcp:8081 tcp:8081`로 USB 터널을 열 수 있어요.

### 2. iOS Simulator (Mac + Xcode 필요)

1. [granite GitHub Releases](https://github.com/toss/granite/releases)에서
   `granite_ios.zip` 다운로드 → 압축 해제
2. `.app` 파일을 실행 중인 iOS Simulator 창으로 드래그해 설치
3. `npm run dev` 실행 후 시뮬레이터에서 Granite Test App 열기 →
   "Open Dev Server" → 자동 연결 (localhost)

### 3. 콘솔 업로드 후 토스 앱에서 QR 테스트 (가장 실제와 가까움)

토스 콘솔에 앱을 등록하고 `.ait` 빌드를 업로드하면, 검토 요청 전에 **QR 코드 테스트
모드**로 실제 토스 앱 안에서 미리볼 수 있어요. 테스트 환경 도메인은
`https://<appName>.private-apps.tossmini.com` 으로 분리돼 있어 라이브와 안전하게
구분돼요. (검토 요청 버튼은 테스트 1회 이상 완료해야 활성화)

> **현 상태**: 콘솔에 아직 등록하지 않았으므로 옵션 3은 사용 불가. 가장 빠른 길은
> **옵션 1 (Android 폰)** 입니다.

## 프로젝트 구조

```
.
├── granite.config.ts        # 앱인토스 브랜드/플러그인 설정
├── index.ts                 # Granite 엔트리포인트
├── pages/                   # 라우팅용 thin re-export
│   ├── index.tsx            # → src/pages/index.tsx
│   ├── report.tsx
│   ├── relief.tsx
│   ├── faq.tsx
│   ├── privacy.tsx
│   └── _404.tsx
├── src/
│   ├── _app.tsx             # TDSProvider 로 감싼 마이크로서비스 엔트리
│   ├── theme.ts             # 브랜드 컬러 토큰
│   ├── components/          # Screen / Notice / StepItem
│   ├── data/sendmiss.ts     # 정적 더미 데이터 (개인정보 처리방침 포함)
│   ├── pages/               # 실제 화면 구현
│   └── router.gen.ts        # 자동 생성 라우터 타입
└── assets/icon.png          # 600x600 placeholder 로고 (브랜드 컬러 #3D8BFD)
```

## 브랜딩

`granite.config.ts`의 `appsInToss({ brand })` 값:

| 항목         | 값                                   |
| ------------ | ------------------------------------ |
| appName      | `sendmiss` (콘솔 등록 후 수정 불가)  |
| displayName  | `착오송금 - 잘못보냈어요`            |
| primaryColor | `#3D8BFD`                            |
| icon         | placeholder 사용 중 (배포 전 교체)   |
| scheme       | `intoss` → `intoss://sendmiss`       |

## 토스 콘솔 배포 체크리스트

1. **콘솔 가입 & 워크스페이스 생성** — https://apps-in-toss.toss.im
   - 만 19세 이상, 본인 명의 토스앱 필요
2. **사업자 등록 (선택)** — 토스로그인/광고/결제/프로모션을 쓸 경우 필수
   - 개인사업자(본인): 사업자 등록증
   - 법인(본인): 사업자 등록증 + 등기부등본(3개월 이내)
   - 영업일 1~2일 검수
3. **앱 등록 (`+등록하기`)**
   - 앱 로고: `assets/icon.png` 업로드 (600×600 PNG, 각진 정사각형)
   - 앱 이름(한글) / appName: `sendmiss`
   - 고객센터 정보(이메일/전화) 입력
   - 썸네일(1100×800), 부제, 상세 설명, 검색 키워드, 스크린샷
4. **`granite.config.ts`의 `icon` URL 업데이트** — 콘솔이 발급한 CDN URL로 교체
5. **번들 빌드 & 업로드** — `npm run build` → `.ait` 파일을 콘솔에 업로드
6. **검토 요청** — 운영/디자인/기능/보안 4단계 검수, 영업일 2~3일
7. **출시** — 승인 후 콘솔에서 `출시하기` 클릭 (즉시 전체 사용자에게 공개)

### 검수 시 주의사항 (착오송금 도메인 특수)

- 본 앱은 **정보 제공 앱**으로 자리매김 — 실제 송금/신고 처리를 하지 않음을
  홈 화면에서 명시(현재 면책 카드로 구현됨)
- KDIC/금융감독원/경찰청 등 외부 기관 안내는 정확한 정보만 제공
- 보이스피싱 사례는 별도 안내(112/1332)

## 다음 작업 후보

- [ ] TDS 컴포넌트(@toss/tds-react-native)로 카드/버튼/리스트 교체
- [ ] 콘솔 등록 후 실제 로고/CDN URL 반영
- [ ] KDIC 공개 통계(처리 건수, 평균 회수율 등) 연동
- [ ] 다국어(영문) 지원
- [ ] 사용자 피드백 수집 채널(채널톡 등) 연결
