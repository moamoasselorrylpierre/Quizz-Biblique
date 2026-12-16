import {useMemo} from 'preact/hooks'
const col=['#C89D54','#1A2340','#2E7D4F','#B3402F']
export default()=>{
 const a=useMemo(()=>Array.from({length:45},(_,i)=>({left:`${Math.random()*100}%`,background:col[i%4],animationDelay:`${Math.random()*.8}s`,animationDuration:`${2+Math.random()*1.5}s`})),[])
 return<div class="cf">{a.map(s=><i style={s}/>)}</div>
}