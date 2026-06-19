import { BookOpen, Home, User } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const tabs = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/library', label: 'Library', icon: BookOpen },
  { to: '/profile', label: 'Me', icon: User },
]

export default function BottomNav() {
  return (
    <nav className="safe-bottom fixed bottom-0 left-1/2 z-20 w-full max-w-phone -translate-x-1/2 border-t border-neutral-200 bg-white">
      <div className="flex items-center justify-around px-2 py-2">
        {tabs.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-3 py-1 text-[11px] ${
                isActive ? 'font-semibold text-black' : 'font-medium text-muted'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon className="h-5 w-5" strokeWidth={isActive ? 2.25 : 1.75} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
