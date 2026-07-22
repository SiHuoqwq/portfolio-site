import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  variant?: 'primary' | 'secondary'
}

const base = 'inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer'

const variants = {
  primary: 'bg-accent text-white hover:bg-accent-subtle shadow-sm hover:shadow-md',
  secondary: 'border border-accent text-accent hover:bg-accent hover:text-white',
}

export default function CTAButton({ children, variant = 'secondary' }: Props) {
  return (
    <span className={`${base} ${variants[variant]}`}>
      {children}
    </span>
  )
}
