'use client'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#e3e2ee] px-8 py-4 flex items-center justify-between text-xs text-[#888899] bg-white">
      <span>© 2024 FlowType. Pure Speed, No Backspace.</span>
      <div className="flex items-center gap-5">
        <a href="#" className="hover:text-[#5c4ef5] transition-colors">Mentions</a>
        <a href="#" className="hover:text-[#5c4ef5] transition-colors">Contact</a>
        <span>v1.0.4-stable</span>
      </div>
    </footer>
  )
}