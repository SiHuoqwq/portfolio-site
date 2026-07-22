interface Props {
  steps: { image: string; caption: string }[]
}

export default function DemoFlow({ steps }: Props) {
  return (
    <div className="flex flex-col gap-10">
      {steps.map((step, i) => (
        <div key={i}>
          <div className="rounded-xl overflow-hidden shadow-lg border border-gray-200">
            <img
              src={step.image}
              alt={step.caption}
              className="w-full h-auto"
            />
          </div>
          <p className="mt-4 text-[15px] text-text-secondary text-center font-medium">{step.caption}</p>
          {i < steps.length - 1 && (
            <div className="flex justify-center mt-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
