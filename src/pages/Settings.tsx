import {useState} from 'preact/hooks'
import {getTheme,setTheme} from '../store/theme'
const TH=[['','Parchemin, Bleu Nuit & Or','#1A2340','#C89D54'],['olive','Terre d’Olivier & Lin Blanc','#4A5D4E','#B87D4B'],['royal','Pourpre Royal & Ivoire','#4A1C40','#D4AF37']]
export default()=>{
 const [t,setT]=useState(getTheme())
 return<main class="wrap nv"><h1>Réglages</h1><h2>Thème</h2>
 {TH.map(([k,l,a,b])=><button class={`opt ${k==t?'on':''}`} onClick={()=>{setTheme(k);setT(k)}}><span class="sw" style={{background:a}}/><span class="sw" style={{background:b}}/> {l}</button>)}</main>
}