export type Q={id:string;category:string;difficulty:number;type:'qcm'|'qro'|'scramble';prompt:string;choices:string[];correct:number[];answers:string[];reference:string;explanation:string;svg:string}
export const CATS:Record<string,string>={ancien_testament:'Ancien Testament',nouveau_testament:'Nouveau Testament',personnages:'Personnages',lieux:'Lieux',miracles:'Miracles',liturgie:'Liturgie',saints:'Saints',histoire_eglise:'Histoire de l’Église',actualite:'Actualité'}
export type Mode='qcm'|'qro'|'scramble'|'random'|'revf'|'reva'
const N:Record<string,string>={qcm:'QCM',qro:'Réponse ouverte',scramble:'Lettres',random:'Random',revf:'Révision (ratés)',reva:'Révision'}
export const label=(m:string)=>{const[a,b]=m.split(':');return(N[a]||a)+(b?` ${b}`:'')}