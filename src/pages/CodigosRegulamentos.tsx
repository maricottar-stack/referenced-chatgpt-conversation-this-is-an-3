import { BookOpenCheck, ChevronLeft, ChevronRight, FileCog, Gavel, Home, Scale } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const documents = [
  { title: <>Código de Ética e<br />Conduta da <em>HUBRASIL</em></>, description: <>Documento que estabelece os princípios e normas de conduta na <em>HUBRASIL.</em></>, icon: BookOpenCheck, url: 'https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-sudeste/hc-ufu/comunicacao/documentos/codigo-de-etica-e-conduta-da-ebserh/' },
  { title: 'Regulamento SEI', description: <>Regulamento do Sistema Eletrônico de Informações (SEI) na <em>HUBRASIL.</em></>, icon: FileCog, url: 'https://www.gov.br/hubrasil/pt-br/acesso-a-informacao/agentes-publicos/legislacao-e-normas-de-gestao-de-pessoas/conformidade-funcional/regulamento-de-pessoal-da-ebserh-dezembro-2020.pdf' },
  { title: <>Legislação e Normas<br />de Gestão de Pessoas</>, description: <>Acesse as principais legislações e normas que orientam a gestão de pessoas na <em>HUBRASIL.</em></>, icon: Gavel, url: 'https://www.gov.br/hubrasil/pt-br/acesso-a-informacao/agentes-publicos/legislacao-e-normas-de-gestao-de-pessoas' }
]

export function CodigosRegulamentos() {
  const navigate = useNavigate()
  return <section className="regulations-page">
    <div className="regulations-red" aria-hidden="true" /><div className="regulations-dots regulations-dots--left" aria-hidden="true" /><div className="regulations-dots regulations-dots--right" aria-hidden="true" />
    <nav className="food-benefit-nav" aria-label="Navegação da página"><button onClick={() => navigate(-1)} aria-label="Voltar"><ChevronLeft /></button><div className="food-brand" aria-label="HU Brasil"><b><em>HU</em>BRASIL</b><small>HOSPITAIS UNIVERSITÁRIOS FEDERAIS</small></div><Link to="/" aria-label="Ir para o início"><Home /></Link></nav>
    <header className="regulations-hero"><span><BookOpenCheck /><Scale /></span><div><h1>Códigos e <strong>Regulamentos</strong></h1><i /><p>Acesse os principais códigos e regulamentos da <b>HUBRASIL.</b></p></div></header>
    <h2 className="regulations-title">Documentos disponíveis<i /></h2>
    <div className="regulations-list">{documents.map(({ title, description, icon: Icon, url }, index) => <a className="regulation-card" href={url || `#documento-${index + 1}`} target={url ? '_blank' : undefined} rel={url ? 'noopener noreferrer' : undefined} onClick={event => { if (!url) event.preventDefault() }} key={index}><span><Icon /></span><div><h3>{title}</h3><i /><p>{description}</p></div><b><ChevronRight /></b></a>)}</div>
    <div className="regulations-footer" aria-hidden="true" />
  </section>
}
