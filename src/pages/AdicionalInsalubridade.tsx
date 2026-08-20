import { Check, ChevronLeft, ChevronRight, ClipboardList, CreditCard, FileCheck2, Home, Info, MessageSquare, RefreshCw, Search, ShieldPlus } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const steps = [
  { title: 'Avaliação do ambiente', description: 'A equipe verifica as condições de trabalho.', icon: Search },
  { title: 'Emissão do laudo', description: 'A USOST/DivGP registra o resultado técnico.', icon: ClipboardList },
  { title: 'Inclusão no pagamento', description: 'O adicional entra automaticamente no contracheque.', icon: CreditCard },
  { title: 'Nova avaliação', description: 'Somente se as condições do ambiente mudarem.', icon: RefreshCw }
]

export function AdicionalInsalubridade() {
  const navigate = useNavigate()
  return <section className="hazard-page">
    <div className="hazard-dots hazard-dots--left" aria-hidden="true" /><div className="hazard-dots hazard-dots--right" aria-hidden="true" />
    <nav className="food-benefit-nav health-nav" aria-label="Navegação da página">
      <button onClick={() => navigate(-1)} aria-label="Voltar"><ChevronLeft /></button>
      <div className="food-brand" aria-label="HU Brasil"><b><em>HU</em>BRASIL</b><small>HOSPITAIS UNIVERSITÁRIOS FEDERAIS</small></div>
      <Link to="/" aria-label="Ir para o início"><Home /></Link>
    </nav>

    <header className="hazard-hero">
      <span><ShieldPlus /></span>
      <div><h1>Adicional de <strong>Insalubridade</strong></h1><i /><p>Entenda como o pagamento é definido.</p></div>
    </header>

    <section className="hazard-highlight hazard-highlight--simple">
      <span className="hazard-megaphone"><FileCheck2 /></span>
      <div><small>Processo automático</small><h2>Você não precisa solicitar</h2><p>O pagamento começa após a emissão do laudo técnico pela <b>USOST/DivGP.</b></p></div>
      <span className="hazard-file"><FileCheck2 /><i><Check /></i></span>
    </section>

    <section className="hazard-process">
      <header><span><Search /></span><div><h2>Como funciona</h2><p>O processo ocorre em quatro etapas.</p></div></header>
      <ol>{steps.map(({ title, description, icon: Icon }, index) => <li key={title}><b>{index + 1}</b><span><Icon /></span><div><h3>{title}</h3><p>{description}</p></div></li>)}</ol>
    </section>

    <aside className="hazard-note"><Info /><p><b>Valor:</b> definido pelo grau indicado no laudo — mínimo, médio ou máximo.</p></aside>
    <Link className="hazard-help" to="/contatos"><span><MessageSquare /></span><div><h2>Falar com a equipe</h2><p>Consulte os contatos da USOST/DivGP.</p></div><ChevronRight /></Link>
    <div className="hazard-dots hazard-dots--bottom" aria-hidden="true" /><div className="health-footer-art" aria-hidden="true" />
  </section>
}
