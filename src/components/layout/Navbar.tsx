import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { label: '项目', href: '#projects' },
  { label: '能力', href: '#capabilities' },
  { label: '案例', href: '#cases' },
  { label: '关于', href: '#about' },
]

export default function Navbar() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  const linkTo = (href: string) => (isHome ? href : `/${href}`)

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 h-14 border-b border-slate-200 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-full w-full max-w-[1280px] items-center px-6 md:px-12">
        <Link to="/" className="text-[15px] font-semibold tracking-tight text-slate-950 transition hover:text-blue-700">
          刘燚
        </Link>

        <div className="flex-1" />

        <div className="hidden items-center gap-5 md:flex">
          {navItems.map((item) => (
            <a key={item.label} href={linkTo(item.href)} className="text-[13px] font-semibold text-slate-600 transition hover:text-slate-950">
              {item.label}
            </a>
          ))}
        </div>

        <div className="ml-5 flex items-center gap-3">
          <a
            href="/resume.pdf"
            className="rounded-[8px] bg-slate-950 px-3.5 py-2 text-[13px] font-semibold text-white transition hover:bg-blue-700"
          >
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
      </div>
    </nav>
  )
}
