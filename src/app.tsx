import {useEffect,useState} from 'preact/hooks'
import {seed} from './db/local'
import Home from './pages/Home'
import Play from './pages/Play'
export function App(){
 const [ready,setReady]=useState(false),[v,setV]=useState<'home'|'qcm'|'qro'>('home'),[n,setN]=useState(0)
 useEffect(()=>{seed().then(()=>setReady(true))},[])
 if(!ready)return null
 return v=='home'?<Home onPlay={setV}/>:<Play key={v+n} mode={v} onExit={()=>setV('home')} onReplay={()=>setN(n+1)}/>
}