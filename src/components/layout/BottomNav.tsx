'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Settings, MessageCircle, ShoppingCart, Package } from 'lucide-react'

const navItems = [
  { href: '/app/settings', label: '献立条件', icon: Settings },
  { href: '/app/chat', label: '今日の献立', icon: MessageCircle },
  { href: '/app/ingredients', label: '食材管理', icon: Package },
  { href: '/app/shopping', label: '買い物', icon: ShoppingCart },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-neutral-gray">
      <div className="flex justify-around items-center h-20 max-w-2xl mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
                isActive
                  ? 'text-accent-teal'
                  : 'text-neutral-dark-gray hover:text-accent-teal'
              }`}
            >
              <Icon className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
