import { BookOpen, Clock3, Gift, GraduationCap, Laptop, type LucideIcon } from 'lucide-react'

export type Section = {
  slug: string
  title: string
  description: string
  icon: LucideIcon
  items: string[]
}

export const sections: Section[] = [
  { slug: 'primeiro-acesso', title: 'Primeiro acesso', description: 'Comece por aqui: os primeiros passos para acessar os sistemas e se organizar.', icon: BookOpen, items: ['Crie e mantenha sua senha em segurança.', 'Confira seus dados cadastrais.', 'Conheça os canais de apoio da sua equipe.'] },
  { slug: 'beneficios', title: 'Benefícios', description: 'Conheça os benefícios disponíveis para você.', icon: Gift, items: ['Consulte regras, documentos e prazos.', 'Tire dúvidas com a área responsável.', 'Acompanhe comunicados internos.'] },
  { slug: 'capacitacoes', title: 'Capacitações', description: 'Encontre trilhas e oportunidades para desenvolver suas competências.', icon: GraduationCap, items: ['Trilhas de aprendizagem', 'Cursos e inscrições', 'Certificados e histórico'] },
  { slug: 'plataformas', title: 'Plataformas digitais', description: 'Acesse os principais ambientes de trabalho.', icon: Laptop, items: ['Portal do Servidor', 'SEI', 'Microsoft Teams'] },
  { slug: 'ponto-e-jornada', title: 'Ponto e jornada', description: 'Entenda como registrar e acompanhar sua jornada.', icon: Clock3, items: ['Registro de ponto', 'Banco de horas', 'Solicitações e ajustes'] },
  { slug: 'avaliacao', title: 'Avaliação do período de experiência', description: 'Acompanhe as etapas e prazos da sua avaliação.', icon: BookOpen, items: ['Etapas da avaliação', 'Prazos importantes', 'Onde buscar orientação'] }
]

export const externalLinks = [
  { label: 'Portal do Servidor', href: 'https://www.gov.br/servidor/pt-br' },
  { label: 'SEI', href: 'https://sei.ebserh.gov.br/sip/login.php?sigla_orgao_sistema=SEDE&sigla_sistema=SEI&infra_url=L3NlaS8=' },
  { label: 'Microsoft Teams', href: 'https://teams.microsoft.com/' }
]
