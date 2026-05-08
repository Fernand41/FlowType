'use client'

import { useRouter } from 'next/navigation'
import { useGame } from '@/lib/store'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'

const PREVIEWS = {
  fr: '"Le petit chat noir se promène tranquillement sous le soleil de..."',
  en: '"The quick brown fox jumps over the lazy dog in a beautiful forest..."',
}

export default function LangPage() {
  const router = useRouter()
  const { lang, setLang } = useGame()

  function handleConfirm() {
    router.push('/game')
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f7f9]">
      <Navbar />

      <main className="flex-1 flex flex-col items-center px-6 py-10">

        {/* Step badge */}
        <div className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#5c4ef5] border border-[#e8e6ff] bg-[#e8e6ff] rounded-full px-3.5 py-1.5 mb-5 fade-up">
          Étape 2 : Configuration
        </div>

        <h2 className="font-display font-extrabold text-[clamp(28px,5vw,42px)] mb-3 text-center fade-up">
          Choisissez votre{' '}
          <span className="text-[#5c4ef5]">défi</span>
        </h2>

        <p className="text-sm text-[#888899] text-center max-w-sm mb-8 fade-up">
          Sélectionnez la langue dans laquelle vous souhaitez tester votre vitesse de frappe.
          Préparez-vous à l'immersion.
        </p>

        {/* Main card */}
        <div className="bg-white border border-[#e3e2ee] rounded-2xl p-8 w-full max-w-3xl shadow-sm fade-up">

          {/* Meta */}
          <div className="flex gap-8 mb-6 pb-6 border-b border-[#e3e2ee]">
            <div className="flex items-center gap-2.5">
              <span className="text-lg text-[#888899]">⏱</span>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#888899]">Durée</div>
                <div className="font-mono font-bold text-sm text-[#111118]">30 Secondes</div>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-lg text-[#5c4ef5]">⚡</span>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#888899]">Difficulté</div>
                <div className="font-mono font-bold text-sm text-[#111118]">Progressif</div>
              </div>
            </div>
          </div>

          {/* Lang options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {/* Français */}
            <Card
              hover
              selected={lang === 'fr'}
              onClick={() => setLang('fr')}
            >
              <div className="relative">
                <div className={`absolute top-0 right-0 w-6 h-6 rounded-full border-[1.5px] flex items-center justify-center text-xs
                  ${lang === 'fr'
                    ? 'bg-[#5c4ef5] border-[#5c4ef5] text-white'
                    : 'border-[#e3e2ee] text-transparent'
                  }`}>
                  ✓
                </div>
                <div className="text-2xl mb-2">🌐</div>
                <div className={`font-display font-bold text-lg mb-0.5 ${lang === 'fr' ? 'text-[#5c4ef5]' : 'text-[#111118]'}`}>
                  Français
                </div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#888899] mb-3">
                  Challenge Francophone
                </div>
                <div className="font-mono text-xs text-[#888899] bg-[#f7f7f9] border border-[#e3e2ee] rounded-lg p-2.5 leading-relaxed italic">
                  {PREVIEWS.fr}
                </div>
              </div>
            </Card>

            {/* English */}
            <Card
              hover
              selected={lang === 'en'}
              onClick={() => setLang('en')}
            >
              <div className="relative">
                <div className={`absolute top-0 right-0 w-6 h-6 rounded-full border-[1.5px] flex items-center justify-center text-xs
                  ${lang === 'en'
                    ? 'bg-[#5c4ef5] border-[#5c4ef5] text-white'
                    : 'border-[#e3e2ee] text-transparent'
                  }`}>
                  ✓
                </div>
                <div className="text-2xl mb-2">🌐</div>
                <div className={`font-display font-bold text-lg mb-0.5 ${lang === 'en' ? 'text-[#5c4ef5]' : 'text-[#111118]'}`}>
                  English
                </div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#888899] mb-3">
                  Anglophone Challenge
                </div>
                <div className="font-mono text-xs text-[#888899] bg-[#f7f7f9] border border-[#e3e2ee] rounded-lg p-2.5 leading-relaxed italic">
                  {PREVIEWS.en}
                </div>
              </div>
            </Card>
          </div>

          <Button onClick={handleConfirm} fullWidth>
            Confirmer & Jouer
          </Button>

          <p className="text-center text-xs text-[#888899] font-mono mt-3">
            Prêt à commencer ? Cliquez pour entrer dans le flux.
          </p>
        </div>

        {/* Status */}
        <div className="flex gap-5 mt-5 fade-up">
          <span className="text-xs text-[#888899] flex items-center gap-1.5">⌨️ Clavier détecté</span>
          <span className="text-xs text-[#888899] flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22c87a] inline-block" />
            Serveur stable
          </span>
        </div>

      </main>

      <Footer />
    </div>
  )
}