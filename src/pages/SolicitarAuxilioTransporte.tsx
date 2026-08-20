import { BadgeCheck, ChevronLeft, ChevronRight, FileText, FolderOpen, Home, Paperclip, Send, SquarePen } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const steps = [
  { label: 'Abrir processo no SEI HUAP', icon: FolderOpen },
  { label: 'Preencher formulário', icon: FileText },
  { label: 'Anexar documentos', icon: Paperclip },
  { label: 'Enviar', icon: Send }
]

const documents = ['Comprovante de residência', 'Formulário de Auxílio Transporte preenchido', 'Documentos adicionais (quando necessário)']

export function SolicitarAuxilioTransporte() {
  const navigate = useNavigate()
  return <section className="transport-request-page">
    <div className="transport-dots transport-dots--side" aria-hidden="true" />
    <nav className="food-benefit-nav" aria-label="Navegação da página">
      <button onClick={() => navigate(-1)} aria-label="Voltar"><ChevronLeft /></button>
      <div className="food-brand" aria-label="HU Brasil"><b><em>HU</em>BRASIL</b><small>HOSPITAIS UNIVERSITÁRIOS FEDERAIS</small></div>
      <Link to="/" aria-label="Ir para o início"><Home /></Link>
    </nav>

    <header className="transport-request-hero">
      <span><SquarePen /></span><div><h1>Solicitar <strong>benefício</strong></h1><i /><p>Solicitação realizada pelo SEI HUAP.</p></div>
    </header>

    <section className="request-steps-card">
      <h2>Como solicitar</h2>
      <ol>{steps.map(({ label, icon: Icon }, index) => <li key={label}><b>{index + 1}</b><p>{label}</p><Icon /></li>)}</ol>
    </section>

    <a className="request-sei-card" href="https://sei.ebserh.gov.br/sip/login.php?sigla_orgao_sistema=SEDE&sigla_sistema=SEI&infra_url=L3NlaS8=" target="_blank" rel="noopener noreferrer"><span className="sei-wordmark">sei!</span><div><h2>Abrir no SEI HUAP</h2><p>Iniciar processo</p></div><ChevronRight /></a>

    <section className="request-documents-card"><h2>Documentos necessários</h2><ul>{documents.map(document => <li key={document}><BadgeCheck /><span>{document}</span></li>)}</ul></section>
    <div className="transport-dots transport-dots--bottom" aria-hidden="true" /><div className="transport-footer-art" aria-hidden="true" />
  </section>
}
