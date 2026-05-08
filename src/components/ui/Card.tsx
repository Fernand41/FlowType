'use client'

import { ReactNode } from 'react'
import clsx from 'clsx'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  selected?: boolean
  onClick?: () => void
}

export default function Card({
  children,
  className = '',
  hover = false,
  selected = false,
  onClick,
}: CardProps) {
  return (
    <div
      onClick={onClick}
      className={clsx(
        // base
        'bg-white border rounded-2xl p-6 shadow-sm transition-all duration-200',
        // border color
        selected
          ? 'border-[#5c4ef5] bg-[#e8e6ff]'
          : 'border-[#e3e2ee]',
        // hover
        hover && !selected && 'hover:border-[#a09be8] cursor-pointer',
        hover && selected && 'cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  )
}