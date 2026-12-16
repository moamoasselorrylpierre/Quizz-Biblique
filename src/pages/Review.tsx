import {useEffect,useState} from 'preact/hooks'
import {revCounts} from '../db/local'
import Svg from '../components/svg'
import type {Mode} from '../game/types'
export default({onPlay}:{onPlay:(m:Mode,t:number)=>void})=>{
 const [c,setC]=useState<number[]>([0,0])
 useEffect(()=>{revCounts().then(setC)},[])
 return<main class="wrap center nv"><Svg k="book"/><h1>Révision générale</h1><p>Reprenez les QCM déjà tentés.</p>
 <button class="cta" disabled={!c[0]} onClick={()=>onPlay('revf',0)}>Ratés uniquement ({c[0]})</button>
 <button class="cta" disabled={!c[1]} onClick={()=>onPlay('reva',0)}>Tous les déjà vus ({c[1]})</button></main>
}