import { Bus, ChevronLeft, ChevronRight, FilePenLine, Home, RefreshCw, WalletCards } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const topics = [
  { title: 'Resumo do benefício', description: 'Valor, desconto e regras de utilização.', icon: WalletCards, to: '/beneficios/auxilio-transporte/resumo' },
  { title: 'Solicitar benefício', description: 'Faça sua solicitação pelo SEI HUAP.', icon: FilePenLine, to: '/beneficios/auxilio-transporte/solicitar' },
  { title: 'Recadastramento', description: 'Atualize seus dados sempre que houver alterações.', icon: RefreshCw, to: '/beneficios/auxilio-transporte/recadastramento' }
]

export function AuxilioTransporte() {
  const navigate = useNavigate()

  return <section className="transport-page">
    <div className="transport-dots transport-dots--side" aria-hidden="true" />
    <nav className="food-benefit-nav" aria-label="Navegação da página">
      <button onClick={() => navigate(-1)} aria-label="Voltar"><ChevronLeft /></button>
      <div className="food-brand" aria-label="HU Brasil"><b><em>HU</em>BRASIL</b><small>HOSPITAIS UNIVERSITÁRIOS FEDERAIS</small></div>
      <Link to="/" aria-label="Ir para o início"><Home /></Link>
    </nav>

    <header className="transport-hero">
      <span><Bus /></span>
      <div><h1>Auxílio <strong>Transporte</strong></h1><i /><p>Informações sobre o benefício de auxílio transporte.</p></div>
    </header>

    <div className="transport-topics">
      {topics.map(({ title, description, icon: Icon, to }, index) => to ? <Link to={to} className="transport-card" key={title}><span><Icon /></span><div><h2>{title}</h2><p>{description}</p></div><ChevronRight /></Link> : <a href={`#topico-${index + 1}`} className="transport-card" key={title} onClick={event => event.preventDefault()}><span><Icon /></span><div><h2>{title}</h2><p>{description}</p></div><ChevronRight /></a>)}
    </div>

    <div className="transport-dots transport-dots--bottom" aria-hidden="true" />
    <div className="transport-footer-art" aria-hidden="true" />
  </section>
}
