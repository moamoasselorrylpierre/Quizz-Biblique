const P:Record<string,string>={
cross:'<path d="M32 8v48M18 24h28"/>',
dove:'<path d="M8 34c12 4 20-2 24-14 3 8 12 10 24 6-3 14-14 22-30 20l-8 8 1-14z"/>',
ark:'<path d="M6 36h52l-8 16H14z"/><path d="M18 36V26h28v10"/><path d="M14 26l18-12 18 12"/>',
mountain:'<path d="M4 54L24 16l12 20 6-8 18 26z"/>',
boat:'<path d="M6 40h52l-10 14H16z"/><path d="M32 40V10l18 26H32"/>',
star:'<path d="M32 6l7 18 19 1-15 12 5 19-16-11-16 11 5-19L6 25l19-1z"/>',
book:'<path d="M8 14h20a4 4 0 0 1 4 4v34a4 4 0 0 0-4-4H8zM56 14H36a4 4 0 0 0-4 4v34a4 4 0 0 1 4-4h20z"/>',
church:'<path d="M10 56V30l22-14 22 14v26z"/><path d="M32 4v12M27 9h10"/><path d="M26 56V42a6 6 0 0 1 12 0v14"/>',
fish:'<path d="M6 32c10-14 28-14 38 0-10 14-28 14-38 0zM44 32l14-10v20z"/>',
flame:'<path d="M32 6c4 12 16 18 16 34a16 16 0 0 1-32 0c0-8 4-12 8-16 0 6 4 8 6 8-2-10-2-16 2-26z"/>'}
export default ({k}:{k:string})=><svg class="ico" viewBox="0 0 64 64" dangerouslySetInnerHTML={{__html:P[k]||P.book}}/>