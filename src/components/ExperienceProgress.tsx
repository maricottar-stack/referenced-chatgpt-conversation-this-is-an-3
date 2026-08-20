import { Link, useLocation } from 'react-router-dom'

const steps = [
  { label: 'Plano', path: '/avaliacao/plano-tarefas' },
  { label: '1ª avaliação', path: '/avaliacao/primeira-avaliacao' },
  { label: '2ª avaliação', path: '/avaliacao/segunda-avaliacao' },
  { label: 'Resultado', path: '/avaliacao/resultado-final' }
]

export function ExperienceProgress() {
  const { pathname } = useLocation()
  const current = steps.findIndex(step => step.path === pathname)

  return <nav className="experience-progress" aria-label="Etapas do período de experiência">
    <Link className="experience-progress__overview" to="/avaliacao">Visão geral</Link>
    <ol>
      {steps.map((step, index) => <li className={index < current ? 'completed' : index === current ? 'current' : ''} key={step.path}>
        <Link to={step.path} aria-current={index === current ? 'step' : undefined}>
          <b>{index + 1}</b><span>{step.label}</span>
        </Link>
      </li>)}
    </ol>
  </nav>
}
