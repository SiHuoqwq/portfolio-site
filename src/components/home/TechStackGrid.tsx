import TechPill from '../shared/TechPill'
import { skills } from '../../data/skills'

export default function TechStackGrid() {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-4 gap-3 max-w-[480px]">
      {skills.map((skill) => (
        <TechPill key={skill} label={skill} />
      ))}
    </div>
  )
}
