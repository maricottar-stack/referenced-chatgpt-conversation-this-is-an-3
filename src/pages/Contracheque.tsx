import { Check, DollarSign, ExternalLink, FileText, Home, Info, LockKeyhole } from 'lucide-react'
import { Link } from 'react-router-dom'
import souGovLogo from '../assets/sougov-logo.png'

const items = ['Remuneração', 'Valor líquido', 'Descontos', 'Histórico mensal de contracheques']

export function Contracheque() {
  return <section className="contracheque-page">
    <div className="contracheque-nav"><Link to="/" aria-label="Voltar para a página inicial">‹</Link><Link to="/" aria-label="Ir para início"><Home size={20} /></Link></div>
    <div className="contracheque-hero"><span><FileText /><b><DollarSign /></b></span><div><h1>Contracheque</h1><i /><p>Consulte valores, descontos e histórico mensal.</p></div></div>
    <a className="pay-primary" href="https://www.gov.br/servidor/pt-br/assuntos/sou-gov" target="_blank" rel="noopener noreferrer"><span><img src={souGovLogo} alt="SouGov.br" /></span><div><small>Acesso principal</small><strong>Abrir SouGov.br</strong><p>Consultar meu contracheque</p></div><ExternalLink /></a>
    <article className="pay-card pay-summary"><span className="pay-icon"><DollarSign /></span><div><h2>Você encontra</h2><ul>{items.map(item => <li key={item}><Check />{item}</li>)}</ul></div></article>
    <a className="pay-card pay-access pay-access-link" href="https://www.gov.br/servidor/pt-br/assuntos/sou-gov" target="_blank" rel="noopener noreferrer" aria-label="Abrir o SouGov.br para consultar o contracheque"><span className="pay-icon"><LockKeyhole /></span><div><header><h2>Como acessar</h2><span>Abrir SouGov.br <ExternalLink /></span></header><div className="pay-steps"><Step step="1" text={<>Abra o <strong>SouGov.br</strong></>} /><Step step="2" text={<>Entre com sua conta <strong>Gov.br</strong></>} /><Step step="3" text={<>Selecione <strong>Contracheque</strong></>} /></div></div></a>
    <aside className="pay-availability"><Info /><p>Disponível após o processamento da folha de pagamento.</p></aside>
    <div className="contracheque-footer-art" aria-hidden="true" />
  </section>
}

function Step({ step, text }: { step: string; text: React.ReactNode }) {
  return <div><span className="step-icon"><b>{step}</b></span><p>{text}</p></div>
}
