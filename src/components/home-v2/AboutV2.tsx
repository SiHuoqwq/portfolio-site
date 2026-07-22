import HomeSection from './HomeSection'

export default function AboutV2() {
  return (
    <HomeSection id="about" eyebrow="About" title="面向 AI 应用开发岗位求职">
      <div className="grid gap-4 md:grid-cols-5">
        {[
          ['学校', '华东交通大学'],
          ['专业', '信息与计算科学'],
          ['届别', '2026届本科'],
          ['城市', '杭州 / 上海 / 深圳'],
          ['方向', 'AI应用开发 / 后端开发'],
        ].map(([label, value]) => (
          <div key={label} className="rounded-[8px] border border-slate-200 bg-white p-5 shadow-sm">
            <div className="text-[12px] font-semibold text-slate-500">{label}</div>
            <div className="mt-3 text-[16px] font-semibold leading-6 text-slate-950">{value}</div>
          </div>
        ))}
      </div>
    </HomeSection>
  )
}
