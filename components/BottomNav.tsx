'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV = [
  { href: '/plan',    label: 'Plan',    icon: '🗺️' },
  { href: '/alert',   label: 'Alert',   icon: '⚡' },
  { href: '/contact', label: 'Contact', icon: '👤' },
  { href: '/history', label: 'History', icon: '📋' },
]

export default function BottomNav() {
  const path = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[#f0f0f0] flex justify-around items-center pb-safe">
      {NAV.map(n => {
        const active = path === n.href || (path === '/' && n.href === '/plan')
        return (
          <Link
            key={n.href}
            href={n.href}
            className="flex flex-col items-center gap-1 py-3 flex-1 relative"
          >
            <span className={`text-xl transition-opacity ${active ? 'opacity-100' : 'opacity-25'}`}>
              {n.icon}
            </span>
            <span className={`text-[9px] font-bold tracking-[0.1em] uppercase transition-colors ${active ? 'text-black' : 'text-[#bbb]'}`}>
              {n.label}
            </span>
            {active && (
              <span className="absolute top-0 left-1/2 -translate-x-1/2 w-5 h-[2px] bg-black rounded-full" />
            )}
          </Link>
        )
      })}
    </nav>
  )
}
