'use client'

interface TextBlockProps {
  text: string
  charCursor: number
  chunkSize?: number
}

export default function TextBlock({ text, charCursor, chunkSize = 120 }: TextBlockProps) {
  const startChunk = Math.floor(charCursor / chunkSize) * chunkSize
  const endChunk = startChunk + chunkSize
  const currentChunk = text.slice(startChunk, Math.min(endChunk, text.length))
  const nextChunk = text.slice(endChunk, endChunk + 80)

  return (
    <div
      className="bg-white border border-[#e3e2ee] rounded-2xl px-10 py-9 w-full max-w-4xl shadow-lg relative min-h-[220px]"
    >
      {/* Focus badge */}
      <div className="absolute top-4 right-4 flex items-center gap-1.5 font-mono text-[11px] text-[#888899] tracking-wider">
        <span className="w-1.5 h-1.5 rounded-full bg-[#22c87a] pulse-dot inline-block" />
        Focus Actif
      </div>

      {/* Current chunk */}
      <div className="font-mono-game text-xl leading-loose tracking-wider select-none break-all">
        {currentChunk.split('').map((char, i) => {
          const globalI = startChunk + i
          let className = 'text-[#c0bfd0]' // default: not yet typed

          if (globalI < charCursor) {
            className = 'text-[#5c4ef5]' // correct
          }
          if (globalI === charCursor) {
            className = 'char-cursor text-[#c0bfd0]' // cursor position
          }

          return (
            <span key={globalI} className={className}>
              {char}
            </span>
          )
        })}
      </div>

      {/* Next chunk preview */}
      {nextChunk && (
        <div className="font-mono-game text-base leading-loose tracking-wider text-[#c0bfd0] opacity-40 mt-2 italic select-none">
          {nextChunk}
        </div>
      )}
    </div>
  )
}