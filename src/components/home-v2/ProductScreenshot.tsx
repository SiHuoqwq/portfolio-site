interface Props {
  image: string
  alt: string
  title: string
}

export default function ProductScreenshot({ image, alt, title }: Props) {
  return (
    <figure className="overflow-hidden rounded-[8px] border border-slate-200 bg-white shadow-[0_20px_70px_rgba(15,23,42,0.10)]">
      <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <figcaption className="ml-3 truncate text-[12px] font-medium text-slate-500">{title}</figcaption>
      </div>
      <img src={image} alt={alt} className="block w-full bg-slate-100" />
    </figure>
  )
}
