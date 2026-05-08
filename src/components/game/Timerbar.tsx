'use client'

interface TimerBarProps {
  timeLeft: number
  totalTime?: number
}

export default function TimerBar({ timeLeft, totalTime = 30 }: TimerBarProps) {
  const percent = (timeLeft / totalTime) * 100

  return (
    <div className="h-[3px] bg-[#e3e2ee] relative overflow-hidden">
      <div
        className="absolute left-0 top-0 h-full bg-[#5c4ef5] transition-all duration-1000 linear"
        style={{ width: `${percent}%` }}
      />
    </div>
  )
}