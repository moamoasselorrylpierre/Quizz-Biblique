import {useState} from 'preact/hooks'
import Svg from '../components/svg'
import type {Mode} from '../game/types'
const M:[Mode,string][]=[['qcm','QCM'],['qro','Réponse ouverte'],['scramble','Lettres mélangées'],['random','Random']]
const D:[number,string][]=[[0,'20 questions'],[1,'1 min'],[2,'2 min'],[3,'3 min']]
export default ({onPlay}:{onPlay:(m:Mode,t:number)=>void})=>{
 const [t,setT]=useState(0)
 return<main class="wrap center nv"><Svg k="cross"/><h1>Quiz Biblique</h1><p>Testez vos connaissances de la Bible et de l’Église.</p>
 <div class="seg">{D.map(([d,l])=><button class={d==t?'on':''} onClick={()=>setT(d)}>{l}</button>)}</div>
 {M.map(([m,l])=><button class="cta" onClick={()=>onPlay(m,t)}>{t?`${l} — ${t} min`:`${l} (20)`}</button>)}</main>
}