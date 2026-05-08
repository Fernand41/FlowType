'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useGame } from '@/lib/store'
import { calcWPM, calcAccuracy, getRank } from '@/lib/gameEngine'
import { getRandomText } from '@/lib/texts'
import Navbar from '@/components/Navbar'
import TimerBar from '@/components/game/TimerBar'
import StatsBar from '@/components/game/StatsBar'
import TextBlock from '@/components/game/TextBlock'

const TOTAL_TIME = 30

export default function GamePage() {
  const router = useRouter()
  const { lang, setStats, addSession, pseudo, resetStats } = useGame()

  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME)
  const [charCursor, setCharCursor] = useState(0)
  const [wpm, setWpm] = useState(0)
  const [accuracy, setAccuracy] = useState(100)
  const [errors, setErrors] = useState(0)
  const [streak, setStreak] = useState(0)
  const [topStreak, setTopStreak] = useState(0)
  const [charTyped, setCharTyped] = useState(0)
  const [charCorrect, setCharCorrect] = useState(0)
  const [gameText] = useState(() => getRandomText(lang))
  const [started, setStarted] = useState(false)
  const [finished, setFinished] = useState(false)

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const charCursorRef = useRef(0)
  const charTypedRef = useRef(0)
  const charCorrectRef = useRef(0)
  const errorsRef = useRef(0)
  const streakRef = useRef(0)
  const topStreakRef = useRef(0)
  const timeLeftRef = useRef(TOTAL_TIME)
  const finishedRef = useRef(false)

  // ── End game ──────────────────────────────────────────────
  const endGame = useCallback(() => {
    if (finishedRef.current) return
    finishedRef.current = true
    setFinished(true)
    if (timerRef.current) clearInterval(timerRef.current)

    const elapsed = TOTAL_TIME - timeLeftRef.current
    const finalWpm = calcWPM(charCorrectRef.current, Math.max(elapsed, 1))
    const finalAcc = calcAccuracy(charCorrectRef.current, charTypedRef.current)

    const finalStats = {
      wpm: finalWpm,
      accuracy: finalAcc,
      errors: errorsRef.current,
      streak: streakRef.current,
      topStreak: topStreakRef.current,
      charTyped: charTypedRef.current,
      charCorrect: charCorrectRef.current,
    }
    setStats(finalStats)
    addSession({
      rank: getRank(finalWpm),
      wpm: finalWpm,
      accuracy: finalAcc,
      time: 'À l\'instant',
      lang,
    })
    router.push('/results')
  }, [lang, setStats, addSession, router])

  // ── Timer ─────────────────────────────────────────────────
  const startTimer = useCallback(() => {
    if (timerRef.current) return
    timerRef.current = setInterval(() => {
      timeLeftRef.current -= 1
      setTimeLeft(timeLeftRef.current)
      if (timeLeftRef.current <= 0) endGame()
    }, 1000)
  }, [endGame])

  // ── Keyboard handler ──────────────────────────────────────
  const handleKey = useCallback((e: KeyboardEvent) => {
    if (finishedRef.current) return
    if (e.key === 'Escape') { endGame(); return }

    if (e.key === 'Backspace') {
      if (charCursorRef.current > 0) {
        charCursorRef.current -= 1
        charTypedRef.current = Math.max(0, charTypedRef.current - 1)
        streakRef.current = 0
        setCharCursor(charCursorRef.current)
        setCharTyped(charTypedRef.current)
        setStreak(0)
        // recalc stats
        const elapsed = TOTAL_TIME - timeLeftRef.current
        setWpm(calcWPM(charCorrectRef.current, Math.max(elapsed, 1)))
        setAccuracy(calcAccuracy(charCorrectRef.current, charTypedRef.current))
      }
      return
    }

    if (e.key.length !== 1) return

    // Start timer on first keystroke
    if (!started) {
      setStarted(true)
      startTimer()
    }

    const expected = gameText[charCursorRef.current]
    const isCorrect = e.key === expected

    charTypedRef.current += 1
    setCharTyped(charTypedRef.current)

    if (isCorrect) {
      charCorrectRef.current += 1
      streakRef.current += 1
      if (streakRef.current > topStreakRef.current) {
        topStreakRef.current = streakRef.current
        setTopStreak(topStreakRef.current)
      }
      setCharCorrect(charCorrectRef.current)
      setStreak(streakRef.current)
    } else {
      errorsRef.current += 1
      streakRef.current = 0
      setErrors(errorsRef.current)
      setStreak(0)
    }

    charCursorRef.current += 1
    setCharCursor(charCursorRef.current)

    if (charCursorRef.current >= gameText.length) { endGame(); return }

    // Update stats
    const elapsed = TOTAL_TIME - timeLeftRef.current
    setWpm(calcWPM(charCorrectRef.current, Math.max(elapsed, 1)))
    setAccuracy(calcAccuracy(charCorrectRef.current, charTypedRef.current))

  }, [gameText, started, startTimer, endGame])

  // ── Mount / unmount ───────────────────────────────────────
  useEffect(() => {
    resetStats()
    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('keydown', handleKey)
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [handleKey, resetStats])

  // ── Redirect if no pseudo ─────────────────────────────────
  useEffect(() => {
    if (!pseudo) router.push('/')
  }, [pseudo, router])

  if (finished) return null

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f7f9]">
      <Navbar showTimer timeLeft={timeLeft} />
      <TimerBar timeLeft={timeLeft} totalTime={TOTAL_TIME} />

      <main className="flex-1 flex flex-col items-center px-6 py-8 gap-6">
        <StatsBar wpm={wpm} accuracy={accuracy} errors={errors} />

        <TextBlock
          text={gameText}
          charCursor={charCursor}
        />

        <div className="flex items-center gap-5">
          <div className="font-mono text-xs text-[#5c4ef5] border border-[#e8e6ff] bg-[#e8e6ff] px-3.5 py-1.5 rounded-full flex items-center gap-2">
            ⚡ Mode Flow : Activé
          </div>
          <div className="text-xs text-[#888899] font-mono">
            <kbd className="bg-[#f0f0f5] border border-[#e3e2ee] rounded px-1.5 py-0.5 text-[11px]">Esc</kbd>
            {' '}pour quitter la partie
          </div>
        </div>

        <p className="font-mono text-[11px] text-[#c0bfd0] tracking-[0.12em] uppercase mt-auto pb-4">
          Précision · Vitesse · Constance
        </p>
      </main>
    </div>
  )
}