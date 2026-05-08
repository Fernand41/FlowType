'use client'

interface StatBoxProps {
  icon: string
  value: string | number
  label: string
  iconColor?: string
}

function StatBox({ icon, value, label, iconColor = 'text-[#111118]' }: StatBoxProps) {
  return (
    <div className="bg-white border border-[#e3e2ee] rounded-xl p-4 text-center shadow-sm">
      <span className={`text-lg block mb-1 ${iconColor}`}>{icon}</span>
      <div className="font-mono font-bold text-2xl text-[#111118]">{value}</div>
      <div className="text-[11px] font-mono tracking-widest uppercase text-[#888899] mt-0.5">
        {label}
      </div>
    </div>
  )
}

interface StatsBarProps {
  wpm: number
  accuracy: number
  errors: number
}

export default function StatsBar({ wpm, accuracy, errors }: StatsBarProps) {
  return (
    <div className="grid grid-cols-3 gap-3 w-full max-w-xl">
      <StatBox
        icon="⚡"
        value={wpm}
        label="WPM"
        iconColor="text-[#5c4ef5]"
      />
      <StatBox
        icon="🎯"
        value={`${accuracy}%`}
        label="Précision"
        iconColor="text-[#22c87a]"
      />
      <StatBox
        icon="⚠️"
        value={errors}
        label="Erreurs"
        iconColor="text-[#e84040]"
      />
    </div>
  )
}