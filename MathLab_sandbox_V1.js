/* MathLab 7–9 · sandbox mínimo para correr, sem DOM, código de geradores extraído de módulos antigos. */
(function(root){'use strict';
function make(){const store={};
 const dummy=new Proxy(function(){},{get:(t,p)=>p===Symbol.toPrimitive?()=>'':p==='length'?0:p==='value'?'':p==='classList'?dummy:p==='style'?{}:dummy,set:()=>true,apply:()=>dummy,construct:()=>dummy,has:()=>true});
 const el=sel=>{if(!store[sel])store[sel]=new Proxy({value:'',textContent:'',innerHTML:'',checked:false,disabled:false,dataset:{},style:{}},{get:(t,p)=>p in t?t[p]:dummy,set:(t,p,v)=>{t[p]=v;return true}});return store[sel]};
 const document={querySelector:el,querySelectorAll:()=>[],getElementById:id=>el('#'+id),createElement:()=>dummy,addEventListener(){},body:dummy,documentElement:dummy};
 const window={document,addEventListener(){},removeEventListener(){},matchMedia:()=>({matches:false,addListener(){}}),location:{search:'',hash:'',href:''},localStorage:{getItem:()=>null,setItem(){},removeItem(){}},requestAnimationFrame:f=>0,setTimeout:()=>0,MathJax:undefined};
 return {document,window,el}}
root.MathLabSandbox={make};
})(typeof window!=='undefined'?window:globalThis);
