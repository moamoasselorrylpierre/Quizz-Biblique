import {useEffect,useState} from 'preact/hooks'
import {seed} from './db/local'
import Home from './pages/Home'
import Play from './pages/Play'
export function App(){
 const [ready,setReady]=useState(false),[v,setV]=useState('home'),[n,setN]=useState(0)
 useEffect(()=>{seed().then(()=>setReady(true))},[])
 if(!ready)return null
 return v=='play'?<Play key={n} onExit={()=>setV('home')} onReplay={()=>setN(n+1)}/>:<Home onPlay={()=>setV('play')}/>
}