import {useState} from 'preact/hooks'
import {db} from '../db/local'
import {parse,TPL} from '../import/parse'
import type {Q} from '../game/types'
export default()=>{
 const [r,setR]=useState<{ok:Q[];err:string[];ex:Set<string>}|null>(null),[msg,setMsg]=useState('')
 const load=async(e:Event)=>{const i=e.target as HTMLInputElement,f=i.files?.[0];i.value='';if(!f)return;setMsg('')
  const p=parse(f.name,await f.text()),have=await db.questions.bulkGet(p.ok.map(q=>q.id))
  setR({...p,ex:new Set(have.filter(Boolean).map(q=>q!.id))})}
 const add=async()=>{await db.questions.bulkPut(r!.ok);setMsg(`${r!.ok.length} question(s) ajoutée(s) ou mise(s) à jour.`);setR(null)}
 const dl=(n:string)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([TPL[n]],{type:'text/plain;charset=utf-8'}));a.download=n;a.click()}
 return<main class="wrap nv"><h1>Importer des questions</h1>
 <p class="hint">JSON, CSV (séparateur ;) ou TXT. Voir docs/IMPORT_FORMAT.md.</p>
 <small>Télécharger un modèle</small>
 <div class="seg">{Object.keys(TPL).map(n=><button onClick={()=>dl(n)}>{n.split('.')[1].toUpperCase()}</button>)}</div>
 <input type="file" accept=".json,.csv,.txt" onChange={load}/>
 {msg&&<p class="yes"><b>{msg}</b></p>}
 {r&&<>
  <p><b class="yes">{r.ok.length} valide(s)</b> · <b class={r.err.length?'no':''}>{r.err.length} erreur(s)</b></p>
  {r.err.slice(0,20).map(x=><small class="no">{x}</small>)}
  {r.ok.slice(0,10).map(q=><div class="bar"><span>{q.prompt}</span><small>{q.type.toUpperCase()} · {r.ex.has(q.id)?'maj':'nouveau'}</small></div>)}
  {r.ok.length>10&&<small>… et {r.ok.length-10} autres</small>}
  <button class="cta" disabled={!r.ok.length||r.err.length>0} onClick={add}>Ajouter {r.ok.length} question(s)</button></>}
 </main>
}