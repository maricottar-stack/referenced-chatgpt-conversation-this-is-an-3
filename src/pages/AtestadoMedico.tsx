import { BadgeCheck, ChevronLeft, ChevronRight, Clock3, FilePlus2, Home, Info, Mail, Phone, Send } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

export function AtestadoMedico() {
  const navigate = useNavigate()
  return <section className="medical-note-page">
    <div className="medical-red-shape" aria-hidden="true" /><div className="medical-dots medical-dots--side" aria-hidden="true" />
    <nav className="food-benefit-nav medical-nav" aria-label="Navegação da página">
      <button onClick={() => navigate(-1)} aria-label="Voltar"><ChevronLeft /></button>
      <div className="food-brand" aria-label="HU Brasil"><b><em>HU</em>BRASIL</b><small>HOSPITAIS UNIVERSITÁRIOS FEDERAIS</small></div>
      <Link to="/" aria-label="Ir para o início"><Home /></Link>
    </nav>

    <header className="medical-note-hero">
      <span><FilePlus2 /></span>
      <div><h1>Apresentação de <strong>atestado médico</strong></h1><p>Informações sobre a apresentação de atestado médico.</p></div>
    </header>

    <section className="medical-deadline">
      <span><Clock3 /></span>
      <div><small>Prazo para envio</small><strong>Até 72 horas</strong><p>após o início do afastamento.<br />Envie o atestado à <b>USOST/DivGP.</b></p></div>
    </section>

    <section className="medical-channels">
      <header><span><Send /></span><div><h2>Onde enviar</h2><i /></div></header>
      <div className="medical-contact-card">
        <a href="mailto:sostsaude.huap@hubrasil.ebserh.gov.br"><span><Mail /></span><div><strong>E-mail</strong><p>sostsaude.huap@hubrasil.ebserh.gov.br</p></div><ChevronRight /></a>
        <a href="tel:26299080"><span><Phone /></span><div><strong>Telefone</strong><p>2629-9080</p></div><ChevronRight /></a>
      </div>
    </section>

    <aside className="medical-important">
      <header><span><Info /></span><h2>Importante</h2></header>
      <ul><li><BadgeCheck /><p>O envio fora do prazo pode impactar a análise do afastamento.</p></li><li><BadgeCheck /><p>Em caso de dúvidas, entre em contato com a <b>USOST/DivGP.</b></p></li></ul>
    </aside>
    <div className="medical-dots medical-dots--bottom" aria-hidden="true" /><div className="health-footer-art" aria-hidden="true" />
  </section>
}
