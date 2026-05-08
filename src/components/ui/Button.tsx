'use client'

import { ReactNode } from 'react'
import clsx from 'clsx'

interface ButtonProps {
  children: ReactNode
  onClick?: () => void
  disabled?: boolean
  variant?: 'primary' | 'outline' | 'ghost'
  fullWidth?: boolean
  className?: string
}

export default function Button({
  children,
  onClick,
  disabled = false,
  variant = 'primary',
  fullWidth = false,
  className = '',
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        // base
        'flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-mono font-semibold text-sm tracking-wide transition-all duration-200 cursor-pointer',
        // full width
        fullWidth && 'w-full',
        // variants
        variant === 'primary' && [
          'bg-[#5c4ef5] text-white border-none',
          'hover:-translate-y-0.5 hover:shadow-[0_4px_18px_rgba(92,78,245,0.3)] hover:bg-[#4a3dd4]',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none',
        ],
        variant === 'outline' && [
          'bg-white text-[#111118] border-[1.5px] border-[#e3e2ee]',
          'hover:border-[#5c4ef5] hover:text-[#5c4ef5]',
        ],
        variant === 'ghost' && [
          'bg-transparent text-[#888899] border border-[#e3e2ee]',
          'hover:text-[#5c4ef5] hover:border-[#5c4ef5]',
        ],
        className
      )}
    >
      {children}
    </button>
  )
}