import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Section } from '../data/navigation'

export function SectionCard({ section }: { section: Section }) {
  const Icon = section.icon
  return <Link className="section-card" to={`/${section.slug}`}>
    <span className="card-icon"><Icon size={21} /></span>
    <span className="card-copy"><strong>{section.title}</strong><small>{section.description}</small></span>
    <ChevronRight className="arrow" size={19} />
  </Link>
}
