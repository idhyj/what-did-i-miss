export type Category =
  | 'Sports'
  | 'TV & Movies'
  | 'Work'
  | 'Jokes'
  | 'Culture'
  | 'All'

export interface SuggestedPhrase {
  id: string
  text: string
}

export interface WhyThisMatters {
  importanceScore: 1 | 2 | 3 | 4 | 5
  commonInUS: string
  whyPeopleBringItUp: string
  shouldYouKnow: string
  futureUsefulness: string
}

export interface Analysis {
  id: string
  userInput: string
  title: string
  category: Exclude<Category, 'All'>
  date: string
  thumbnail: string
  thumbnailBg: string
  whatHappened: {
    term: string
    tag: string
    description: string
    emoji?: string
  }
  whyTalking: string
  missingContext: string
  whyThisMatters: WhyThisMatters
  suggestedPhrases: SuggestedPhrase[]
  bookmarked?: boolean
}

export interface RecentActivity {
  id: string
  title: string
  date: string
  analysisId: string
}

export interface UserProfile {
  name: string
  email: string
  memberSince: string
  totalRecoveries: number
  savedCount: number
  language: string
  homeCountry: string
}

export interface ProfileStat {
  label: string
  value: string
  monthlyDelta: number
  unit?: string
}

export interface ProfileProgress {
  level: number
  xpRemaining: number
  progressPercent: number
  conversationImprovementPercent: number
}

export interface DailyGoal {
  title: string
  description: string
}

export const mockUser: UserProfile = {
  name: 'Yujeong',
  email: 'yujeong@example.com',
  memberSince: 'Jan 2026',
  totalRecoveries: 12,
  savedCount: 6,
  language: 'Korean',
  homeCountry: 'South Korea',
}

export const mockProfileStats: ProfileStat[] = [
  { label: '이해한 상황', value: '32', monthlyDelta: 12, unit: '개' },
  { label: '스몰톡 참여', value: '12', monthlyDelta: 5, unit: '회' },
  { label: '저장한 표현', value: '18', monthlyDelta: 7, unit: '개' },
]

export const mockProfileProgress: ProfileProgress = {
  level: 3,
  xpRemaining: 18,
  progressPercent: 72,
  conversationImprovementPercent: 80,
}

export const mockDailyGoal: DailyGoal = {
  title: '오늘의 목표',
  description: '미국식 농담 1개 더 이해하기',
}

