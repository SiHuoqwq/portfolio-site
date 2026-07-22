import { type ReactElement } from 'react'
import SectionHeading from '../shared/SectionHeading'
import { contactLinks } from '../../data/contact'

function IconGitHub() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function IconMail() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function IconLinkedIn() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

const iconMap: Record<string, () => ReactElement> = {
  github: IconGitHub,
  mail: IconMail,
  linkedin: IconLinkedIn,
}

export default function ContactSection() {
  return (
    <section id="contact" className="w-full">
      <div className="max-w-[1120px] mx-auto px-6 py-16">
        <div className="max-w-[640px] mx-auto">
          <SectionHeading title="联系" />

          <p className="mt-4 text-[15px] text-text-secondary">
            了解更多项目细节，或者单纯聊聊技术和方向？
          </p>

          <div className="mt-8 flex justify-center gap-10">
            {contactLinks.map((link) => {
              const Icon = iconMap[link.icon]
              return (
                <a
                  key={link.label}
                  href={link.url}
                  target={link.icon !== 'mail' ? '_blank' : undefined}
                  rel={link.icon !== 'mail' ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-2 text-[14px] font-medium text-accent hover:text-text-primary transition-colors"
                >
                  {Icon && <Icon />}
                  {link.label}
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
