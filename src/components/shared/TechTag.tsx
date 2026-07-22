type TagVariant = 'default' | 'agent' | 'rag' | 'fullstack'

const variantStyles: Record<TagVariant, string> = {
  default: 'bg-gray-100 text-gray-600',
  agent: 'bg-purple-50 text-purple-700',
  rag: 'bg-orange-50 text-orange-700',
  fullstack: 'bg-emerald-50 text-emerald-700',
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
