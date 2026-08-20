import { CalendarCheck2, CalendarDays, ChevronDown, ChevronLeft, Clock3, Flag, Home, Info, MapPin, ShieldCheck, UserRound, UserRoundX } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const holidays=[['01/01/2026','Confraternização Universal','Nacional'],['17/02/2026','Carnaval','Estadual'],['03/04/2026','Paixão de Cristo','Nacional'],['21/04/2026','Tiradentes','Nacional'],['23/04/2026','São Jorge','Estadual'],['01/05/2026','Dia do Trabalhador','Nacional'],['24/06/2026','São João','Municipal'],['07/09/2026','Independência do Brasil','Nacional'],['12/10/2026','Nossa Sra. Aparecida','Nacional'],['02/11/2026','Finados','Nacional'],['15/11/2026','Proclamação da República','Nacional'],['20/11/2026','Dia da Consciência Negra','Nacional'],['25/12/2026','Natal','Nacional']]
const special=[['CH - REGIME 20H',84,76,88,76,80,84,92,84,84,84,76,88],['CH - REGIME 24H',104,92,104,92,100,100,108,104,100,104,92,104],['CH - REGIME 30H',126,114,132,114,120,126,138,126,126,126,114,132],['CH - REGIME 36H',156,138,156,138,150,156,162,156,150,156,138,156],['CH - REGIME 40H',168,152,176,152,160,168,184,168,168,168,152,176]]
const mixed=[['CH - REGIME 20H','10,5','9,5','11,0','9,5','10,0','10,5','11,5','10,5','10,5','10,5','9,5','11,0'],['CH - REGIME 24H','8,5','7,5','8,5','7,5','8,0','8,5','9,0','8,5','8,5','8,5','7,5','8,5'],['CH - REGIME 30H','7,7','6,7','7,7','6,7','7,0','7,7','8,3','7,7','7,7','7,7','6,7','7,7'],['CH - REGIME 36H','11,5','10,0','12,5','11,5','12,5','12,5','13,5','13,0','12,5','13,0','11,5','12,5'],['CH - REGIME 40H','14,0','12,7','14,7','12,7','13,3','14,0','15,3','14,0','14,0','14,0','12,7','14,0']]
const months=['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ']

function HoursTable({rows,tone}:{rows:(string|number)[][];tone:string}){return <div className={`inline-hours ${tone}`}><div className="table-scroll"><table><thead><tr><th>CH - REGIME</th>{months.map(m=><th key={m}>{m}</th>)}</tr></thead><tbody>{rows.map(r=><tr key={r[0]}>{r.map((v,i)=>i===0?<th key={i}>{v}</th>:<td key={i}>{v}</td>)}</tr>)}</tbody></table></div><p><Info/>As quantidades podem estar sujeitas a alterações conforme a legislação vigente.</p></div>}

export function Calendario(){
  const nav=useNavigate(),[open,setOpen]=useState(-1)
  const cards=[
    {title:'Feriados considerados',text:'Consulte os feriados nacionais, estaduais e municipais de 2026.',icon:CalendarCheck2,tone:'green',content:<div className="inline-holidays"><header><span><CalendarCheck2/>DATA</span><span><Flag/>FERIADO</span><span><MapPin/>ABRANGÊNCIA</span></header>{holidays.map(h=><div key={h[0]}><b>{h[0]}</b><span>{h[1]}</span><em className={h[2].toLowerCase()}>● &nbsp;{h[2]}</em></div>)}</div>},
    {title:'Regime Especial',text:'Quantidade de plantões por mês (plantonista e/ou escala mista).',icon:UserRound,tone:'blue',content:<HoursTable rows={special} tone="green"/>},
    {title:'Escala Mista / Exceções',text:'Quantidade de plantões por mês (plantonista e/ou escala mista) - Exceto.',icon:UserRoundX,tone:'orange',content:<HoursTable rows={mixed} tone="orange"/>},
  ]
  return <section className="calendar-page"><Nav nav={nav}/><header className="calendar-hero"><span><CalendarDays/><Clock3/></span><div><h1>Calendário <b>2026</b></h1><p>Distribuição de Carga Horária Mensal</p><strong>(EMPREGADOS HUBRASIL)</strong><i/></div></header><div className="calendar-cards">{cards.map((c,index)=>{const active=open===index;return <article className={`${c.tone} ${active?'open':''}`} key={c.title}><button onClick={()=>setOpen(active?-1:index)}><span><c.icon/></span><div><h2>{c.title}</h2><p>{c.text}</p></div><ChevronDown/></button>{active&&<div className="calendar-inline-content">{c.content}</div>}</article>})}</div><aside className="calendar-legal"><ShieldCheck/><p>As informações acima seguem a legislação vigente e são <b>referência para o cálculo da carga horária mensal.</b></p></aside><Footer/></section>
}
export function Nav({nav}:{nav:(n:number)=>void}){return <nav className="food-benefit-nav"><button onClick={()=>nav(-1)}><ChevronLeft/></button><div className="food-brand"><b><em>HU</em>BRASIL</b><small>HOSPITAIS UNIVERSITÁRIOS FEDERAIS</small></div><Link to="/"><Home/></Link></nav>}
export function Footer(){return <div className="calendar-footer"/>}
