export const getTheme=()=>{try{return localStorage.getItem('theme')||''}catch{return''}}
export const setTheme=(t:string)=>{
 document.documentElement.dataset.theme=t
 try{localStorage.setItem('theme',t)}catch{}
 document.querySelector('meta[name=theme-color]')?.setAttribute('content',getComputedStyle(document.documentElement).getPropertyValue('--main').trim())
}