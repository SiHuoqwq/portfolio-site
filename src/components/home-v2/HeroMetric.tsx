interface Props {
  value: string
  label: string
}

export default function HeroMetric({ value, label }: Props) {
  return (
    <div className="rounded-[8px] border border-slate-200 bg-white px-5 py-4 text-center shadow-sm">
      <div className="text-[22px] font-semibold tracking-tight text-slate-950">{value}</div>
      <div className="mt-1 text-[12px] font-medium text-slate-500">{label}</div>
    </div>
  )
}
