import { BadgeCheck, Baby, CalendarDays, ChevronLeft, ChevronRight, CreditCard, FileText, Home, Info, UserRound, WalletCards } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const documents = [
  { label: 'Comprovante de matrícula da criança na instituição', icon: FileText },
  { label: 'Comprovante de pagamento das mensalidades', icon: CreditCard },
  { label: 'Certidão de nascimento ou documento que comprove a dependência legal da criança (até 7 anos incompletos)', icon: UserRound }
]

export function AuxilioCreche() {
  const navigate = useNavigate()
  return <section className="health-refund-page childcare-page">
    <div className="health-dots health-dots--side childcare-dots" aria-hidden="true" />
    <nav className="food-benefit-nav health-nav" aria-label="Navegação da página">
      <button onClick={() => navigate(-1)} aria-label="Voltar"><ChevronLeft /></button>
      <div className="food-brand" aria-label="HU Brasil"><b><em>HU</em>BRASIL</b><small>HOSPITAIS UNIVERSITÁRIOS FEDERAIS</small></div>
      <Link to="/" aria-label="Ir para o início"><Home /></Link>
    </nav>

    <header className="health-refund-hero childcare-hero">
      <span><Baby /></span>
      <div><h1>Auxílio Creche</h1><i /><p>Informações sobre o benefício de auxílio creche.</p></div>
    </header>

    <article className="health-summary health-card childcare-summary">
      <h2>Resumo do benefício</h2>
      <div className="health-summary-grid">
        <div className="health-summary-item"><span><WalletCards /></span><div><p className="summary-label">Valor do benefício</p><strong>R$ 515,34</strong><p>por dependente</p></div></div>
        <div className="health-summary-item"><span><CalendarDays /></span><div><p className="summary-label">Pagamento</p><strong>Mensal</strong><p>junto à folha de pagamento</p></div></div>
      </div>
    </article>

    <a className="health-request health-card" href="https://sei.ebserh.gov.br/sip/login.php?sigla_orgao_sistema=SEDE&sigla_sistema=SEI&infra_url=L3NlaS8=" target="_blank" rel="noopener noreferrer">
      <span className="sei-mark">sei!</span><div><h2>Como solicitar o benefício?</h2><p>Processo realizado pelo SEI HUAP.</p></div><ChevronRight />
    </a>

    <article className="health-documents health-card childcare-documents">
      <h2>Documentos necessários</h2>
      <ul>{documents.map(({ label, icon: Icon }) => <li key={label}><span className="health-doc-icon"><Icon /></span><BadgeCheck /><p>{label}</p></li>)}</ul>
    </article>

    <aside className="health-important"><span><Info /></span><div><h2>Importante</h2><p>O benefício é pago mediante apresentação da documentação comprobatória e está sujeito à análise da área responsável.</p></div></aside>
    <div className="health-dots health-dots--bottom" aria-hidden="true" />
    <div className="health-footer-art" aria-hidden="true" />
  </section>
}
