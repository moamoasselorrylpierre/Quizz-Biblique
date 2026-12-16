import {useEffect,useState} from 'preact/hooks'
import {seed} from './db/local'
import type {Mode} from './game/types'
import Home from './pages/Home'
import Review from './pages/Review'
import Stats from './pages/Stats'
import Import from './pages/Import'
import Play from './pages/Play'
import Nav from './components/ui/Nav'
type V='home'|'rev'|'stats'|'imp'|Mode
export function App(){
 const [ready,setReady]=useState(false),[v,setV]=useState<V>('home'),[t,setT]=useState(0),[n,setN]=useState(0)
 useEffect(()=>{seed().then(()=>setReady(true))},[])
 if(!ready)return null
 const go=(m:Mode,d:number)=>{setT(d);setV(m)}
 if(v=='home'||v=='rev'||v=='stats'||v=='imp')return<>{v=='home'?<Home onPlay={go}/>:v=='rev'?<Review onPlay={go}/>:v=='stats'?<Stats/>:<Import/>}<Nav v={v} go={setV}/></>
 return<Play key={v+t+n} mode={v} t={t} onExit={()=>setV('home')} onReplay={()=>setN(n+1)}/>
}