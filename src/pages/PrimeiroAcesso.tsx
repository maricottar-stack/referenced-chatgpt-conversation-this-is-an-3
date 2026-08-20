import { PageContent } from '../components/PageContent'
import { sections } from '../data/navigation'

export function PrimeiroAcesso() {
  return <PageContent {...sections.find(section => section.slug === 'primeiro-acesso')!} />
}
