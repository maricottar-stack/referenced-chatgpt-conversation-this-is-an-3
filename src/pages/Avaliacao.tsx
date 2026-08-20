import { Award, CalendarDays, CheckCircle2, ChevronLeft, ChevronRight, ClipboardCheck, Home, IdCard, ShieldCheck, Star } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const stages = [
  { deadline: 'Até 10 dias', title: 'Plano de Tarefas', description: 'Você e o gestor combinam atividades e metas.', icon: CalendarDays, to: '/avaliacao/plano-tarefas' },
  { deadline: 'Até 40 dias', title: '1ª Avaliação', description: 'Primeiro acompanhamento do desempenho.', icon: Star, to: '/avaliacao/primeira-avaliacao' },
  { deadline: 'Até 80 dias', title: '2ª Avaliação', description: 'Revisão do desempenho e das tarefas.', icon: Award, to: '/avaliacao/segunda-avaliacao' },
  { deadline: 'Até 90 dias', title: 'Resultado Final', description: 'Conclusão e retorno do gestor.', icon: CheckCircle2, to: '/avaliacao/resultado-final' }
]

export function Avaliacao() {
  const navigate = useNavigate()
  return <section className="experience-page">
    <div className="experience-red" aria-hidden="true" /><div className="experience-dots experience-dots--left" aria-hidden="true" /><div className="experience-dots experience-dots--right" aria-hidden="true" />
    <nav className="food-benefit-nav health-nav" aria-label="Navegação da página"><button onClick={() => navigate(-1)} aria-label="Voltar"><ChevronLeft /></button><div className="food-brand" aria-label="HU Brasil"><b><em>HU</em>BRASIL</b><small>HOSPITAIS UNIVERSITÁRIOS FEDERAIS</small></div><Link to="/" aria-label="Ir para o início"><Home /></Link></nav>
    <header className="experience-hero"><span><ClipboardCheck /><IdCard /></span><div><h1>Período de<br />Experiência</h1><i /><p>Veja o que acontece em cada etapa.</p><strong><CalendarDays />90 dias</strong></div></header>
    <ol className="experience-timeline">{stages.map(({ deadline, title, description, icon: Icon, to }, index) => <li key={title}><b>{index + 1}</b>{to ? <Link className="experience-stage" to={to}><span><Icon /></span><div><small>{deadline}</small><h2>{title}</h2><p>{description}</p></div><ChevronRight /></Link> : <article><span><Icon /></span><div><small>{deadline}</small><h2>{title}</h2><p>{description}</p></div><ChevronRight /></article>}</li>)}</ol>
    <a className="experience-policy" href="/docs/pop-dgp-096-avaliacao-periodo-experiencia.pdf" target="_blank" rel="noopener noreferrer"><ShieldCheck /><p>Este processo segue o POP Avaliação do Período de Experiência <b>(POP-HUAP 037).</b></p></a>
    <div className="experience-footer" aria-hidden="true" />
  </section>
}
