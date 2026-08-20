import { ArrowUpRight, ChevronLeft, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { externalLinks } from '../data/navigation'

type PageContentProps = {
  title: string
  description: string
  items: string[]
  icon: LucideIcon
  showPlatformLinks?: boolean
}

export function PageContent({ title, description, items, icon: Icon, showPlatformLinks = false }: PageContentProps) {
  return <section className="content-page">
    <Link className="back" to="/"><ChevronLeft size={20} /> Voltar para início</Link>
    <span className="large-icon"><Icon /></span>
    <p className="eyebrow">ACOLHER PARA INTEGRAR</p>
    <h1>{title}</h1>
    <p className="lead">{description}</p>
    <div className="content-card">
      <h2>O que você encontra aqui</h2>
      <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
    </div>
    {showPlatformLinks && <div className="content-card">
      <h2>Acessar plataformas</h2>
      <div className="link-list">{externalLinks.map(link => <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label}<ArrowUpRight size={18} /></a>)}</div>
    </div>}
    <p className="note">Os conteúdos e links institucionais finais podem ser incluídos nesta tela conforme forem definidos.</p>
  </section>
}
