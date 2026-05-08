'use client'

import { useRouter } from 'next/navigation'
import { useGame } from '@/lib/store'
import { getRank, getAnalysis, getNextGoal } from '@/lib/gameEngine'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Button from '@/components/ui/Button'

export default function ResultsPage() {
  const router = useRouter()
  const { stats, sessions, pseudo } = useGame()

  const { wpm, accuracy, errors, topStreak } = stats
  const rank = getRank(wpm)
  const analysis = getAnalysis(wpm, accuracy)
  const goal = getNextGoal(wpm)

  // Format analysis text (bold **text**)
  function formatAnalysis(text: string) {
    return text.split(/\*\*(.*?)\*\*/g).map((part, i) =>
      i % 2 === 1
        ? <span key={i} className="text-[#5c4ef5] font-semibold">{part}</span>
        : <span key={i}>{part}</span>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f7f9]">
      <Navbar />

      <main className="flex-1 px-6 py-9 max-w-4xl w-full mx-auto">

        {/* Header */}
        <div className="flex justify-between items-start mb-7 fade-up">
          <div>
            <h1 className="font-display font-extrabold text-3xl">Session Terminée ! 🏁</h1>
            <p className="text-sm text-[#888899] mt-1">
              Voici l'analyse de votre performance pour cette course de 30 secondes.
            </p>
          </div>
          <button
            onClick={() => router.push('/game')}
            className="flex items-center gap-2 text-sm text-[#888899] border border-[#e3e2ee] bg-white rounded-xl px-4 py-2 cursor-pointer hover:border-[#5c4ef5] hover:text-[#5c4ef5] transition-all font-sans"
          >
            ↻ Actualiser
          </button>
        </div>

        {/* Score card */}
        <div className="bg-[#e8e6ff] border-[1.5px] border-[#a09be8] rounded-2xl p-9 text-center mb-5 fade-up">
          <div className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#5c4ef5] border border-[#a09be8] bg-white rounded-full px-3.5 py-1.5 inline-block mb-4">
            Score Final
          </div>
          <div className="flex items-end justify-center gap-2 leading-none">
            <span className="font-display font-extrabold text-[88px] text-[#111118] leading-none">
              {wpm}
            </span>
            <span className="font-mono text-2xl text-[#888899] mb-3">WPM</span>
          </div>
          <div className="font-mono text-xs tracking-[0.12em] uppercase text-[#5c4ef5] border-[1.5px] border-[#5c4ef5] rounded-full px-5 py-2 inline-block mt-4 font-bold">
            {rank}
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-3 gap-3.5 mb-5 fade-up">
          {[
            { icon: '🎯', value: `${accuracy}%`, label: 'Taux de Précision', color: 'text-[#22c87a]' },
            { icon: '⚠️', value: errors, label: "Nombre d'Erreurs", color: 'text-[#e84040]' },
            { icon: '⚡', value: topStreak, label: 'Top Streak', color: 'text-[#5c4ef5]' },
          ].map(s => (
            <div key={s.label} className="bg-white border border-[#e3e2ee] rounded-xl p-6 text-center shadow-sm">
              <span className={`text-xl block mb-1.5 ${s.color}`}>{s.icon}</span>
              <div className="font-mono font-bold text-3xl text-[#111118]">{s.value}</div>
              <div className="text-[11px] font-mono tracking-widest uppercase text-[#888899] mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Bottom grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-7 fade-up">

          {/* Analysis */}
          <div className="bg-white border border-[#e3e2ee] rounded-2xl p-6">
            <div className="font-display font-bold text-base flex items-center gap-2.5 mb-1">
              💡 Analyse FlowType
            </div>
            <div className="text-xs text-[#888899] mb-4">Conseils personnalisés pour votre progression</div>
            <p className="text-sm text-[#111118] leading-relaxed">
              {formatAnalysis(analysis)}
            </p>
            <div className="bg-[#f7f7f9] border border-[#e3e2ee] rounded-xl p-3.5 mt-4 font-mono text-xs text-[#888899] flex items-start gap-2.5">
              <span>↗</span>
              <span>{goal}</span>
            </div>
          </div>

          {/* Sessions */}
          <div className="bg-white border border-[#e3e2ee] rounded-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <div className="font-display font-bold text-base flex items-center gap-2.5">
                🕐 Sessions Récentes
              </div>
              <span className="text-xs text-[#5c4ef5] cursor-pointer">Voir tout</span>
            </div>

            {sessions.length <= 1 ? (
              <p className="text-sm text-[#888899] py-3">
                Jouez plus de parties pour voir l'historique.
              </p>
            ) : (
              <div>
                {sessions.slice(1, 5).map((s, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between py-3 border-b border-[#e3e2ee] last:border-0 hover:bg-[#f7f7f9] rounded-lg px-2 -mx-2 transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="font-display font-bold text-sm">
                        {s.rank.split(' ')[0]}
                      </div>
                      <div className="text-xs text-[#888899] mt-0.5">{s.time}</div>
                    </div>
                    <div className="flex gap-4 items-center">
                      <div className="font-mono font-bold text-sm text-[#5c4ef5]">
                        {s.wpm} <span className="text-[10px] text-[#888899] font-normal">WPM</span>
                      </div>
                      <div className="font-mono font-bold text-sm text-[#22c87a]">
                        {s.accuracy}% <span className="text-[10px] text-[#888899] font-normal">PRÉC.</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3.5 justify-center fade-up">
          <Button onClick={() => router.push('/game')} variant="primary">
            ↻ Rejouer
          </Button>
          <Button onClick={() => router.push('/')} variant="outline">
            ⊕ Nouvelle partie
          </Button>
        </div>

      </main>

      <Footer />
    </div>
  )
}