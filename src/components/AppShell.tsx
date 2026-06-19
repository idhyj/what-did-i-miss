import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import BottomNav from './BottomNav'

interface AppShellProps {
  children: ReactNode
  showHeader?: boolean
  showBottomNav?: boolean
  headerRight?: ReactNode
  headerLeft?: ReactNode
}

export default function AppShell({
  children,
  showHeader = true,
  showBottomNav = true,
  headerRight,
  headerLeft,
}: AppShellProps) {
  return (
    <div className="mx-auto flex min-h-full w-full max-w-phone flex-col bg-white shadow-xl">
      {showHeader && (
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-100 bg-white px-5 pb-3 pt-12">
          {headerLeft ?? (
            <Link to="/" className="text-lg font-bold tracking-tight">
              Be Me
            </Link>
          )}
          {headerRight}
        </header>
      )}

      <main className={`flex-1 ${showBottomNav ? 'pb-24' : 'pb-6'}`}>{children}</main>

      {showBottomNav && <BottomNav />}
    </div>
  )
}
