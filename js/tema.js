(()=>{let t=null;try{t=localStorage.getItem('rumo-a-arca-tema')}catch{}
if(t!=='claro'&&t!=='escuro'){const v=document.documentElement.dataset.theme;t=v?(v==='dark'?'escuro':'claro'):matchMedia('(prefers-color-scheme: dark)').matches?'escuro':'claro'}
document.documentElement.dataset.tema=t})();
