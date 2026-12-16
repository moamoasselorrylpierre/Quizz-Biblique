import {useEffect,useMemo,useState} from 'preact/hooks'
import {CATS,label} from '../game/types'
import type {Q,Mode} from '../game/types'
import {pick,pickRev,record,finish} from '../db/local'
import {qroOk,norm} from '../game/normalize'
import Svg from '../components/svg'
import Confetti from '../components/fx/Confetti'
type M='qcm'|'qro'|'scramble'
type It={q:Q;m:M}
const flat=(s:string)=>norm(s).replace(/ /g,'')
const okS=(q:Q)=>flat(q.answers[0]).length<=15
const shuf=(w:string)=>{let a=w.split('');for(let t=0;t<9;t++){a.sort(()=>Math.random()-.5);if(a.join('')!=w)break}return a}
const fmt=(l:number)=>`${Math.floor(l/60)}:${String(l%60).padStart(2,'0')}`
async function build(mode:Mode,n:number):Promise<It[]>{
 if(mode=='revf'||mode=='reva')return(await pickRev(mode=='revf',n)).map(q=>({q,m:'qcm' as M}))
 if(mode!='random')return(await pick(n,mode=='qcm'?'qcm':'qro',mode=='scramble'?okS:undefined)).map(q=>({q,m:mode}))
 const [a,b]=await Promise.all([pick(n,'qcm'),pick(n,'qro',okS)]),r:It[]=[],ms:M[]=['qcm','qro','scramble']
 while(r.length<n&&(a.length||b.length)){const m=ms[Math.random()*3|0],q=m=='qcm'?a.shift():b.shift();if(q)r.push({q,m})}
 return r
}
export default ({mode,t,onExit,onReplay}:{mode:Mode;t:number;onExit:()=>void;onReplay:()=>void})=>{
 const [its,setIts]=useState<It[]>([]),[ld,setLd]=useState(false),[i,setI]=useState(0),[sel,setSel]=useState<number[]>([]),[txt,setTxt]=useState(''),[ch,setCh]=useState<number[]>([]),[ok,setOk]=useState<boolean|null>(null),[score,setScore]=useState(0),[left,setLeft]=useState(t*60),[bonus,setBonus]=useState(false),[sid]=useState(()=>crypto.randomUUID())
 const done=its.length>0&&(i>=its.length||(t>0&&left<=0))
 useEffect(()=>{build(mode,t?999:20).then(r=>{setIts(r);setLd(true)})},[])
 useEffect(()=>{if(!t||!its.length||done)return;const h=setInterval(()=>setLeft(l=>l-1),1000);return()=>clearInterval(h)},[its.length,done])
 useEffect(()=>{if(done)finish(sid,score,t?i+(ok!==null?1:0):its.length,t?`${mode}:${t}m`:mode).then(setBonus)},[done])
 const cur=its[i],L=useMemo(()=>cur&&cur.m=='scramble'?shuf(flat(cur.q.answers[0])):[],[i,its])
 if(!ld)return null
 if(!its.length)return<main class="wrap center"><p>Aucune question à réviser.</p><button class="cta" onClick={onExit}>Retour</button></main>
 const base=!t&&['qcm','qro','scramble','random'].includes(mode)
 if(done)return<main class="wrap center">{bonus&&<Confetti/>}{t?<><h1>{score}</h1><p>bonne{score>1?'s':''} réponse{score>1?'s':''} en {t} min</p></>:<><h1>{score}/{its.length}</h1><p>{base&&score==its.length?'Perfect !':'Bien joué !'}</p>{bonus&&<p class="yes"><b>+5 points</b> — premier Perfect en {label(mode)} !</p>}</>}<button class="cta" onClick={onReplay}>Rejouer</button><button class="cta" onClick={onExit}>Accueil</button></main>
 const {q,m}=cur
 const toggle=(k:number)=>ok===null&&setSel(s=>s.includes(k)?s.filter(x=>x!==k):[...s,k])
 const add=(k:number)=>ok===null&&!ch.includes(k)&&setCh([...ch,k])
 const check=()=>{const g=m=='qro'?qroOk(txt,q.answers):m=='scramble'?q.answers.some(a=>flat(a)==ch.map(k=>L[k]).join('')):q.correct.length==sel.length&&q.correct.every(c=>sel.includes(c));setOk(g);if(g)setScore(s=>s+1);record(q.id,sid,g)}
 const next=()=>{setI(i+1);setSel([]);setTxt('');setCh([]);setOk(null)}
 const can=m=='qro'?!!txt.trim():m=='scramble'?ch.length==L.length:!!sel.length
 const cls=ok===null?'':ok?'good':'bad'
 return<main class="wrap">
  <div class="bar"><span class={t&&left<=10?'no':''}>{t?`⏱ ${fmt(left)} · ${score} ✓`:`${i+1}/${its.length}`}</span><button class="ghost" onClick={onExit}>✕</button></div>
  <div class="prog"><i style={{width:`${t?(1-left/(t*60))*100:i/its.length*100}%`}}/></div>
  <Svg k={q.svg}/>
  <small>{CATS[q.category]}{mode=='random'&&` · ${m=='qcm'?'QCM':m=='qro'?'Réponse ouverte':'Lettres'}`}</small>
  <h2>{q.prompt}</h2>
  {m=='qro'&&<input class={`in ${cls}`} value={txt} readOnly={ok!==null} autoFocus placeholder="Votre réponse" onInput={e=>setTxt((e.target as HTMLInputElement).value)} onKeyDown={e=>e.key=='Enter'&&(ok===null?can&&check():next())}/>}
  {m=='qcm'&&<><p class="hint">{q.correct.length>1?`${q.correct.length} bonnes réponses`:'1 bonne réponse'}</p>
  {q.choices.map((c,k)=><button class={`opt ${sel.includes(k)?'on':''} ${ok!==null?(q.correct.includes(k)?'good':sel.includes(k)?'bad':''):''}`} onClick={()=>toggle(k)}>{c}</button>)}</>}
  {m=='scramble'&&<><p class="hint">Touchez les lettres dans le bon ordre</p>
  <div class="slots">{L.map((_,s)=>ch[s]!=null?<button class={`tile on ${cls}`} onClick={()=>ok===null&&setCh(ch.filter(x=>x!=ch[s]))}>{L[ch[s]]}</button>:<span class="tile e"/>)}</div>
  <div class="slots">{L.map((c,k)=><button class="tile" disabled={ch.includes(k)||ok!==null} onClick={()=>add(k)}>{c}</button>)}</div>
  {ok===null&&<button class="ghost" disabled={!ch.length} onClick={()=>setCh(ch.slice(0,-1))}>↶ Annuler</button>}</>}
  {ok===null?<button class="cta" disabled={!can} onClick={check}>Valider</button>:<><p class={ok?'yes':'no'}><b>{ok?'Correct':'Raté'}</b>{m!='qcm'&&!ok&&<> — Réponse : {q.answers[0]}</>} — {q.explanation} <em>({q.reference})</em></p><button class="cta" onClick={next}>{i+1<its.length?'Suivant':'Résultat'}</button></>}
 </main>
}