interface Props {
  question: string
  answer: string
}

export default function DecisionCard({ question, answer }: Props) {
  return (
    <div className="border-l-2 border-accent pl-5 py-1">
      <p className="text-text-primary font-semibold text-[15px] mb-2">{question}</p>
      <p className="text-text-secondary text-[14px] leading-relaxed">{answer}</p>
    </div>
  )
}
