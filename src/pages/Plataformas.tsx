import { ChevronLeft, ChevronRight, ExternalLink, Globe2, Home, Monitor, UserRound } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import aghuxLogo from '../assets/aghux-logo.png'

const platforms=[
  {name:'AGHUX',logo:'AGHUX',tag:'Recursos Humanos',tone:'green',description:'Sistema de gestão de pessoas, capacitações, cadastro de empregados e emissão de certificados.',action:'Acessar',url:'https://aghu-prod.huap-uff.ebserh/aghu/pages/casca/casca.xhtml'},
  {name:'Plataforma 3EC',logo:'3EC',tag:'Capacitações',tone:'blue',description:'Cadastro de empregados, criação de cursos, dúvidas sobre a plataforma e capacitações.',action:'Acessar',url:'https://moodle.hubrasil.gov.br/login/index.php'},
  {name:'Portal do Empregado',logo:'PORTAL DO EMPREGADO',tag:'Recursos Humanos',tone:'green',description:'Consulte contracheque, dados funcionais, benefícios, férias e outras informações.',action:'Acessar',url:'https://sigp.ebserh.gov.br/csp/ebserh/portal/novo/index.csp'},
  {name:'Microsoft Teams',logo:'TEAMS',tag:'Comunicação',tone:'teal',description:'Canal institucional para atendimento rápido, solicitações e comunicação com as equipes.',action:'Abrir',url:'https://teams.microsoft.com/v2/'},
  {name:'SEI',logo:'sei!',tag:'Processos',tone:'yellow',description:'Sistema Eletrônico de Informações para abertura, tramitação e acompanhamento de processos.',action:'Acessar',url:'https://sei.ebserh.gov.br/sip/login.php?sigla_orgao_sistema=SEDE&sigla_sistema=SEI&infra_url=L3NlaS8='},
  {name:'Portal Servidores',logo:'PORTAL',tag:'',tone:'green',description:'Acesse informações institucionais, serviços, normas e conteúdos exclusivos para servidores.',action:'Acessar',url:'https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-sudeste/huap-uff/acesso-a-informacao/servidores'},
]

export function Plataformas(){
  const navigate=useNavigate()
  return <section className="digital-page"><div className="digital-red"/><div className="digital-dots"/><nav className="food-benefit-nav"><button onClick={()=>navigate(-1)} aria-label="Voltar"><ChevronLeft/></button><div className="food-brand"><b><em>HU</em>BRASIL</b><small>HOSPITAIS UNIVERSITÁRIOS FEDERAIS</small></div><Link to="/" aria-label="Início"><Home/></Link></nav><header className="digital-hero"><span><Monitor/><Globe2/></span><div><h1>Plataformas Digitais <strong>Essenciais</strong></h1><p>Acesse rapidamente as principais plataformas utilizadas no dia a dia do <b>HU Brasil.</b></p><i/></div></header><div className="digital-list">{platforms.map(item=><article className={`digital-card ${item.tone}`} key={item.name}><div className="digital-logo">{item.name==='AGHUX'?<img src={aghuxLogo} alt="AGHUX"/>:item.name==='Portal do Empregado'?<UserRound/>:item.name==='Portal Servidores'?<Monitor/>:<strong>{item.logo}</strong>}{item.name!=='AGHUX'&&<small>{item.logo}</small>}</div><div><header><h2>{item.name}</h2>{item.tag&&<span>{item.tag}</span>}</header><p>{item.description}</p></div><a href={item.url||'#acessar'} target={item.url?'_blank':undefined} rel={item.url?'noopener noreferrer':undefined} onClick={event=>{if(!item.url)event.preventDefault()}}><ExternalLink/>{item.action}</a><ChevronRight/></article>)}</div><div className="digital-footer"/></section>
}
