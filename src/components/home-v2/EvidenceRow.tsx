interface Props {
  title: string
  detail: string
}

export default function EvidenceRow({ title, detail }: Props) {
  return (
    <div className="grid gap-3 border-t border-slate-200 py-5 md:grid-cols-[220px_minmax(0,1fr)]">
      <div className="text-[16px] font-semibold text-slate-950">{title}</div>
      <p className="text-[15px] leading-7 text-slate-600">{detail}</p>
    </div>
  )
}
