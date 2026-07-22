interface Props {
  title: string
  description: string
  proof: string
}

export default function CapabilityItem({ title, description, proof }: Props) {
  return (
    <div className="rounded-[8px] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="text-[20px] font-semibold text-slate-950">{title}</div>
      <div className="mt-2 text-[14px] font-semibold text-blue-700">{description}</div>
      <p className="mt-4 text-[14px] leading-7 text-slate-600">{proof}</p>
    </div>
  )
}
