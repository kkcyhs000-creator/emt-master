import { Question, Subject, Level } from "@/types";

export const questions: Question[] = [
  // ─── 해부생리 ───
  {
    id: "ana-001",
    subject: Subject.ANATOMY,
    level: [Level.LEVEL_1, Level.LEVEL_2],
    question: "성인의 정상 심박수 범위로 옳은 것은?",
    options: ["40~60회/분", "60~100회/분", "100~120회/분", "120~160회/분"],
    answer: 1,
    explanation:
      "성인 정상 심박수는 60~100회/분이다. 60회 미만은 서맥, 100회 초과는 빈맥으로 분류한다.",
  },
  {
    id: "ana-002",
    subject: Subject.ANATOMY,
    level: [Level.LEVEL_1, Level.LEVEL_2],
    question: "호흡 시 횡격막이 수축할 때 일어나는 변화는?",
    options: [
      "흉강 용적 감소",
      "흉강 내압 증가",
      "흉강 용적 증가",
      "폐 내압 증가",
    ],
    answer: 2,
    explanation:
      "횡격막 수축 시 횡격막이 아래로 이동하여 흉강 용적이 증가하고, 흉강 내압이 감소하여 공기가 폐로 유입된다(흡기).",
  },
  {
    id: "ana-003",
    subject: Subject.ANATOMY,
    level: [Level.LEVEL_1, Level.LEVEL_2],
    question: "혈액의 구성 성분 중 산소를 운반하는 주요 세포는?",
    options: ["혈소판", "백혈구", "적혈구", "혈장 단백질"],
    answer: 2,
    explanation:
      "적혈구 내 헤모글로빈이 산소와 결합하여 전신에 산소를 운반한다. 성인 혈중 헤모글로빈 정상치는 남성 14~18g/dL, 여성 12~16g/dL이다.",
  },

  // ─── 심전도 ───
  {
    id: "ecg-001",
    subject: Subject.ECG,
    level: [Level.LEVEL_1],
    question: "심전도에서 심실 탈분극을 나타내는 파형은?",
    options: ["P파", "QRS파", "T파", "U파"],
    answer: 1,
    explanation:
      "QRS파는 심실 탈분극을 나타내며 정상 폭은 0.12초 미만이다. P파는 심방 탈분극, T파는 심실 재분극을 나타낸다.",
  },
  {
    id: "ecg-002",
    subject: Subject.ECG,
    level: [Level.LEVEL_1],
    question: "심실세동(VF) 심전도의 특징으로 옳은 것은?",
    options: [
      "규칙적인 넓은 QRS파",
      "불규칙하고 혼돈된 파형, 식별 가능한 QRS파 없음",
      "P파 없이 규칙적인 좁은 QRS파",
      "톱날 모양의 규칙적인 파형",
    ],
    answer: 1,
    explanation:
      "심실세동은 심실이 무질서하게 세동하는 상태로 불규칙하고 혼돈된 파형을 보이며 정상적인 QRS파를 식별할 수 없다. 즉각적인 제세동이 필요하다.",
  },
  {
    id: "ecg-003",
    subject: Subject.ECG,
    level: [Level.LEVEL_1],
    question: "정상 PR 간격으로 옳은 것은?",
    options: [
      "0.04~0.08초",
      "0.12~0.20초",
      "0.20~0.40초",
      "0.40~0.60초",
    ],
    answer: 1,
    explanation:
      "정상 PR 간격은 0.12~0.20초(3~5 소격자)이다. 0.20초 초과 시 1도 방실차단을 의심한다.",
  },

  // ─── 응급처치 ───
  {
    id: "fa-001",
    subject: Subject.FIRST_AID,
    level: [Level.LEVEL_1, Level.LEVEL_2],
    question: "성인 심폐소생술 시 가슴압박 깊이로 옳은 것은?",
    options: ["1~2cm", "2~3cm", "5~6cm", "7~8cm"],
    answer: 2,
    explanation:
      "2020 AHA 가이드라인에 따르면 성인 가슴압박 깊이는 최소 5cm, 최대 6cm(2~2.4인치)이다.",
  },
  {
    id: "fa-002",
    subject: Subject.FIRST_AID,
    level: [Level.LEVEL_1, Level.LEVEL_2],
    question: "자동제세동기(AED) 사용 시 분석 중 취해야 할 행동은?",
    options: [
      "계속 가슴압박을 실시한다",
      "인공호흡을 실시한다",
      "환자와의 접촉을 모두 중단한다",
      "맥박을 확인한다",
    ],
    answer: 2,
    explanation:
      "AED 리듬 분석 중에는 정확한 분석을 위해 환자와의 모든 접촉을 중단해야 한다. 충격 전달 시에도 동일하게 적용된다.",
  },
  {
    id: "fa-003",
    subject: Subject.FIRST_AID,
    level: [Level.LEVEL_1, Level.LEVEL_2],
    question: "기도이물 환자에서 하임리히법(복부밀치기) 적용이 금기인 경우는?",
    options: [
      "의식이 있는 성인",
      "임산부 및 비만 환자",
      "1세 이상 소아",
      "청소년",
    ],
    answer: 1,
    explanation:
      "임산부와 고도비만 환자는 복부를 밀칠 수 없으므로 흉부밀치기(chest thrust)를 시행한다. 1세 미만 영아는 등두드리기와 흉부압박을 교대로 시행한다.",
  },

  // ─── 약리학 ───
  {
    id: "pharm-001",
    subject: Subject.PHARMACOLOGY,
    level: [Level.LEVEL_1],
    question: "심정지 환자에서 에피네프린의 표준 용량과 투여 간격은?",
    options: [
      "0.5mg, 3~5분마다",
      "1mg, 3~5분마다",
      "1mg, 10분마다",
      "2mg, 5~10분마다",
    ],
    answer: 1,
    explanation:
      "에피네프린 1mg을 정맥 또는 골내 주사로 투여하며 3~5분마다 반복 투여할 수 있다. 심실세동/무맥성 심실빈맥에서 제세동 후 즉각 투여를 고려한다.",
  },
  {
    id: "pharm-002",
    subject: Subject.PHARMACOLOGY,
    level: [Level.LEVEL_1],
    question: "니트로글리세린 투여 시 절대 금기증은?",
    options: [
      "수축기 혈압 100mmHg 이상",
      "수축기 혈압 90mmHg 미만",
      "심박수 60~100회/분",
      "산소포화도 95% 이상",
    ],
    answer: 1,
    explanation:
      "니트로글리세린은 강력한 혈관 확장제로 저혈압(수축기 혈압 90mmHg 미만), 우심실 경색, 발기부전 치료제(PDE-5 억제제) 복용 시 금기이다.",
  },
  {
    id: "pharm-003",
    subject: Subject.PHARMACOLOGY,
    level: [Level.LEVEL_1],
    question: "아나필락시스 쇼크 1차 치료제는?",
    options: ["디펜히드라민", "코르티코스테로이드", "에피네프린", "살부타몰"],
    answer: 2,
    explanation:
      "아나필락시스의 1차 치료제는 에피네프린(아드레날린)이다. 성인 0.3~0.5mg을 허벅지 외측에 근육주사하며, 필요시 5~15분 간격으로 반복 투여한다.",
  },

  // ─── 외상 ───
  {
    id: "trauma-001",
    subject: Subject.TRAUMA,
    level: [Level.LEVEL_1, Level.LEVEL_2],
    question: "개방성 기흉 처치에서 3면 드레싱을 사용하는 이유는?",
    options: [
      "출혈을 막기 위해",
      "공기가 흉강으로 들어가는 것을 막고 내부 공기가 배출되도록",
      "상처를 완전히 밀봉하기 위해",
      "감염 예방을 위해",
    ],
    answer: 1,
    explanation:
      "3면 드레싱(flutter valve)은 흡기 시 음압으로 드레싱이 상처를 막아 공기 유입을 차단하고, 호기 시 열린 한쪽 면으로 내부 공기가 빠져나갈 수 있게 한다.",
  },
  {
    id: "trauma-002",
    subject: Subject.TRAUMA,
    level: [Level.LEVEL_1, Level.LEVEL_2],
    question: "쇼크의 초기 증상으로 가장 먼저 나타나는 것은?",
    options: [
      "의식 소실",
      "수축기 혈압 90mmHg 미만",
      "빈맥과 불안",
      "청색증",
    ],
    answer: 2,
    explanation:
      "쇼크 보상기에는 교감신경계 활성화로 빈맥, 불안, 피부 창백·냉습이 먼저 나타난다. 혈압 저하는 보상 실패 후 나타나는 후기 증상이다.",
  },
  {
    id: "trauma-003",
    subject: Subject.TRAUMA,
    level: [Level.LEVEL_1],
    question: "머리 외상 환자에서 쿠싱 반응(Cushing's triad)의 3가지 징후는?",
    options: [
      "빈맥, 저혈압, 빠른 호흡",
      "고혈압, 서맥, 불규칙한 호흡",
      "저혈압, 서맥, 동공산대",
      "고혈압, 빈맥, 빠른 호흡",
    ],
    answer: 1,
    explanation:
      "쿠싱 반응은 두개내압 상승 시 뇌 관류 유지를 위한 반사로 ①고혈압(맥압 증가) ②서맥 ③불규칙한 호흡(체인-스토크스 호흡)이 나타난다. 뇌 탈출 임박 신호이다.",
  },

  // ─── 소아응급 ───
  {
    id: "ped-001",
    subject: Subject.PEDIATRIC,
    level: [Level.LEVEL_1, Level.LEVEL_2],
    question: "1세 미만 영아에서 기도이물 처치 방법으로 옳은 것은?",
    options: [
      "복부밀치기(하임리히법)",
      "등두드리기 5회 + 흉부압박 5회 교대",
      "흉부밀치기만 반복",
      "손가락으로 구강 내 이물 제거 시도",
    ],
    answer: 1,
    explanation:
      "1세 미만 영아는 복강 장기 손상 위험으로 하임리히법 금기이다. 얼굴 아래 자세로 등두드리기 5회 후 흉부압박 5회를 이물이 제거될 때까지 반복한다.",
  },
  {
    id: "ped-002",
    subject: Subject.PEDIATRIC,
    level: [Level.LEVEL_1, Level.LEVEL_2],
    question: "소아 CPR에서 1인 구조자의 가슴압박:인공호흡 비율은?",
    options: ["15:1", "30:2", "15:2", "30:1"],
    answer: 1,
    explanation:
      "소아 1인 구조자 CPR 비율은 성인과 동일하게 30:2이다. 2인 이상 구조자가 있을 때는 15:2를 권장한다.",
  },
  {
    id: "ped-003",
    subject: Subject.PEDIATRIC,
    level: [Level.LEVEL_1],
    question: "소아 열성경련의 처치로 가장 먼저 취해야 할 것은?",
    options: [
      "입안에 기도 삽입을 시도한다",
      "억제하여 경련을 막는다",
      "기도 개방 및 산소 공급, 안전한 환경 확보",
      "즉시 해열제를 투여한다",
    ],
    answer: 2,
    explanation:
      "열성경련 처치의 우선순위는 ①기도 확보 및 산소 공급 ②손상 예방(안전한 환경) ③체온 측정 및 냉각이다. 경련 중 입에 물건을 넣거나 억제하는 것은 금기이다.",
  },
];

export const getQuestionsByLevel = (level: Level): Question[] =>
  questions.filter((q) => q.level.includes(level));

export const getQuestionsBySubject = (subject: Subject): Question[] =>
  questions.filter((q) => q.subject === subject);

export const getQuestionsByLevelAndSubject = (
  level: Level,
  subject: Subject
): Question[] =>
  questions.filter((q) => q.level.includes(level) && q.subject === subject);
