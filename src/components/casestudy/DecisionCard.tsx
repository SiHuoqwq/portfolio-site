interface Props {
  question: string
  answer: string
}

export default function DecisionCard({ question, answer }: Props) {
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
      <p className="text-gray-900 font-semibold text-[15px] mb-2 flex items-start gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
        {question}
      </p>
      <p className="text-text-secondary text-[14px] leading-relaxed pl-[14px]">{answer}</p>
    </div>
  )
}
