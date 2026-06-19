import {
  ChevronRight,
  Globe,
  HelpCircle,
  Languages,
  LogOut,
  Sparkles,
  Target,
} from 'lucide-react'
import AppShell from '../components/AppShell'
import {
  mockDailyGoal,
  mockProfileProgress,
  mockProfileStats,
  mockUser,
} from '../data/mockData'

const settingsItems = [
  { icon: Languages, label: 'Language preference', value: mockUser.language },
  { icon: Globe, label: 'Home country', value: mockUser.homeCountry },
  { icon: HelpCircle, label: 'Help & FAQ', value: '' },
]

export default function ProfileScreen() {
  const progress = mockProfileProgress

  return (
    <AppShell>
      <div className="px-5 pt-6 pb-4">
        <h1 className="text-[28px] font-bold tracking-tight">Me</h1>
        <h2 className="mt-5 text-xl font-bold leading-snug">
          {mockUser.name}님의 문화 이해도
        </h2>

        <div className="mt-5 grid grid-cols-3 gap-2.5">
          {mockProfileStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-neutral-100 bg-white px-3 py-3.5 shadow-sm"
            >
              <p className="text-[11px] leading-tight text-muted">{stat.label}</p>
              <p className="mt-2 text-xl font-bold tracking-tight">
                {stat.value}
                {stat.unit && (
                  <span className="text-sm font-semibold">{stat.unit}</span>
                )}
              </p>
              <p className="mt-1.5 text-[11px] font-medium text-blue-600">
                이번 달 +{stat.monthlyDelta}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-2xl border border-neutral-100 bg-white p-4 shadow-sm">
          <p className="text-base font-bold">
            <span aria-hidden="true">🎉 </span>
            Great job!
          </p>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            지난달보다 {progress.conversationImprovementPercent}% 더 많은 대화에
            참여할 수 있게 돼요.
          </p>

          <div className="mt-4 flex items-center justify-between gap-3">
            <span className="text-sm font-bold">Lv. {progress.level}</span>
            <span className="text-xs text-muted">
              다음 레벨까지 {progress.xpRemaining} XP 남음
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-neutral-100">
            <div
              className="h-full rounded-full bg-blue-500 transition-all"
              style={{ width: `${progress.progressPercent}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          className="mt-5 flex w-full items-center gap-3 rounded-2xl bg-blue-50 px-4 py-4 text-left"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white">
            <Target className="h-5 w-5 text-blue-600" strokeWidth={1.75} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-blue-700">{mockDailyGoal.title}</p>
            <p className="mt-0.5 text-sm text-blue-600">{mockDailyGoal.description}</p>
          </div>
          <ChevronRight className="h-5 w-5 shrink-0 text-blue-400" strokeWidth={1.75} />
        </button>

        <section className="mt-8">
          <h2 className="text-base font-bold">Settings</h2>
          <ul className="mt-3 divide-y divide-neutral-100 rounded-2xl border border-neutral-100">
            {settingsItems.map(({ icon: Icon, label, value }) => (
              <li key={label}>
                <button
                  type="button"
                  className="flex w-full items-center gap-3 px-4 py-4 text-left"
                >
                  <Icon className="h-5 w-5 text-neutral-500" strokeWidth={1.75} />
                  <span className="flex-1 text-[15px]">{label}</span>
                  {value && <span className="text-sm text-muted">{value}</span>}
                  <ChevronRight className="h-4 w-4 text-neutral-400" />
                </button>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-8 rounded-2xl bg-neutral-900 px-5 py-5 text-white">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <p className="font-semibold">Be Me Premium</p>
              <p className="mt-1 text-sm leading-relaxed text-neutral-300">
                Unlimited recoveries, voice input, and deeper cultural context — coming soon.
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="mt-6 flex w-full items-center justify-center gap-2 py-3 text-sm text-neutral-500"
        >
          <LogOut className="h-4 w-4" />
          Log out
        </button>
      </div>
    </AppShell>
  )
}
