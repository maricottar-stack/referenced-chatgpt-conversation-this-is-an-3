import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { AdicionalInsalubridade } from './pages/AdicionalInsalubridade'
import { Avaliacao } from './pages/Avaliacao'
import { AuxilioAlimentacao } from './pages/AuxilioAlimentacao'
import { AuxilioCreche } from './pages/AuxilioCreche'
import { AuxilioTransporte } from './pages/AuxilioTransporte'
import { AtestadoMedico } from './pages/AtestadoMedico'
import { Beneficios } from './pages/Beneficios'
import { Capacitacoes } from './pages/Capacitacoes'
import { Calendario } from './pages/Calendario'
import { CalendarioFeriados } from './pages/CalendarioFeriados'
import { CalendarioRegime } from './pages/CalendarioRegime'
import { CalendarioExcecoes } from './pages/CalendarioExcecoes'
import { Contracheque } from './pages/Contracheque'
import { CursosObrigatorios } from './pages/CursosObrigatorios'
import { CodigosRegulamentos } from './pages/CodigosRegulamentos'
import { Ferias } from './pages/Ferias'
import { Home } from './pages/Home'
import { ListaContatos } from './pages/ListaContatos'
import { Plataformas } from './pages/Plataformas'
import { PlanoTarefas } from './pages/PlanoTarefas'
import { PontoJornada } from './pages/PontoJornada'
import { PrimeiroAcesso } from './pages/PrimeiroAcesso'
import { PrimeiraAvaliacao } from './pages/PrimeiraAvaliacao'
import { RecadastramentoTransporte } from './pages/RecadastramentoTransporte'
import { RessarcimentoSaude } from './pages/RessarcimentoSaude'
import { ResumoAuxilioTransporte } from './pages/ResumoAuxilioTransporte'
import { ResultadoFinal } from './pages/ResultadoFinal'
import { SolicitarAuxilioTransporte } from './pages/SolicitarAuxilioTransporte'
import { SegundaAvaliacao } from './pages/SegundaAvaliacao'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/primeiro-acesso" element={<PrimeiroAcesso />} />
        <Route path="/beneficios" element={<Beneficios />} />
        <Route path="/beneficios/auxilio-alimentacao" element={<AuxilioAlimentacao />} />
        <Route path="/beneficios/auxilio-transporte" element={<AuxilioTransporte />} />
        <Route path="/beneficios/auxilio-transporte/resumo" element={<ResumoAuxilioTransporte />} />
        <Route path="/beneficios/auxilio-transporte/solicitar" element={<SolicitarAuxilioTransporte />} />
        <Route path="/beneficios/auxilio-transporte/recadastramento" element={<RecadastramentoTransporte />} />
        <Route path="/beneficios/ressarcimento-saude" element={<RessarcimentoSaude />} />
        <Route path="/beneficios/auxilio-creche" element={<AuxilioCreche />} />
        <Route path="/beneficios/adicional-insalubridade" element={<AdicionalInsalubridade />} />
        <Route path="/beneficios/atestado-medico" element={<AtestadoMedico />} />
        <Route path="/ferias" element={<Ferias />} />
        <Route path="/contracheque" element={<Contracheque />} />
        <Route path="/cursos-obrigatorios" element={<CursosObrigatorios />} />
        <Route path="/codigos-regulamentos" element={<CodigosRegulamentos />} />
        <Route path="/capacitacoes" element={<Capacitacoes />} />
        <Route path="/calendario" element={<Calendario />} />
        <Route path="/calendario/feriados" element={<CalendarioFeriados />} />
        <Route path="/calendario/regime-especial" element={<CalendarioRegime />} />
        <Route path="/calendario/escala-mista" element={<CalendarioExcecoes />} />
        <Route path="/plataformas" element={<Plataformas />} />
        <Route path="/ponto-e-jornada" element={<PontoJornada />} />
        <Route path="/ponto-e-jornada/espelho" element={<Navigate to="/ponto-e-jornada" replace />} />
        <Route path="/ponto-e-jornada/ajuste-registro" element={<Navigate to="/ponto-e-jornada" replace />} />
        <Route path="/ponto-e-jornada/banco-horas" element={<Navigate to="/ponto-e-jornada" replace />} />
        <Route path="/ponto-e-jornada/primeiro-acesso" element={<Navigate to="/ponto-e-jornada" replace />} />
        <Route path="/avaliacao" element={<Avaliacao />} />
        <Route path="/avaliacao/plano-tarefas" element={<PlanoTarefas />} />
        <Route path="/avaliacao/primeira-avaliacao" element={<PrimeiraAvaliacao />} />
        <Route path="/avaliacao/segunda-avaliacao" element={<SegundaAvaliacao />} />
        <Route path="/avaliacao/resultado-final" element={<ResultadoFinal />} />
        <Route path="/contatos" element={<ListaContatos />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  )
}
