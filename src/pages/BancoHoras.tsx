import { AlertTriangle, BarChart3, CalendarDays, ChevronLeft, ChevronRight, Clock3, ExternalLink, Home, UserRound } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

function HourPath({ final, tone }: { final: string, tone: 'green' | 'blue' }) {
  const items = [{ label: 'Portal do Empregado', icon: UserRound }, { label: 'Banco de Horas', icon: Clock3 }, { label: final, icon: final === 'Demonstrativo' ? BarChart3 : CalendarDays }]
  return <div className={`hour-path ${tone}`}>{items.map(({ label, icon: Icon }, index) => <article key={label}><span><Icon /></span><b>{label}</b>{index < 2 && <ChevronRight />}</article>)}</div>
}

export function BancoHoras() {
  const navigate = useNavigate()
  return <section className="hour-bank-page">
    <nav className="food-benefit-nav" aria-label="Navegação da página"><button onClick={() => navigate(-1)} aria-label="Voltar"><ChevronLeft /></button><div className="food-brand" aria-label="HU Brasil"><b><em>HU</em>BRASIL</b><small>HOSPITAIS UNIVERSITÁRIOS FEDERAIS</small></div><Link to="/" aria-label="Ir para o início"><Home /></Link></nav>
    <div className="record-breadcrumb"><Link to="/ponto-e-jornada"><Home />Ponto e Jornada</Link><ChevronRight /><span>Banco de Horas</span></div>
    <header className="hour-bank-hero"><span><Clock3 /></span><div><small>Consultar e solicitar</small><h1>Banco de Horas</h1><p>Veja seu saldo ou peça uma compensação.</p></div></header>
    <section className="hour-option consult"><header><span><BarChart3 /></span><div><small>CONSULTA</small><h2>Ver meu saldo</h2><p>Confira horas positivas e negativas no demonstrativo.</p></div></header><HourPath final="Demonstrativo" tone="green" /></section>
    <section className="hour-option compensate"><header><span><CalendarDays /></span><div><small>SOLICITAÇÃO</small><h2>Pedir compensação</h2><p>Envie o pedido pelo Portal do Empregado.</p></div></header><HourPath final="Solicitar Compensação" tone="blue" /></section>
    <aside className="hour-warning"><AlertTriangle /><div><h2>Atenção</h2><p>Solicitações devem ser realizadas com pelo menos <b>72 horas</b> de antecedência.</p></div></aside>
    <a className="timesheet-portal portal-primary" href="https://sigp.ebserh.gov.br/csp/ebserh/portal/novo/index.csp" target="_blank" rel="noopener noreferrer"><ExternalLink /><span>Abrir Portal do Empregado<small>Ambiente oficial • abre em nova aba</small></span><ChevronRight /></a>
    <div className="timesheet-footer" aria-hidden="true" />
  </section>
}
