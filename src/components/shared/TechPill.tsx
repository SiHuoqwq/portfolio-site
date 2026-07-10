interface Props {
  label: string
}

export default function TechPill({ label }: Props) {
  return (
    <span className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-bg-surface border border-bg-border text-[13px] text-text-muted font-mono">
      {label}
    </span>
  )
}
