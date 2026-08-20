import { BookOpen, CalendarDays, ChevronRight, CircleDollarSign, ClipboardList, Clock3, Gift, GraduationCap, Monitor, Palmtree, Search, ShieldCheck, Sparkles, Star, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'

const shortcutGroups = [
  {
    title: 'Vida funcional',
    description: 'Consultas e solicitações do dia a dia',
    items: [
      { label: 'Férias', to: '/ferias', icon: Palmtree, tone: 'green' },
      { label: 'Contracheque', to: '/contracheque', icon: CircleDollarSign, tone: 'green' },
      { label: 'Benefícios', to: '/beneficios', icon: Gift, tone: 'green' },
      { label: 'Ponto e Jornada', to: '/ponto-e-jornada', icon: Clock3, tone: 'orange' }
    ]
  },
  {
    title: 'Desenvolvimento',
    description: 'Aprendizagem e acompanhamento profissional',
    items: [
      { label: 'Cursos obrigatórios', to: '/cursos-obrigatorios', icon: GraduationCap, tone: 'blue' },
      { label: 'Período de experiência', to: '/avaliacao', icon: Star, tone: 'purple' },
      { label: 'Capacitação', to: '/capacitacoes', icon: BookOpen, tone: 'green' }
    ]
  },
  {
    title: 'Apoio e recursos',
    description: 'Informações, normas e canais de ajuda',
    items: [
      { label: 'Calendário 2026', to: '/calendario', icon: CalendarDays, tone: 'orange' },
      { label: 'Códigos e normas', to: '/codigos-regulamentos', icon: ClipboardList, tone: 'blue' },
      { label: 'Lista de contatos', to: '/contatos', icon: UsersRound, tone: 'blue' }
    ]
  }
]

export function Home() {
  return <>
    <section className="home-hero">
      <div className="hero-title"><p>Seja</p><h1>bem-vindo(a)!</h1><i /></div>
      <p className="hero-description">Encontre rapidamente o que precisa para o seu dia a dia na <strong>HUBRASIL.</strong></p>
      <div className="hospital-scene" aria-label="Ilustração de um hospital HUBRASIL">
        <div className="cloud cloud-one" /><div className="cloud cloud-two" />
        <div className="hospital"><b>HUBRASIL<small>HOSPITAIS UNIVERSITÁRIOS FEDERAIS</small></b><span /><span /><span /><span /><span /><span /></div>
        <div className="tree tree-left" /><div className="tree tree-right" />
        <div className="values"><ShieldCheck /><span>CUIDAR</span><BookOpen /><span>ENSINAR</span><Search /><span>PESQUISAR</span><Sparkles /><span>INOVAR</span></div>
      </div>
    </section>
    <div className="home-groups">
      {shortcutGroups.map(group => <section className="home-group" key={group.title} aria-labelledby={`grupo-${group.title.replace(/\s/g, '-').toLowerCase()}`}>
        <header><h2 id={`grupo-${group.title.replace(/\s/g, '-').toLowerCase()}`}>{group.title}</h2><p>{group.description}</p></header>
        <div className="shortcut-grid">
          {group.items.map(({ label, to, icon: Icon, tone }) => <Link key={label} className="shortcut-card" to={to}>
            <span className={`shortcut-icon ${tone}`}><Icon /></span><strong>{label}</strong><ChevronRight aria-hidden="true" />
          </Link>)}
        </div>
      </section>)}
    </div>
    <Link className="platform-highlight" to="/plataformas"><span className="shortcut-icon green"><Monitor /></span><span><strong>Plataformas Digitais Essenciais</strong><small>Acesse os principais sistemas e plataformas utilizadas na HUBRASIL.</small></span><ChevronRight /></Link>
    <div className="bottom-waves" aria-hidden="true" />
  </>
}
