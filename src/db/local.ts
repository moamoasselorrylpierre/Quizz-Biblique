import Dexie from 'dexie'
import type {Table} from 'dexie'
import type {Q} from '../game/types'
import {seedQuestions} from '../data/seed'
import {seedQro} from '../data/seed-qro'
type St={questionId:string;seen:number;wrong:number;at:number;ok:boolean}
export const db=new Dexie('quiz') as Dexie&{questions:Table<Q,string>;attempts:Table<any,number>;qstats:Table<St,string>;sessions:Table<any,string>}
db.version(1).stores({questions:'id,category,difficulty,type',attempts:'++id,questionId,sessionId,at',qstats:'questionId',sessions:'id,mode,playedAt'})
export const seed=async()=>{if(!await db.questions.count())await db.questions.bulkPut(seedQuestions());if(!await db.questions.where('type').equals('qro').count())await db.questions.bulkPut(seedQro())}
export async function pick(n=20,t='qcm'){
 const [qs,st]=await Promise.all([db.questions.where('type').equals(t).toArray(),db.qstats.toArray()])
 const m=new Map(st.map(s=>[s.questionId,s]))
 return qs.map(q=>{const s=m.get(q.id),w=!s?4:(s.ok?1:3)*(1+Math.min(7,(Date.now()-s.at)/864e5));return{q,k:Math.random()**(1/w)}}).sort((a,b)=>b.k-a.k).slice(0,n).map(x=>x.q)
}
export async function record(questionId:string,sessionId:string,correct:boolean){
 const at=Date.now(),o=await db.qstats.get(questionId)
 await db.attempts.add({questionId,sessionId,correct,at})
 await db.qstats.put({questionId,seen:(o?.seen||0)+1,wrong:(o?.wrong||0)+(correct?0:1),at,ok:correct})
}
export const finish=(id:string,score:number,total:number,mode='qcm')=>db.sessions.put({id,mode,playedAt:Date.now(),score,total,perfect:score==total&&!mode.includes(':'),synced:0})