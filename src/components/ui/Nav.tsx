type K='home'|'rev'|'stats'
const T:[K,string][]=[['home','Jouer'],['rev','Révision'],['stats','Stats']]
export default({v,go}:{v:string;go:(v:K)=>void})=><nav class="nav">{T.map(([k,l])=><button class={k==v?'on':''} onClick={()=>go(k)}>{l}</button>)}</nav>