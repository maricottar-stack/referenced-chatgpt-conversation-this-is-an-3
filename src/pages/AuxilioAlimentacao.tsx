import { BadgePercent, Check, ChevronLeft, ChevronRight, ClipboardCheck, CreditCard, Headphones, Home, Utensils } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const options = [
  '100% do valor - Auxílio Refeição; para utilização exclusivamente em lanchonetes e restaurantes;',
  '100% do valor - Auxílio Alimentação; para utilização exclusivamente em mercados, para aquisição de gêneros alimentícios;',
  '50% do valor - Auxílio Refeição e 50% do valor - Auxílio Alimentação;',
  'O empregado que tem 2 (dois) vínculos públicos e já recebe auxílio alimentação terá que optar por um só.'
]

export function AuxilioAlimentacao() {
  const navigate = useNavigate()
  return <section className="food-benefit-page">
    <div className="food-benefit-dots" aria-hidden="true" />
    <nav className="food-benefit-nav" aria-label="Navegação da página">
      <button onClick={() => navigate(-1)} aria-label="Voltar"><ChevronLeft /></button>
      <div className="food-brand" aria-label="HU Brasil"><b><em>HU</em>BRASIL</b><small>HOSPITAIS UNIVERSITÁRIOS FEDERAIS</small></div>
      <Link to="/" aria-label="Ir para o início"><Home /></Link>
    </nav>
    <header className="food-benefit-hero"><span><Utensils /></span><div><h1>Auxílio Alimentação</h1><i /></div></header>
    <article className="food-summary food-card">
      <h2>Resumo do benefício</h2>
      <div className="food-summary-grid">
        <div className="food-summary-item"><span><CreditCard /></span><div><small>Valor do benefício</small><strong>R$ 1.000,00</strong><p>Valor mensal</p></div></div>
        <div className="food-summary-item"><span><BadgePercent /></span><div><small>Desconto em folha</small><strong>1%</strong><p>R$ 10,00</p></div></div>
      </div>
    </article>
    <article className="food-about food-card">
      <div className="food-card-heading"><span><CreditCard /></span><div><h2>Sobre o benefício</h2><p>O benefício é pago via cartão magnético, e pode ser solicitado nas seguintes formas:</p></div></div>
      <ul>{options.map(option => <li key={option}><span><Check /></span><p>{option}</p></li>)}</ul>
    </article>
    <a className="food-action food-card" href="https://sigp.ebserh.gov.br/csp/ebserh/portal/novo/index.csp" target="_blank" rel="noopener noreferrer"><span><ClipboardCheck /></span><div><h2>Como solicitar?</h2><p>A opção será realizada no Portal do Empregado.<br />Informações serão encaminhadas por e-mail.</p></div><ChevronRight /></a>
    <Link className="food-help" to="/contatos"><span><Headphones /></span><div><h2>Precisa de ajuda?</h2><p>Consulte a Lista de Contatos.</p></div><ChevronRight /></Link>
    <div className="food-footer-art" aria-hidden="true" />
  </section>
}
