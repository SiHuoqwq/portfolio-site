import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export default function SectionSubtitle({ children }: Props) {
  return (
    <p className="mt-3 text-[15px] leading-relaxed text-text-secondary max-w-[560px] mx-auto text-center">
      {children}
    </p>
  )
}
