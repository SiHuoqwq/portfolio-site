import { Link } from 'react-router-dom'
import HomeContainer from './HomeContainer'

const navItems = [
  { label: '项目', href: '#projects' },
  { label: '能力', href: '#capability' },
  { label: '案例', href: '#projects' },
  { label: '关于', href: '#about' },
]

export default function NavbarV2() {
  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
      <HomeContainer className="flex h-14 items-center">
        <Link to="/" className="text-[15px] font-semibold tracking-tight text-slate-950 hover:text-blue-700">
          刘燚
        </Link>

        <div className="flex-1" />

        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className="text-[13px] font-semibold text-slate-600 transition hover:text-slate-950">
              {item.label}
            </a>
          ))}
        </div>

        <div className="ml-5 flex items-center gap-3">
          <a href="/resume.pdf" className="rounded-[8px] bg-slate-950 px-3.5 py-2 text-[13px] font-semibold text-white transition hover:bg-blue-700">
            简历
          </a>
          <a
            href="https://github.com/SiHuoqwq"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-[8px] border border-slate-300 px-3.5 py-2 text-[13px] font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 sm:inline-flex"
          >
            GitHub
          </a>
        </div>
      </HomeContainer>
    </nav>
  )
}