export const mockAnalyses: Analysis[] = [
  {
    id: 'knicks',
    userInput:
      '다들 Knicks 얘기해서 나만 몰랐음 왜 다들 신나있는지 모르겠음',
    title: 'Knicks 이야기해서 나만 몰랐음',
    category: 'Sports',
    date: 'Mar 12, 2026',
    thumbnail: '🏀',
    thumbnailBg: '#1d4ed8',
    whatHappened: {
      term: 'Knicks',
      tag: 'Sports',
      description:
        '뉴욕 닉스(New York Knicks)는 NBA 뉴욕 연고의 농구팀이에요. 팬이 정말 많고, 뉴욕 사람들에게는 자부심 같은 팀이에요.',
      emoji: '🏀',
    },
    whyTalking:
      '최근 플레이오프 진출로 분위기가 뜨겁고, 뉴욕에서는 날씨 이야기 다음으로 많이 나오는 스몰 토크 주제에요.',
    missingContext:
      '미국 직장·친구 모임에서 스포츠는 "연결고리" 역할을 해요. 팀 이름만 알아도 "아, 그 팀이구나" 하고 대화에 끼어들 수 있어요. 닉스는 뉴욕이라 특히 자주 나와요.',
    whyThisMatters: {
      importanceScore: 4,
      commonInUS:
        '뉴욕·동부권에서는 거의 매일 나올 정도로 흔해요. 전국적으로도 NBA 팬이나 스포츠 좋아하는 사람들 사이에선 아주 익숙한 이름이에요.',
      whyPeopleBringItUp:
        '팀 성적, 경기 결과, 좋아하는 선수 — 스포츠는 감정을 나누기 쉬운 안전한 주제예요. 특히 닉스는 "뉴욕"이라는 정체성과 연결돼요.',
      shouldYouKnow:
        '뉴욕에 살거나 직장·친구가 스포츠를 좋아한다면 알아두면 좋아요. 팬이 아니어도 "아, 그 팀이구나" 정도면 충분해요.',
      futureUsefulness:
        '스포츠 스몰 토크는 미국에서 가장 자주 쓰이는 대화 연결고리 중 하나예요. 팀 이름 하나만 알아도 "Are you a fan?" 같은 질문에 자연스럽게 답할 수 있어요.',
    },
    suggestedPhrases: [
      { id: '1', text: 'The Knicks have been doing really well lately, huh?' },
      { id: '2', text: 'Are you a fan?' },
      { id: '3', text: 'Did you watch the recent game?' },
    ],
    bookmarked: true,
  },
  {
    id: 'thats-what-she-said',
    userInput: '"That\'s what she said" 웃어서 당황했음',
    title: '"That\'s what she said" 웃어서 당황',
    category: 'Jokes',
    date: 'Mar 10, 2026',
    thumbnail: '😂',
    thumbnailBg: '#7c3aed',
    whatHappened: {
      term: '"That\'s what she said"',
      tag: 'Jokes',
      description:
        'The Office 드라마에서 나온 유명한 농담 패턴이에요. 누군가 말한 문장에 성적인 이중 의미를 끼워 넣는 식의 유머예요.',
    },
    whyTalking:
      '미국 직장·친구 모임에서 아주 흔한 밈/농담이에요. The Office를 본 사람들 사이에서는 거의 reflex처럼 나와요.',
    missingContext:
      '문맥 없이 들으면 갑자기 웃기만 해서 당황할 수 있어요. "아, The Office 농담이구나"만 알아도 분위기를 이해할 수 있어요.',
    whyThisMatters: {
      importanceScore: 5,
      commonInUS:
        '미국 직장·친구 모임에서 거의 유니버설한 밈이에요. The Office를 본 적 없어도 이 표현은 수백 번은 들어봤을 사람이 많아요.',
      whyPeopleBringItUp:
        '짧고, 즉석에서, 분위기를 가볍게 만들 수 있어요. The Office 팬들에게는 "우리끼리 아는 코드" 같은 느낌이에요.',
      shouldYouKnow:
        '미국에서 일하거나 사교생활을 한다면 꼭 알아두는 게 좋아요. 유머의 내용보다 "이건 흔한 농담 패턴이구나"를 아는 게 더 중요해요.',
      futureUsefulness:
        '비슷한 상황이 또 나올 때 당황하지 않고, 심지어 가볍게 받아칠 수도 있어요. 미국 직장 문화 이해에도 도움이 돼요.',
    },
    suggestedPhrases: [
      { id: '1', text: 'Oh, The Office joke — I\'m still catching up on those!' },
      { id: '2', text: 'Haha, I missed that one. What show is that from?' },
    ],
    bookmarked: true,
  },
  {
    id: 'lilly',
    userInput: 'Lilly가 뭐야? 라고 해서 당황',
    title: 'Lilly가 뭐야? 라고 해서 당황',
    category: 'Work',
    date: 'Mar 8, 2026',
    thumbnail: '💊',
    thumbnailBg: '#dc2626',
    whatHappened: {
      term: 'Lilly (Eli Lilly)',
      tag: 'Work / Industry',
      description:
        'Eli Lilly and Company — 미국 대형 제약회사예요. 비만·당뇨 치료제 등으로 최근 뉴스에 자주 나와요.',
    },
    whyTalking:
      '제약·헬스케어 업계 종사자들 사이에서 회사 실적, 신약, 주가 이야기가 일상적인 스몰 토크예요.',
    missingContext:
      '"Lilly"는 사람 이름처럼 들릴 수 있지만, 맥락상 회사 이름일 때가 많아요. 미국에서는 대형 기업 이름이 일상 대화에 자주 등장해요.',
    whyThisMatters: {
      importanceScore: 2,
      commonInUS:
        '일반 대화에서는 자주 나오지 않아요. 제약·헬스케어·금융 업계 종사자나 뉴스를 자주 보는 사람들 사이에서만 흔해요.',
      whyPeopleBringItUp:
        '회사 실적, 신약 승인, 주가 — 업계 사람들에게는 "오늘의 뉴스" 같은 주제예요.',
      shouldYouKnow:
        '해당 업계에 있지 않다면 몰라도 괜찮아요. "회사 이름이구나" 정도만 알면 충분해요.',
      futureUsefulness:
        '업계 밖에서는 드물지만, 미국에서 기업 이름이 사람 이름처럼 나온다는 패턴을 이해하는 데는 도움이 돼요.',
    },
    suggestedPhrases: [
      { id: '1', text: 'Oh, Eli Lilly — the pharma company?' },
      { id: '2', text: 'I\'m not super familiar with pharma news. What happened?' },
    ],
    bookmarked: true,
  },
  {
    id: 'the-office',
    userInput: 'The Office 에피소드 얘기하는데 못 따라감',
    title: 'The Office 에피소드 얘기',
    category: 'TV & Movies',
    date: 'Mar 10, 2026',
    thumbnail: '📺',
    thumbnailBg: '#059669',
    whatHappened: {
      term: 'The Office',
      tag: 'TV & Movies',
      description:
        '미국 시트콤. 가상의 종이회사 Dunder Mifflin 직원들 이야기. 미국 문화에서 가장 많이 인용되는 TV 쇼 중 하나예요.',
    },
    whyTalking:
      '미국인들 사이에서 "공통 언어" 같은 쇼예요. 특정 에피소드나 캐릭터를 언급하면 바로 공감대가 형성돼요.',
    missingContext:
      '에피소드 번호나 캐릭터 이름을 몰라도 "어떤 장면이었어?"라고 물어보면 자연스럽게 대화에 참여할 수 있어요.',
    whyThisMatters: {
      importanceScore: 5,
      commonInUS:
        '미국에서 가장 많이 인용되는 TV 쇼 중 하나예요. 20–40대 직장인 사이에서는 거의 "공통 문화" 수준이에요.',
      whyPeopleBringItUp:
        '캐릭터, 명대사, 에피소드 — 짧게 언급해도 바로 공감대가 생겨요. 직장 문화를 풍자해서 특히 직장인들이 좋아해요.',
      shouldYouKnow:
        '미국에서 오래 살거나 직장 생활을 한다면 알아두면 좋아요. 전부 볼 필요는 없고, 유명한 장면만 알아도 충분해요.',
      futureUsefulness:
        'TV·밈·직장 유머 대화에 계속 등장해요. "Which episode?"처럼 물어보기만 해도 대화에 자연스럽게 끼어들 수 있어요.',
    },
    suggestedPhrases: [
      { id: '1', text: 'Which episode was that? I might have missed it.' },
      { id: '2', text: 'I love The Office — remind me which season?' },
    ],
    bookmarked: true,
  },
  {
    id: 'super-bowl',
    userInput: '수퍼볼 보고 팀 좋아하냐고 물어봄',
    title: '수퍼볼 보고 팀 좋아하냐고 물어봄',
    category: 'Sports',
    date: 'Mar 5, 2026',
    thumbnail: '🏈',
    thumbnailBg: '#b45309',
    whatHappened: {
      term: 'Super Bowl',
      tag: 'Sports',
      description:
        'NFL(미식축구) 시즌 마지막 결승전. 미국에서 TV 시청률 1위 이벤트이고, 광고·하프타임 쇼까지 문화 행사예요.',
    },
    whyTalking:
      '2월 초면 거의 모든 미국인이 Super Bowl 이야기를 해요. 팀을 응원하지 않아도 "어떤 광고가 좋았어?"로 대화할 수 있어요.',
    missingContext:
      '"팀 좋아하냐"는 단순한 질문이 아니라 "너도 이 문화에 끼어 있어?"라는 연결 시도예요.',
    whyThisMatters: {
      importanceScore: 4,
      commonInUS:
        '2월 초면 TV·SNS·직장 어디서든 나와요. 미국인 대부분이 최소한 하프타임 쇼나 광고 얘기는 해요.',
      whyPeopleBringItUp:
        '일 년에 한 번, 거의 모든 미국인이 경험하는 "공동 이벤트"예요. 팀 팬이 아니어도 참여할 수 있는 문화 행사예요.',
      shouldYouKnow:
        '미국에 있다면 Super Bowl이 뭔지는 알아두는 게 좋아요. 팀·룰을 몰라도 "광고 어땠어?"로 대화할 수 있어요.',
      futureUsefulness:
        '매년 반복되는 대화 주제예요. 한 번 이해해두면 다음 해부터는 미리 준비하고 자연스럽게 참여할 수 있어요.',
    },
    suggestedPhrases: [
      { id: '1', text: 'I watched for the halftime show — which team were you rooting for?' },
      { id: '2', text: 'I\'m still learning about American football!' },
    ],
    bookmarked: true,
  },
  {
    id: 'pool-joke',
    userInput: '수영장 할머니 농담 이해 못했음',
    title: '수영장 할머니 농담 이해 못했음',
    category: 'Culture',
    date: 'Mar 3, 2026',
    thumbnail: '🏊',
    thumbnailBg: '#0891b2',
    whatHappened: {
      term: 'Pool / Grandma joke',
      tag: 'Culture',
      description:
        '미국에서 "할머니"와 관련된 유머는 종종 세대·가족 문화를 반영해요. 수영장 맥락의 농담은 보통 가벼운 wordplay예요.',
    },
    whyTalking:
      '가족·여름·수영장은 미국인들의 공통 추억이라, 관련 농담이 자연스럽게 나와요.',
    missingContext:
      '문화적 배경이 다른 농담은 맥락 없이는 이해하기 어려워요. "What\'s the joke?"라고 물어보는 것도 괜찮아요.',
    whyThisMatters: {
      importanceScore: 1,
      commonInUS:
        '일회성·상황별 농담이라 특정 순간에만 나와요. 널리 알려진 밈이나 문화 코드는 아니에요.',
      whyPeopleBringItUp:
        '그 자리 분위기를 가볍게 만들려고 한 거예요. 깊은 문화적 의미보다 즉흥 유머에 가까워요.',
      shouldYouKnow:
        '몰라도 전혀 문제없어요. 오히려 "What\'s the joke?"라고 물어보는 게 자연스러워요.',
      futureUsefulness:
        '같은 농담이 다시 나올 가능성은 낮아요. 대신 "못 알아들었을 때 어떻게 반응하면 되는지"를 배우는 데는 도움이 돼요.',
    },
    suggestedPhrases: [
      { id: '1', text: 'Wait, I missed the joke — can you explain?' },
      { id: '2', text: 'Haha, that went over my head!' },
    ],
    bookmarked: true,
  },
]

export const mockRecentActivity: RecentActivity[] = [
  {
    id: '1',
    title: 'Knicks 이야기해서 나만 몰랐음',
    date: 'Mar 12',
    analysisId: 'knicks',
  },
  {
    id: '2',
    title: '"That\'s what she said" 웃어서 당황',
    date: 'Mar 10',
    analysisId: 'thats-what-she-said',
  },
  {
    id: '3',
    title: 'Lilly가 뭐야? 라고 해서 당황',
    date: 'Mar 8',
    analysisId: 'lilly',
  },
]

export const libraryCategories: Category[] = [
  'All',
  'Sports',
  'TV & Movies',
  'Work',
  'Jokes',
]

export function getAnalysisById(id: string): Analysis | undefined {
  return mockAnalyses.find((a) => a.id === id)
}

export function getDefaultAnalysis(): Analysis {
  return mockAnalyses[0]
}
