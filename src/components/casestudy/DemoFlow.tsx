interface Props {
  steps: { image: string; caption: string }[]
}

export default function DemoFlow({ steps }: Props) {
  return (
    <div className="flex flex-col gap-8">
      {steps.map((step, i) => (
        <div key={i}>
          <div className="rounded-xl overflow-hidden border border-bg-border bg-bg-surface">
            <img
              src={step.image}
              alt={step.caption}
              className="w-full h-auto"
            />
          </div>
          <p className="mt-3 text-[13px] text-text-muted text-center">{step.caption}</p>
          {i < steps.length - 1 && (
            <div className="flex justify-center my-4">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
