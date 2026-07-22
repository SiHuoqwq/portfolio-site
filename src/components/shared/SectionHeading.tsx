interface Props {
  title: string
}

export default function SectionHeading({ title }: Props) {
  return (
    <h2 className="text-2xl font-semibold tracking-tight text-text-primary text-center">
      {title}
    </h2>
  )
}
