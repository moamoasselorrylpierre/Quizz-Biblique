const ART=new Set(['le','la','les','l','un','une','des','de','du','d'])
export const norm=(s:string)=>s.toLowerCase().replace(/œ/g,'oe').replace(/æ/g,'ae').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’'`\-_]/g,' ').replace(/[^a-z0-9 ]/g,'').split(/\s+/).filter(w=>w&&!ART.has(w)).join(' ')
export const lev=(a:string,b:string)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]==b[j-1]?0:1));p=c}return p[b.length]}
const tol=(y:string)=>/\d/.test(y)||y.length<=3?0:y.length<=7?1:2
export const qroOk=(input:string,answers:string[])=>{const x=norm(input);return!!x&&answers.some(a=>{const y=norm(a);return!!y&&lev(x,y)<=tol(y)})}