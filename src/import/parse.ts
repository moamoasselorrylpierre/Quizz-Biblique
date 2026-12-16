import {CATS} from '../game/types'
import type {Q} from '../game/types'
const K:Record<string,string>={id:'id',categorie:'category',difficulte:'difficulty',type:'type',enonce:'prompt',propositions:'choices',bonnes:'correct',reponses:'answers',reference:'reference',explication:'explanation',svg:'svg'}
const A=new Set(Object.values(K))
const key=(s:string)=>{const k=s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();return K[k]||k}
const L=(v:any):string[]=>Array.isArray(v)?v.map(x=>String(x).trim()).filter(Boolean):String(v??'').split('|').map(s=>s.trim()).filter(Boolean)
const csv=(t:string)=>{
 const s=t.split(/\r?\n/,1)[0].includes(';')?';':',',r:string[][]=[];let f='',row:string[]=[],q=false
 const end=()=>{row.push(f);f='';if(row.some(x=>x.trim()))r.push(row);row=[]}
 for(let i=0;i<t.length;i++){const c=t[i]
  if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}
  else if(c=='"')q=true
  else if(c==s){row.push(f);f=''}
  else if(c=='\n'||c=='\r'){if(c=='\r'&&t[i+1]=='\n')i++;end()}
  else f+=c}
 end();return r}
const txt=(t:string)=>t.split(/\r?\n\s*\r?\n/).map(b=>b.trim()).filter(b=>b&&!b.startsWith('#')).map(b=>{const o:any={};b.split(/\r?\n/).forEach(l=>{const m=l.match(/^([^:]+):(.*)$/);if(m)o[key(m[1])]=m[2].trim()});return o})
function clean(o:any,n:number,seen:Set<string>):{e:string[];q?:Q}{
 const e:string[]=[],g=(k:string)=>String(o[k]??'').trim()
 const category=g('category').toLowerCase(),type=g('type').toLowerCase()||'qcm',d=g('difficulty')?Number(g('difficulty')):1
 const choices=L(o.choices),answers=L(o.answers),c=L(o.correct).map(Number),id=g('id')||`u-${Date.now().toString(36)}-${n}`
 Object.keys(o).filter(k=>!A.has(k)).forEach(k=>e.push(`champ inconnu « ${k} »`))
 if(!CATS[category])e.push('catégorie inconnue')
 if(![1,2,3].includes(d))e.push('difficulté : 1, 2 ou 3')
 if(type!='qcm'&&type!='qro')e.push('type : qcm ou qro')
 if(!g('prompt'))e.push('énoncé vide')
 if(type=='qcm'){
  if(choices.length<1||choices.length>5)e.push('propositions : 1 à 5')
  if(c.length<1||c.length>3||new Set(c).size!=c.length||c.some(x=>!Number.isInteger(x)||x<1||x>choices.length))e.push('bonnes : 1 à 3 numéros valides, à partir de 1')
 }else if(type=='qro'&&!answers.length)e.push('reponses vide')
 if(seen.has(id))e.push('id en double')
 if(e.length)return{e}
 seen.add(id)
 const m=type=='qcm'
 return{e,q:{id,category,difficulty:d,type,prompt:g('prompt'),choices:m?choices:[],correct:m?c.map(x=>x-1):[],answers:m?[]:answers,reference:g('reference'),explanation:g('explanation'),svg:g('svg')||'book'} as Q}
}
export function parse(name:string,t:string){
 t=t.replace(/^\uFEFF/,'');let rows:any[]=[]
 const ext=name.split('.').pop()!.toLowerCase()
 try{
  if(ext=='json'){const j=JSON.parse(t);rows=(Array.isArray(j)?j:j.questions).map((o:any)=>Object.fromEntries(Object.entries(o).map(([k,v])=>[key(k),v])))}
  else if(ext=='csv'){const r=csv(t),h=r[0].map(key);rows=r.slice(1).map(c=>Object.fromEntries(h.map((k,i)=>[k,c[i]??''])))}
  else if(ext=='txt')rows=txt(t)
  else return{ok:[] as Q[],err:['Format non pris en charge (.json, .csv, .txt)']}
 }catch(x){return{ok:[] as Q[],err:['Fichier illisible : '+(x as Error).message]}}
 const seen=new Set<string>(),ok:Q[]=[],err:string[]=[]
 rows.forEach((o,i)=>{const r=clean(o,i,seen);r.q?ok.push(r.q):err.push(`#${i+1} : ${r.e.join(', ')}`)})
 if(!rows.length)err.push('Aucune question trouvée')
 return{ok,err}
}
const ex=[{category:'nouveau_testament',difficulty:1,type:'qcm',prompt:'Dans quelle ville Jésus est-il né ?',choices:['Nazareth','Bethléem','Jérusalem','Capharnaüm'],correct:[2],reference:'Mt 2, 1',explanation:'Mt 2 situe la naissance à Bethléem de Judée.',svg:'star'},{category:'lieux',difficulty:1,type:'qro',prompt:'Quelle ville sainte abrite le Temple ?',answers:['Jérusalem','Jerusalem'],reference:'1 R 8',explanation:'Salomon y construit le Temple.',svg:'church'}]
export const TPL:Record<string,string>={
 'questions.json':JSON.stringify(ex,null,1),
 'questions.csv':['\uFEFFcategorie;difficulte;type;enonce;propositions;bonnes;reponses;reference;explication;svg','nouveau_testament;1;qcm;Dans quelle ville Jésus est-il né ?;Nazareth|Bethléem|Jérusalem|Capharnaüm;2;;Mt 2, 1;Mt 2 situe la naissance à Bethléem de Judée.;star','lieux;1;qro;Quelle ville sainte abrite le Temple ?;;;Jérusalem|Jerusalem;1 R 8;Salomon y construit le Temple.;church',''].join('\n'),
 'questions.txt':['# Une question par bloc, blocs séparés par une ligne vide. Listes séparées par |','# bonnes : numéros des propositions, à partir de 1','','categorie: nouveau_testament','difficulte: 1','type: qcm','enonce: Dans quelle ville Jésus est-il né ?','propositions: Nazareth|Bethléem|Jérusalem|Capharnaüm','bonnes: 2','reference: Mt 2, 1','explication: Mt 2 situe la naissance à Bethléem de Judée.','svg: star','','categorie: lieux','difficulte: 1','type: qro','enonce: Quelle ville sainte abrite le Temple ?','reponses: Jérusalem|Jerusalem','reference: 1 R 8','explication: Salomon y construit le Temple.','svg: church',''].join('\n')}