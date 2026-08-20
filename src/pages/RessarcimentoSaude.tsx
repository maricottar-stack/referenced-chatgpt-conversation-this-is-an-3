import { BadgeCheck, ChevronLeft, ChevronRight, CircleDollarSign, Contact, FileText, HeartPulse, Home, Info, Percent, UserRound } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const documents = [
  { label: 'Comprovante de pagamento da mensalidade', icon: FileText },
  { label: 'Carteirinha do plano de saúde', icon: Contact },
  { label: 'Comprovante de vínculo do dependente (quando aplicável)', icon: UserRound }
]

export function RessarcimentoSaude() {
  const navigate = useNavigate()
  return <section className="health-refund-page">
    <div className="health-dots health-dots--side" aria-hidden="true" />
    <nav className="food-benefit-nav health-nav" aria-label="Navegação da página">
      <button onClick={() => navigate(-1)} aria-label="Voltar"><ChevronLeft /></button>
      <div className="food-brand" aria-label="HU Brasil"><b><em>HU</em>BRASIL</b><small>HOSPITAIS UNIVERSITÁRIOS FEDERAIS</small></div>
      <Link to="/" aria-label="Ir para o início"><Home /></Link>
    </nav>

    <header className="health-refund-hero">
      <span><HeartPulse /></span>
      <div><h1>Ressarcimento do plano de saúde particular</h1><i /><p>Informações sobre o benefício de ressarcimento do plano de saúde particular.</p></div>
    </header>

    <article className="health-summary health-card">
      <h2>Resumo do benefício</h2>
      <div className="health-summary-grid">
        <div className="health-summary-item"><span><Percent /></span><div><strong>50%</strong><b>Ressarcimento</b><p>sobre o valor da mensalidade</p></div></div>
        <div className="health-summary-item"><span><CircleDollarSign /></span><div><strong>R$ 202,61</strong><b>Valor máximo mensal</b><p>por beneficiário</p></div></div>
      </div>
    </article>

    <a className="health-request health-card" href="https://sei.ebserh.gov.br/sip/login.php?sigla_orgao_sistema=SEDE&sigla_sistema=SEI&infra_url=L3NlaS8=" target="_blank" rel="noopener noreferrer">
      <span className="sei-mark">sei!</span><div><h2>Como solicitar o benefício?</h2><p>Processo realizado pelo SEI HUAP.</p></div><ChevronRight />
    </a>

    <article className="health-documents health-card">
      <h2>Documentos necessários</h2>
      <ul>{documents.map(({ label, icon: Icon }) => <li key={label}><span className="health-doc-icon"><Icon /></span><BadgeCheck /><p>{label}</p></li>)}</ul>
    </article>

    <aside className="health-important"><span><Info /></span><div><h2>Importante</h2><p>O ressarcimento é realizado mensalmente, após análise e aprovação da documentação.</p></div></aside>
    <div className="health-dots health-dots--bottom" aria-hidden="true" />
    <div className="health-footer-art" aria-hidden="true" />
  </section>
}
