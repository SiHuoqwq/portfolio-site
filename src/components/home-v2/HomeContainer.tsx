import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  className?: string
}

export default function HomeContainer({ children, className = '' }: Props) {
  return (
    <div className={`mx-auto w-full max-w-[1200px] px-6 md:px-10 xl:px-0 ${className}`}>
      {children}
    </div>
  )
}
