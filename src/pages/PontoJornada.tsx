import { CalendarCheck2, ChevronLeft, ChevronRight, Clock3, ExternalLink, Headphones, Home, Info, Pencil, ShieldCheck, UsersRound } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const information = [
  { title: 'Espelho de ponto', description: 'Consulte registros diários, carga horária, saldo e ocorrências.', icon: CalendarCheck2, tone: 'blue' },
  { title: 'Banco de horas', description: 'Confira horas positivas ou negativas e solicite compensações.', icon: Clock3, tone: 'green' },
  { title: 'Ajuste de registro', description: 'Solicite a inclusão ou o cancelamento de uma batida.', icon: Pencil, tone: 'green' }
]

export function PontoJornada() {
  const navigate = useNavigate()
  return <section className="workday-page workday-page--informative">
    <div className="workday-dots workday-dots--side" aria-hidden="true" />
    <nav className="food-benefit-nav" aria-label="Navegação da página"><button onClick={() => navigate(-1)} aria-label="Voltar"><ChevronLeft /></button><div className="food-brand" aria-label="HU Brasil"><b><em>HU</em>BRASIL</b><small>HOSPITAIS UNIVERSITÁRIOS FEDERAIS</small></div><Link to="/" aria-label="Ir para o início"><Home /></Link></nav>
    <header className="workday-hero"><div><small>Vida funcional</small><h1>Ponto e <strong>Jornada</strong></h1><p>Orientações para acessar seus dados funcionais.</p></div><span><CalendarCheck2 /><Clock3 /></span></header>
    <aside className="workday-portal-notice"><Info /><div><strong>Esta página é apenas informativa</strong><p>Consultas e solicitações são realizadas exclusivamente no Portal do Empregado.</p></div></aside>
    <section className="workday-info" aria-labelledby="workday-info-title"><h2 id="workday-info-title">No portal você pode</h2><div>{information.map(({ title, description, icon: Icon, tone }) => <article className="workday-card" key={title}><span className={tone}><Icon /></span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div></section>
    <a className="workday-portal-action" href="https://sigp.ebserh.gov.br/csp/ebserh/portal/novo/index.csp" target="_blank" rel="noopener noreferrer"><ExternalLink /><span>Abrir Portal do Empregado<small>Ambiente oficial • abre em nova aba</small></span><ChevronRight /></a>
    <aside className="workday-security"><ShieldCheck /><p>O app não consulta seus dados de ponto e nunca solicita senha. Digite suas credenciais somente no Portal do Empregado.</p></aside>
    <section className="workday-help"><span><Headphones /></span><div><h2>Não conseguiu acessar?</h2><p>Consulte a Lista de Contatos.</p></div><Link to="/contatos" aria-label="Abrir Lista de Contatos"><UsersRound /><ChevronRight /></Link></section>
    <div className="workday-dots workday-dots--bottom" aria-hidden="true" /><div className="transport-footer-art" aria-hidden="true" />
  </section>
}
