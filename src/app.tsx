import {useEffect,useState} from 'preact/hooks'
import {seed} from './db/local'
import type {Mode} from './game/types'
import Home from './pages/Home'
import Play from './pages/Play'
export function App(){
 const [ready,setReady]=useState(false),[v,setV]=useState<'home'|Mode>('home'),[t,setT]=useState(0),[n,setN]=useState(0)
 useEffect(()=>{seed().then(()=>setReady(true))},[])
 if(!ready)return null
 return v=='home'?<Home onPlay={(m,d)=>{setT(d);setV(m)}}/>:<Play key={v+t+n} mode={v} t={t} onExit={()=>setV('home')} onReplay={()=>setN(n+1)}/>
}