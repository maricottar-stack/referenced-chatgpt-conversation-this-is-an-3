import { Baby, Bus, ChevronRight, HeartPulse, Headphones, Home, ShieldPlus, Stethoscope, Utensils } from 'lucide-react'
import { Link } from 'react-router-dom'

const benefits = [
  { label: 'Auxílio Alimentação', icon: Utensils, to: '/beneficios/auxilio-alimentacao' },
  { label: 'Auxílio Transporte', icon: Bus, to: '/beneficios/auxilio-transporte' },
  { label: 'Ressarcimento do Plano de Saúde', icon: HeartPulse, to: '/beneficios/ressarcimento-saude' },
  { label: 'Auxílio Creche', icon: Baby, to: '/beneficios/auxilio-creche' },
  { label: 'Adicional de Insalubridade', icon: ShieldPlus, to: '/beneficios/adicional-insalubridade' },
  { label: 'Apresentação de Atestado Médico', icon: Stethoscope, to: '/beneficios/atestado-medico' }
]

export function Beneficios() {
  return <section className="beneficios-page">
    <div className="beneficios-nav"><Link to="/" aria-label="Voltar para a página inicial">‹</Link><Link to="/" aria-label="Ir para início"><Home size={20} /></Link></div>
    <div className="beneficios-hero"><span><GiftIcon /></span><div><h1>Benefícios</h1><i /><p>Orientações sobre benefícios disponíveis para os colaboradores da <strong>HUBRASIL.</strong></p></div></div>
    <div className="beneficios-list">{benefits.map(({ label, icon: Icon, to }) => to ? <Link className="beneficio-card" to={to} key={label}><span><Icon /></span><strong>{label}</strong><ChevronRight /></Link> : <button className="beneficio-card" key={label}><span><Icon /></span><strong>{label}</strong><ChevronRight /></button>)}</div>
    <Link className="beneficios-help" to="/contatos"><span><Headphones /></span><span><strong>Precisa de ajuda?</strong><small>Consulte a Lista de Contatos.</small></span><ChevronRight /></Link>
    <div className="beneficios-footer-art" aria-hidden="true" />
  </section>
}

function GiftIcon() {
  return <svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M8 28h48v29H8zM5 21h54v9H5zM32 21v36M19 21c-9 0-13-14-5-16 7-2 13 8 18 16M45 21c9 0 13-14 5-16-7-2-13 8-18 16" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
}
