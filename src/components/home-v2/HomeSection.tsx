import type { ReactNode } from 'react'
import HomeContainer from './HomeContainer'

interface Props {
  id?: string
  eyebrow?: string
  title?: string
  intro?: string
  children: ReactNode
  className?: string
}

export default function HomeSection({ id, eyebrow, title, intro, children, className = '' }: Props) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 ${className}`}>
      <HomeContainer>
        {(eyebrow || title || intro) && (
          <div className="mb-10 max-w-[760px]">
            {eyebrow && <div className="text-[13px] font-semibold text-blue-700">{eyebrow}</div>}
            {title && <h2 className="mt-3 text-[34px] font-semibold tracking-tight text-slate-950 md:text-[44px]">{title}</h2>}
            {intro && <p className="mt-4 text-[17px] leading-8 text-slate-600">{intro}</p>}
          </div>
        )}
        {children}
      </HomeContainer>
    </section>
  )
}
