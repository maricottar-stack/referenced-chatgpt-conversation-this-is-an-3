import { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { ExperienceProgress } from './ExperienceProgress'

export function AppLayout() {
  const location = useLocation()
  const isImmersive = location.pathname.startsWith('/beneficios/') || location.pathname === '/ferias' || location.pathname.startsWith('/calendario') || location.pathname === '/cursos-obrigatorios' || location.pathname === '/codigos-regulamentos' || location.pathname === '/capacitacoes' || location.pathname === '/plataformas' || location.pathname.startsWith('/ponto-e-jornada') || location.pathname.startsWith('/avaliacao') || location.pathname === '/contatos'
  const isExperienceDetail = location.pathname.startsWith('/avaliacao/')

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [location.pathname])

  return <div className={`app-shell${isImmersive ? ' app-shell--immersive' : ''}`}>
    <a className="skip-link" href="#conteudo-principal">Ir para o conteúdo</a>
    {!isImmersive && <header className="topbar">
      <Link className="brand" to="/" aria-label="Ir para a página inicial">
        <span className="brand-mark">H</span>
        <span>HUBRASIL<small>Acolher para Integrar</small></span>
      </Link>
      <span aria-hidden="true" />
    </header>}
    <main className="page" id="conteudo-principal" tabIndex={-1}>{isExperienceDetail && <ExperienceProgress />}<Outlet /></main>
  </div>
}
