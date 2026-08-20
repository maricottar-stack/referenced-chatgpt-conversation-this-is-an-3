import { AlertTriangle, CalendarCheck2, CalendarDays, ChevronLeft, ChevronRight, CirclePlus, Clock3, ExternalLink, FileText, Home, Info, UserRound } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const accessSteps = [
  { label: 'Colaborador', icon: UserRound },
  { label: 'Frequência', icon: Clock3 },
  { label: 'Controle de Frequência', icon: CalendarDays },
  { label: 'Folha de Frequência', icon: FileText }
]

const available = [
  { label: 'Registros diários', icon: CalendarDays },
  { label: 'Carga horária', icon: Clock3 },
  { label: 'Saldo de horas', icon: CirclePlus },
  { label: 'Ocorrências', icon: AlertTriangle }
]

export function EspelhoPonto() {
  const navigate = useNavigate()
  return <section className="timesheet-page">
    <nav className="food-benefit-nav" aria-label="Navegação da página"><button onClick={() => navigate(-1)} aria-label="Voltar"><ChevronLeft /></button><div className="food-brand" aria-label="HU Brasil"><b><em>HU</em>BRASIL</b><small>HOSPITAIS UNIVERSITÁRIOS FEDERAIS</small></div><Link to="/" aria-label="Ir para o início"><Home /></Link></nav>
    <Link className="timesheet-breadcrumb" to="/ponto-e-jornada"><Home />Ponto e Jornada</Link>
    <header className="timesheet-hero"><span><CalendarCheck2 /></span><div><small>Consultar</small><h1>Espelho de Ponto</h1><p>Confira seus registros e identifique divergências.</p></div></header>

    <section className="timesheet-available"><h2>Você poderá consultar</h2><div>{available.map(({ label, icon: Icon }) => <article key={label}><span><Icon /></span><p>{label}</p></article>)}</div></section>
    <section className="timesheet-access"><h2>Caminho no portal</h2><ol>{accessSteps.map(({ label, icon: Icon }, index) => <li key={label}><b>{index + 1}</b><span><Icon /></span><p>{label}</p></li>)}</ol></section>
    <aside className="timesheet-important"><Info /><div><h2>Importante</h2><p>As informações são atualizadas diariamente.<br />Caso encontre divergências, procure sua chefia imediata.</p></div></aside>
    <a className="timesheet-portal portal-primary" href="https://sigp.ebserh.gov.br/csp/ebserh/portal/novo/index.csp" target="_blank" rel="noopener noreferrer"><ExternalLink /><span>Abrir Portal do Empregado<small>Ambiente oficial • abre em nova aba</small></span><ChevronRight /></a>
    <div className="timesheet-footer" aria-hidden="true" />
  </section>
}
