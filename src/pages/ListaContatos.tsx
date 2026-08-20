import { Building2, ChevronDown, ChevronLeft, GraduationCap, HandHeart, Headphones, Home, Info, Mail, Phone, UserRound, UsersRound } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

type Contact = { name:string; role:string; email?:string; phone?:string; officePhone?:string }
type Sector = { name:string; description:string; icon:typeof UsersRound; tone:string; contacts:Contact[]; note?:string }
const contacts = (rows:string[][]):Contact[] => rows.map(([name,role,email,phone,officePhone]) => ({name,role,email,phone,officePhone}))
const basic = (names:string[]):Contact[] => names.map(name => ({name,role:'Consulte o canal institucional'}))

const udp = contacts([
  ['Juliana Fernandes','Chefe da Unidade de Desenvolvimento de Pessoal','juliana.fernandes@hubrasil.ebserh.gov.br','(21) 98123-4567','(21) 2629-1234'],
  ['Rafael Lima','Analista de Desenvolvimento','rafael.lima@hubrasil.ebserh.gov.br','(21) 98765-4321','(21) 2629-1235'],
  ['Carla Souza','Especialista em Capacitação','carla.souza@hubrasil.ebserh.gov.br','(21) 98912-3456','(21) 2629-1236'],
  ['Marcos Vinícius','Assistente Administrativo','marcos.vinicius@hubrasil.ebserh.gov.br','(21) 97531-2468','(21) 2629-1237'],
  ['Fernanda Alves','Estagiária','fernanda.alves@hubrasil.ebserh.gov.br','(21) 97123-7890','(21) 2629-1238'],
])
const uapPeople = contacts([
  ['Ana Paula Silva','Chefe da Unidade de Administração de Pessoal (Gestão de Pessoas)','anapaula.silva@hubrasil.ebserh.gov.br','(21) 98123-4567','(21) 2629-1234'],
  ['Carlos Eduardo Mendes','Analista de Gestão de Pessoas','carlos.mendes@hubrasil.ebserh.gov.br','(21) 98765-4321','(21) 2629-1235'],
  ['Mariana Oliveira','Técnica Administrativa','mariana.oliveira@hubrasil.ebserh.gov.br','(21) 98912-3456','(21) 2629-1236'],
  ['Juliana Costa','Assistente de Administração de Pessoal','juliana.costa@hubrasil.ebserh.gov.br','(21) 97531-2468','(21) 2629-1237'],
  ['Ricardo Ferreira','Estagiário','ricardo.ferreira@hubrasil.ebserh.gov.br','(21) 97123-7890','(21) 2629-1238'],
])
const benefits = contacts([
  ['Beatriz Carvalho','Chefe da Unidade (Benefícios e Folha)','beatriz.carvalho@hubrasil.ebserh.gov.br','(21) 98123-4567','(21) 2629-1234'],
  ['Fernanda Lima','Analista de Benefícios','fernanda.lima@hubrasil.ebserh.gov.br','(21) 98765-4321','(21) 2629-1235'],
  ['Rodrigo Souza','Analista de Folha de Pagamento','rodrigo.souza@hubrasil.ebserh.gov.br','(21) 98912-3456','(21) 2629-1236'],
  ['Patrícia Gomes','Técnico em Folha de Pagamento','patricia.gomes@hubrasil.ebserh.gov.br','(21) 97531-2468','(21) 2629-1237'],
  ['Lucas Martins','Assistente Administrativo','lucas.martins@hubrasil.ebserh.gov.br','(21) 97123-7890','(21) 2629-1238'],
])
const sectors:Sector[] = [
  {name:'DivGP',description:'Divisão de Gestão de Pessoas',icon:UsersRound,tone:'green',contacts:basic(['Ana Paula Silva','Carlos Eduardo Mendes'])},
  {name:'UDP',description:'Unidade de Desenvolvimento de Pessoal',icon:GraduationCap,tone:'blue',contacts:udp},
  {name:'UAP (Gestão de Pessoas)',description:'Unidade de Administração de Pessoal (Gestão de Pessoas)',icon:Building2,tone:'orange',contacts:uapPeople},
  {name:'UAP (Benefícios e Folha)',description:'Unidade de Administração de Pessoal (Benefícios e Folha)',icon:HandHeart,tone:'red',contacts:benefits},
  {name:'Contato Recepção DivGP',description:'Recepção da Divisão de Gestão de Pessoas',icon:Headphones,tone:'yellow',contacts:contacts([['Juliana Costa','Recepcionista','recepcao.divgp@hubrasil.ebserh.gov.br','(21) 99745-6789','(21) 2629-1230']]),note:'Horário de atendimento: Segunda a Sexta-feira, de 7h às 17h.'},
]

export function ListaContatos(){
  const nav=useNavigate(), [open,setOpen]=useState('')
  return <section className="contacts-page"><div className="contacts-color-shape"/><nav className="food-benefit-nav"><button onClick={()=>nav(-1)}><ChevronLeft/></button><div className="food-brand"><b><em>HU</em>BRASIL</b><small>HOSPITAIS UNIVERSITÁRIOS FEDERAIS</small></div><Link to="/"><Home/></Link></nav><header className="contacts-hero"><span><UsersRound/><Headphones/></span><div><h1>Lista de Contatos</h1><p>Encontre aqui os principais contatos HU Brasil para tirar dúvidas e obter suporte.</p><i/></div></header><div className="sector-list">{sectors.map(s=><article className={`sector-card ${s.tone} ${open===s.name?'open':''}`} key={s.name}><button onClick={()=>setOpen(open===s.name?'':s.name)}><span><s.icon/></span><div><h2>{s.name}</h2><p>{s.description}</p><small>{s.contacts.length} {s.contacts.length===1?'contato':'contatos'}</small></div><ChevronDown/></button>{open===s.name&&<div className="contact-people">{s.contacts.map(c=><article key={c.name}><span><UserRound/></span><div><h3>{c.name}</h3><p>{c.role}</p>{c.email&&<a href={`mailto:${c.email}`}>{c.email}</a>}</div>{c.phone&&<div className="contact-numbers"><a href={`tel:${c.phone.replace(/\D/g,'')}`}><Phone/>{c.phone}</a>{c.officePhone&&<a href={`tel:${c.officePhone.replace(/\D/g,'')}`}><Mail/>{c.officePhone}</a>}</div>}</article>)}{s.note&&<p className="contact-note"><Info/>{s.note}</p>}</div>}</article>)}</div>
<a className="teams-help" href="https://teams.microsoft.com/v2/" target="_blank" rel="noopener noreferrer" aria-label="Abrir atendimento no Microsoft Teams"><Info/><div><h2>Precisa de atendimento rápido?</h2><p>Utilize nosso canal institucional de atendimento via TEAMS.</p></div><strong>Microsoft<br/>Teams</strong></a>
<div className="contacts-footer"/></section>
}
