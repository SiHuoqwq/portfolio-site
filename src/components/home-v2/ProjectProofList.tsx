interface Props {
  title: string
  items: string[]
}

export default function ProjectProofList({ title, items }: Props) {
  return (
    <div>
      <div className="text-[13px] font-semibold text-slate-950">{title}</div>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-[14px] leading-6 text-slate-600">
            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-blue-600" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
