type K='home'|'rev'|'stats'|'imp'|'set'
const T:[K,string][]=[['home','Jouer'],['rev','Révision'],['stats','Stats'],['imp','Import'],['set','Réglages']]
export default({v,go}:{v:string;go:(v:K)=>void})=><nav class="nav">{T.map(([k,l])=><button class={k==v?'on':''} onClick={()=>go(k)}>{l}</button>)}</nav>