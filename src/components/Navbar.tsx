'use client'

import { useGame } from '@/lib/store'

interface NavbarProps {
  showTimer?: boolean
  timeLeft?: number
}

export default function Navbar({ showTimer = false, timeLeft = 30 }: NavbarProps) {
  const { pseudo } = useGame()

  const mm = String(Math.floor(timeLeft / 60)).padStart(2, '0')
  const ss = String(timeLeft % 60).padStart(2, '0')

  return (
    <nav className="flex items-center justify-between px-8 h-16 bg-white border-b border-[#e3e2ee] sticky top-0 z-50">
      {/* Logo */}
      <div className="flex items-center gap-2.5 font-display font-extrabold text-lg text-[#111118] cursor-pointer select-none">
        <div className="w-9 h-9 bg-[#5c4ef5] rounded-xl flex items-center justify-center text-white text-base">
          ⚡
        </div>
        FlowType
      </div>

      {/* Right side */}
      {showTimer ? (
        <div className="flex items-center gap-2 font-mono font-bold text-xl text-[#5c4ef5]">
          ⏱ {mm}:{ss}
        </div>
      ) : (
        <div className="flex items-center gap-2.5 text-sm font-medium text-[#111118] bg-[#f0f0f5] border border-[#e3e2ee] px-3 py-1.5 rounded-full">
          <div className="w-7 h-7 rounded-full bg-[#e8e6ff] flex items-center justify-center text-xs font-bold text-[#5c4ef5]">
            {pseudo ? pseudo[0].toUpperCase() : '?'}
          </div>
          <span>{pseudo || 'Joueur'}</span>
        </div>
      )}
    </nav>
  )
}