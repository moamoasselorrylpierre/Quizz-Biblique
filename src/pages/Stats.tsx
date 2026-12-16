import {useEffect,useState} from 'preact/hooks'
import {db} from '../db/local'
import {CATS,label} from '../game/types'
const BASE=['qcm','qro','scramble','random']
export default()=>{
 const [s,setS]=useState<any>(null)
 useEffect(()=>{(async()=>{
  const [ss,at,qs]=await Promise.all([db.sessions.orderBy('playedAt').toArray(),db.attempts.toArray(),db.questions.toArray()])
  const cat=new Map(qs.map(q=>[q.id,q.category])),c:Record<string,number[]>={}
  let run=0,best=0
  for(const a of at){run=a.correct?run+1:0;best=Math.max(best,run);const k=cat.get(a.questionId);if(!k)continue;const x=c[k]||(c[k]=[0,0]);x[0]+=a.correct?1:0;x[1]++}
  const r=ss.filter(x=>BASE.includes(x.mode)),days=new Set(ss.map(x=>new Date(x.playedAt).toDateString()))
  const d=new Date();let ds=0;if(!days.has(d.toDateString()))d.setDate(d.getDate()-1)
  while(days.has(d.toDateString())){ds++;d.setDate(d.getDate()-1)}
  setS({n:ss.length,avg:r.length?(r.reduce((a,x)=>a+x.score,0)/r.length).toFixed(1):'–',pf:ss.filter(x=>x.perfect).length,pts:ss.reduce((a,x)=>a+x.score+(x.bonus||0),0),ds,best,
   cats:Object.entries(c).map(([k,v])=>[CATS[k]||k,Math.round(v[0]/v[1]*100)] as [string,number]).sort((x,y)=>y[1]-x[1]),h:ss.slice(-10).reverse()})
 })()},[])
 if(!s)return null
 return<main class="wrap nv"><h1>Statistiques</h1>
 <div class="grid">{[['Parties',s.n],['Moyenne /20',s.avg],['Perfect',s.pf],['Points',s.pts],['Série (jours)',s.ds],['Série ✓',s.best]].map(([l,v])=><div class="card"><b>{v}</b><small>{l}</small></div>)}</div>
 <h2>Catégories</h2><small>De la plus forte à la plus faible</small>
 {s.cats.map(([n,p]:[string,number])=><div><div class="bar"><span>{n}</span><b>{p}%</b></div><div class="prog"><i style={{width:`${p}%`}}/></div></div>)}
 <h2>Historique</h2>
 {s.h.map((x:any)=><div class="bar"><span>{new Date(x.playedAt).toLocaleDateString('fr-FR')} · {label(x.mode)}</span><b>{x.perfect?'★ ':''}{x.score}/{x.total}</b></div>)}
 </main>
}