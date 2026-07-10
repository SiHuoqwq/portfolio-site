export default function Footer() {
  return (
    <footer className="h-12 flex items-center justify-center text-xs text-text-secondary">
      &copy; {new Date().getFullYear()} — Built with React + TypeScript + Tailwind
    </footer>
  )
}
