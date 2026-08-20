import { useState } from 'react'
import { BadgeCheck, ChevronDown, ChevronLeft, ChevronRight, ExternalLink, GraduationCap, Headphones, Home, MonitorPlay, ShieldCheck } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const courses = [
  'Introdução à Proteção de Dados Pessoais',
  'SEI – Módulo Usar',
  'Assédio Moral: como prevenir e combater',
  'Assédio Sexual no Trabalho',
  'Código de Ética e Conduta da Ebserh',
  'Fundamentos de Segurança da Informação e Recursos de TI',
  'Norma Operacional de Controle Disciplinar – Empregados'
]

export function CursosObrigatorios() {
  const navigate = useNavigate()
  const [showCourses, setShowCourses] = useState(false)

  return <section className="required-courses-page">
    <div className="required-courses-red" aria-hidden="true" /><div className="required-courses-dots" aria-hidden="true" />
    <nav className="food-benefit-nav" aria-label="Navegação da página"><button onClick={() => navigate(-1)} aria-label="Voltar"><ChevronLeft /></button><div className="food-brand" aria-label="HU Brasil"><b><em>HU</em>BRASIL</b><small>HOSPITAIS UNIVERSITÁRIOS FEDERAIS</small></div><Link to="/" aria-label="Ir para o início"><Home /></Link></nav>
    <header className="required-courses-hero"><span><GraduationCap /><MonitorPlay /></span><div><small>Desenvolvimento</small><h1>Cursos obrigatórios</h1><p>Acesse os cursos pelas plataformas oficiais.</p></div></header>

    <section className={`required-platform-card${showCourses ? ' open' : ''}`}>
      <div className="required-platform-heading"><span className="required-3ec-logo">3EC</span><div><small>PLATAFORMA PRINCIPAL</small><h2>Plataforma 3EC</h2><p><b>{courses.length} cursos</b> para concluir</p></div></div>
      <button className="required-list-toggle" type="button" aria-expanded={showCourses} onClick={() => setShowCourses(value => !value)}><span>{showCourses ? 'Ocultar cursos' : 'Ver cursos obrigatórios'}</span><ChevronDown /></button>
      {showCourses && <ul>{courses.map(course => <li key={course}><BadgeCheck /><span>{course}</span></li>)}</ul>}
      <a className="required-external-action green" href="https://moodle.hubrasil.gov.br/login/index.php" target="_blank" rel="noopener noreferrer"><ExternalLink /><span>Abrir Plataforma 3EC<small>Site oficial • nova aba</small></span><ChevronRight /></a>
    </section>

    <section className="required-enap-card"><span>enap</span><div><small>CURSO NA ENAP</small><h2>SEI 4.0</h2><p>Curso obrigatório na Escola Virtual.Gov.</p></div><a href="https://www.escolavirtual.gov.br/curso/1052" target="_blank" rel="noopener noreferrer" aria-label="Abrir curso SEI 4.0 na ENAP"><ExternalLink /><span>Abrir curso</span></a></section>
    <aside className="required-security"><ShieldCheck /><p>Use apenas os links oficiais desta página. O aplicativo <b>não solicita sua senha</b>.</p></aside>
    <Link className="required-courses-help" to="/contatos"><span><Headphones /></span><div><h2>Precisa de ajuda?</h2><p>Consulte a Lista de Contatos</p></div><ChevronRight /></Link>
    <div className="required-courses-footer" aria-hidden="true" />
  </section>
}
