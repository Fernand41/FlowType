'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useGame } from '@/lib/store'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Button from '@/components/ui/Button'

export default function HomePage() {
  const router = useRouter()
  const { setPseudo } = useGame()
  const [input, setInput] = useState('')

  function handleStart() {
    if (input.trim().length < 2) return
    setPseudo(input.trim())
    router.push('/lang')
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f7f9]">
      <Navbar />

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 text-center">

        <h1 className="font-display font-extrabold text-[clamp(52px,9vw,88px)] tracking-tight text-[#111118] leading-none mb-4 fade-up">
          FLOWTYPE
        </h1>
        <p className="text-lg text-[#888899] font-light mb-1 fade-up">
          Dominez le rythme. Entrez dans le flux.
        </p>
        <p className="font-mono italic text-sm text-[#5c4ef5] mb-10 fade-up">
          30 secondes pour prouver votre vitesse.
        </p>

        {/* Card */}
        <div className="bg-white border border-[#e3e2ee] rounded-2xl p-8 shadow-sm w-full max-w-md fade-up">
          <h2 className="font-display font-bold text-[15px] tracking-[0.08em] uppercase mb-2">
            Prêt pour le défi ?
          </h2>
          <p className="text-[13.5px] text-[#888899] mb-6">
            Saisissez votre pseudo pour commencer votre session.
          </p>

          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleStart()}
            placeholder="Votre pseudo de légende..."
            maxLength={20}
            autoComplete="off"
            className="w-full px-4 py-3.5 border-[1.5px] border-[#e3e2ee] rounded-xl font-mono text-sm bg-[#f7f7f9] text-[#111118] outline-none focus:border-[#5c4ef5] focus:bg-white transition-all mb-3.5 placeholder:text-[#c0bfd0]"
          />

          <Button
            onClick={handleStart}
            disabled={input.trim().length < 2}
            fullWidth
          >
            ⚡ Commencer la partie
          </Button>

          {/* Badges */}
          <div className="flex justify-center gap-8 mt-6 pt-6 border-t border-[#e3e2ee]">
            {[
              { icon: '⏱', label: '30S' },
              { icon: '🌐', label: 'FR / EN' },
              { icon: '⌫', label: 'BACKSPACE' },
            ].map(b => (
              <div key={b.label} className="flex flex-col items-center gap-1.5">
                <div className="w-10 h-10 rounded-full border-[1.5px] border-[#e3e2ee] flex items-center justify-center text-base">
                  {b.icon}
                </div>
                <span className="text-[11px] font-mono tracking-wider text-[#888899]">
                  {b.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div className="flex gap-2.5 mt-7 flex-wrap justify-center fade-up">
          {['Gaming UI', 'High Performance', 'Minimalist Aesthetic'].map(tag => (
            <span
              key={tag}
              className="text-xs text-[#888899] border border-[#e3e2ee] rounded-full px-3.5 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}