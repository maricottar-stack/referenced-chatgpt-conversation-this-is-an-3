import { CalendarDays, ChevronLeft, ChevronRight, CircleMinus, CirclePlus, Clock3, ExternalLink, FileText, Home, Info, Monitor, Pencil, UserRound } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const path = [
  { label: 'Portal do Empregado', icon: Monitor },
  { label: 'Colaborador', icon: UserRound },
  { label: 'Frequência', icon: Clock3 },
  { label: 'Controle de Frequência', icon: CalendarDays }
]

function AccessPath({ action, tone }: { action: string, tone: 'green' | 'blue' }) {
  return <div className={`record-path ${tone}`}>{[...path, { label: `Ajuste\n${action}`, icon: FileText }].map(({ label, icon: Icon }, index) => <article key={label}><span><Icon /></span><p>{label.split('\n').map((line, i) => <span key={line} className={i ? 'action' : ''}>{line}</span>)}</p>{index < 4 && <ChevronRight />}</article>)}</div>
}

export function AjusteRegistro() {
  const navigate = useNavigate()
  return <section className="record-adjust-page">
    <nav className="food-benefit-nav" aria-label="Navegação da página"><button onClick={() => navigate(-1)} aria-label="Voltar"><ChevronLeft /></button><div className="food-brand" aria-label="HU Brasil"><b><em>HU</em>BRASIL</b><small>HOSPITAIS UNIVERSITÁRIOS FEDERAIS</small></div><Link to="/" aria-label="Ir para o início"><Home /></Link></nav>
    <div className="record-breadcrumb"><Link to="/ponto-e-jornada"><Home />Ponto e Jornada</Link><ChevronRight /><span>Ajuste de Registro</span></div>
    <header className="record-adjust-hero"><span><Pencil /></span><div><small>Corrigir</small><h1>Ajuste de Registro</h1><p>Escolha a correção adequada para sua batida.</p></div></header>
    <h2 className="record-question"><Info />Qual correção você precisa?</h2>
    <section className="record-option include"><header><span><CirclePlus /></span><div><small>BATIDA AUSENTE</small><h2>Incluir registro</h2><p>Quando a entrada ou saída não foi registrada.</p></div></header><h3>Como acessar</h3><AccessPath action="Incluir Registro" tone="green" /></section>
    <section className="record-option cancel"><header><span><CircleMinus /></span><div><small>BATIDA INCORRETA</small><h2>Cancelar registro</h2><p>Quando existe um registro feito por engano.</p></div></header><h3>Como acessar</h3><AccessPath action="Cancelar Registro" tone="blue" /></section>
    <aside className="record-important"><Info /><div><h2>Importante</h2><p>Todas as solicitações dependem da aprovação da sua chefia imediata.</p></div></aside>
    <a className="timesheet-portal portal-primary" href="https://sigp.ebserh.gov.br/csp/ebserh/portal/novo/index.csp" target="_blank" rel="noopener noreferrer"><ExternalLink /><span>Abrir Portal do Empregado<small>Ambiente oficial • abre em nova aba</small></span><ChevronRight /></a>
    <div className="timesheet-footer" aria-hidden="true" />
  </section>
}
