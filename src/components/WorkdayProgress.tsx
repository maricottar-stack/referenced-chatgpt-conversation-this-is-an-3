import { Link, useLocation } from 'react-router-dom'
import { CalendarCheck2, Clock3, LockKeyhole, Pencil } from 'lucide-react'

const destinations = [
  { label: 'Espelho', path: '/ponto-e-jornada/espelho', icon: CalendarCheck2 },
  { label: 'Horas', path: '/ponto-e-jornada/banco-horas', icon: Clock3 },
  { label: 'Ajustar', path: '/ponto-e-jornada/ajuste-registro', icon: Pencil },
  { label: 'Acesso', path: '/ponto-e-jornada/primeiro-acesso', icon: LockKeyhole }
]

export function WorkdayProgress() {
  const { pathname } = useLocation()
  return <nav className="workday-progress" aria-label="Navegação de Ponto e Jornada">
    <div>{destinations.map(item => { const Icon = item.icon; return <Link className={pathname === item.path ? 'current' : ''} aria-current={pathname === item.path ? 'page' : undefined} to={item.path} key={item.path}><Icon />{item.label}</Link> })}</div>
  </nav>
}
