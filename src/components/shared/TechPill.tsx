interface Props {
  label: string
}

export default function TechPill({ label }: Props) {
  return (
    <span className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-white border border-gray-200 text-[13px] text-gray-500 font-mono">
      {label}
    </span>
  )
}
