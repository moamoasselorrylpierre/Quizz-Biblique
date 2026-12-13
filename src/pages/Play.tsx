import {useEffect,useState} from 'preact/hooks'
import {CATS} from '../game/types'
import type {Q} from '../game/types'
import {pick,record,finish} from '../db/local'
import {qroOk} from '../game/normalize'
import Svg from '../components/svg'
export default ({mode,onExit,onReplay}:{mode:'qcm'|'qro';onExit:()=>void;onReplay:()=>void})=>{
 const [qs,setQs]=useState<Q[]>([]),[i,setI]=useState(0),[sel,setSel]=useState<number[]>([]),[txt,setTxt]=useState(''),[ok,setOk]=useState<boolean|null>(null),[score,setScore]=useState(0),[sid]=useState(()=>crypto.randomUUID())
 useEffect(()=>{pick(20,mode).then(setQs)},[])
 useEffect(()=>{if(qs.length&&i>=qs.length)finish(sid,score,qs.length,mode)},[i])
 if(!qs.length)return null
 if(i>=qs.length)return<main class="wrap center"><h1>{score}/{qs.length}</h1><p>{score==qs.length?'Perfect !':'Bien joué !'}</p><button class="cta" onClick={onReplay}>Rejouer</button><button class="cta" onClick={onExit}>Accueil</button></main>
 const q=qs[i]
 const toggle=(k:number)=>ok===null&&setSel(s=>s.includes(k)?s.filter(x=>x!==k):[...s,k])
 const check=()=>{const g=mode=='qro'?qroOk(txt,q.answers):q.correct.length==sel.length&&q.correct.every(c=>sel.includes(c));setOk(g);if(g)setScore(s=>s+1);record(q.id,sid,g)}
 const next=()=>{setI(i+1);setSel([]);setTxt('');setOk(null)}
 const can=mode=='qro'?!!txt.trim():!!sel.length
 return<main class="wrap">
  <div class="bar"><span>{i+1}/{qs.length}</span><button class="ghost" onClick={onExit}>✕</button></div>
  <div class="prog"><i style={{width:`${i/qs.length*100}%`}}/></div>
  <Svg k={q.svg}/>
  <small>{CATS[q.category]}</small>
  <h2>{q.prompt}</h2>
  {mode=='qro'?<input class={`in ${ok===null?'':ok?'good':'bad'}`} value={txt} readOnly={ok!==null} autoFocus placeholder="Votre réponse" onInput={e=>setTxt((e.target as HTMLInputElement).value)} onKeyDown={e=>e.key=='Enter'&&(ok===null?can&&check():next())}/>
  :<><p class="hint">{q.correct.length>1?`${q.correct.length} bonnes réponses`:'1 bonne réponse'}</p>
  {q.choices.map((c,k)=><button class={`opt ${sel.includes(k)?'on':''} ${ok!==null?(q.correct.includes(k)?'good':sel.includes(k)?'bad':''):''}`} onClick={()=>toggle(k)}>{c}</button>)}</>}
  {ok===null?<button class="cta" disabled={!can} onClick={check}>Valider</button>:<><p class={ok?'yes':'no'}><b>{ok?'Correct':'Raté'}</b>{mode=='qro'&&!ok&&<> — Réponse : {q.answers[0]}</>} — {q.explanation} <em>({q.reference})</em></p><button class="cta" onClick={next}>{i+1<qs.length?'Suivant':'Résultat'}</button></>}
 </main>
}