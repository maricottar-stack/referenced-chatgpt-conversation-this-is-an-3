import { CheckCircle2, ChevronLeft, ChevronRight, ExternalLink, HelpCircle, Home, LockKeyhole, ShieldCheck } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

export function PrimeiroAcessoPonto() {
  const navigate = useNavigate()
  return <section className="first-login-page">
    <nav className="food-benefit-nav" aria-label="Navegação da página"><button onClick={() => navigate(-1)} aria-label="Voltar"><ChevronLeft /></button><div className="food-brand" aria-label="HU Brasil"><b><em>HU</em>BRASIL</b><small>HOSPITAIS UNIVERSITÁRIOS FEDERAIS</small></div><Link to="/" aria-label="Ir para o início"><Home /></Link></nav>
    <div className="record-breadcrumb"><Link to="/ponto-e-jornada"><Home />Ponto e Jornada</Link><ChevronRight /><span>Primeiro acesso</span></div>
    <header className="first-login-hero"><span><LockKeyhole /></span><div><small>Acessar com segurança</small><h1>Primeiro acesso</h1><p>Entre somente pelo ambiente oficial.</p></div></header>
    <section className="secure-access-card"><header><ShieldCheck /><div><h2>Acesso seguro</h2><p>Não exibimos nem solicitamos sua senha neste aplicativo.</p></div></header><ol><li><CheckCircle2 /><span>Acesse o Portal do Empregado pelo botão abaixo.</span></li><li><CheckCircle2 /><span>Use a matrícula ou identificação informada pela instituição.</span></li><li><CheckCircle2 /><span>Crie uma senha exclusiva e não compartilhe.</span></li></ol></section>
    <aside className="login-tip forgot"><HelpCircle /><div><h2>Não conseguiu entrar?</h2><p>Solicite recuperação de acesso à equipe de TI. Nunca envie sua senha por mensagem ou e-mail.</p></div></aside>
    <a className="timesheet-portal portal-primary" href="https://sigp.ebserh.gov.br/csp/ebserh/portal/novo/index.csp" target="_blank" rel="noopener noreferrer"><ExternalLink /><span>Abrir Portal do Empregado<small>Ambiente oficial • abre em nova aba</small></span><ChevronRight /></a>
    <div className="timesheet-footer" aria-hidden="true" />
  </section>
}
