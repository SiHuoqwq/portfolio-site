import { useState, useEffect } from 'react'

export function useScrollSpy(sectionIds: string[], offset = 100): string | null {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const handle = () => {
      const scrollY = window.scrollY + offset

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i])
        if (el && el.offsetTop <= scrollY) {
          setActive(sectionIds[i])
          return
        }
      }
      setActive(null)
    }

    handle()
    window.addEventListener('scroll', handle, { passive: true })
    return () => window.removeEventListener('scroll', handle)
  }, [sectionIds, offset])

  return active
}
