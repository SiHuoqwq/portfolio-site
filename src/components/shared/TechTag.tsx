type TagVariant = 'default' | 'agent' | 'rag' | 'fullstack'

const variantStyles: Record<TagVariant, string> = {
  default: 'bg-bg-surface text-text-secondary border border-bg-border',
  agent: 'bg-purple-400/10 text-tag-agent',
  rag: 'bg-orange-400/10 text-tag-rag',
  fullstack: 'bg-emerald-400/10 text-tag-fullstack',
}

interface Props {
  label: string
  variant?: TagVariant
}

export default function TechTag({ label, variant = 'default' }: Props) {
  return (
    <span
      className={`inline-flex px-3 py-1 rounded-md text-xs font-mono font-medium ${variantStyles[variant]}`}
    >
      {label}
    </span>
  )
}
