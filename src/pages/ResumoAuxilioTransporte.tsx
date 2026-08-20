import { ChevronLeft, ChevronRight, Headphones, Home, Info, MapPin, Percent, UserRound, WalletCards } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const rules = [
  { title: 'Valor do benefício', description: 'Conforme tarifa de acordo com a localização e valor utilizado.', icon: MapPin },
  { title: 'Desconto em folha', description: 'Sobre o vencimento base.', highlight: '5% ou 6%', icon: Percent },
  { title: 'Uso exclusivo', description: 'Para deslocamento residência ↔ trabalho.', icon: UserRound }
]

export function ResumoAuxilioTransporte() {
  const navigate = useNavigate()
  return <section className="transport-summary-page">
    <div className="transport-dots transport-dots--side" aria-hidden="true" />
    <nav className="food-benefit-nav" aria-label="Navegação da página">
      <button onClick={() => navigate(-1)} aria-label="Voltar"><ChevronLeft /></button>
      <div className="food-brand" aria-label="HU Brasil"><b><em>HU</em>BRASIL</b><small>HOSPITAIS UNIVERSITÁRIOS FEDERAIS</small></div>
      <Link to="/" aria-label="Ir para o início"><Home /></Link>
    </nav>

    <header className="transport-summary-hero">
      <span><WalletCards /></span>
      <div><h1>Resumo do <strong>benefício</strong></h1><i /><p>Informações sobre o valor, desconto e regras de utilização.</p></div>
    </header>

    <section className="transport-rules-card">
      <h2>Como funciona</h2>
      <div>{rules.map(({ title, description, highlight, icon: Icon }) => <article key={title}><span><Icon /></span><h3>{title}</h3>{highlight && <strong>{highlight}</strong>}<p>{description}</p></article>)}</div>
    </section>

    <aside className="transport-summary-important"><span><Info /></span><div><h2>Importante</h2><p>Mantenha seu auxílio-transporte atualizado realizando o recadastramento sempre que houver alterações.</p></div></aside>
    <Link className="transport-summary-help" to="/contatos"><span><Headphones /></span><div><h2>Dúvidas?</h2><p>Consulte a <em>Lista de Contatos.</em></p></div><ChevronRight /></Link>
    <div className="transport-dots transport-dots--bottom" aria-hidden="true" /><div className="transport-footer-art" aria-hidden="true" />
  </section>
}
