interface Props {
  image: string
  alt: string
  title: string
}

export default function BrowserMockup({ image, alt, title }: Props) {
  return (
    <div className="rounded-[8px] border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.12)] overflow-hidden">
      <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
        <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
        <span className="h-3 w-3 rounded-full bg-[#28C840]" />
        <div className="ml-3 flex-1 rounded-md border border-slate-200 bg-white px-3 py-1 text-[12px] font-medium text-slate-500">
          {title}
        </div>
      </div>
      <div className="bg-slate-100">
        <img src={image} alt={alt} className="block w-full" />
      </div>
    </div>
  )
}
