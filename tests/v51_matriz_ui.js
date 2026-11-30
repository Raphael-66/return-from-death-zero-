// Atualização 50: matriz de interface em 390 px (abas do hub e do menu): transbordo lateral, cartões com altura zero, alvos de toque e texto pequeno.
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);const o=[];
 const audit=`(function(scope){var r={ovf:document.documentElement.scrollWidth>window.innerWidth+1?document.documentElement.scrollWidth:0,zero:[],small:[],tiny:0,wide:[]};
   var root=document.querySelector(scope);if(!root)return r;
   [].forEach.call(root.querySelectorAll('.hubcard,.item,.act,.drawer,.btn,.chipb,.psrow,.don41,.reg44,.dip45,.day49'),function(e){if(e.offsetParent===null)return;var b=e.getBoundingClientRect();if(b.height<4&&e.textContent.trim())r.zero.push((e.className||e.tagName).slice(0,30));if(b.right>window.innerWidth+2)r.wide.push((e.className||e.tagName).slice(0,30)+"@"+Math.round(b.right))});
   [].forEach.call(root.querySelectorAll('button,[role=button]'),function(e){if(e.offsetParent===null)return;var b=e.getBoundingClientRect();if(b.width>0&&(b.height<32||b.width<32))r.small.push((e.id||e.className||e.textContent).toString().slice(0,24)+":"+Math.round(b.width)+"x"+Math.round(b.height))});
   [].forEach.call(root.querySelectorAll('*'),function(e){if(e.offsetParent===null||!e.childNodes.length)return;var t=[].some.call(e.childNodes,function(n){return n.nodeType===3&&n.textContent.trim()});if(!t)return;var fs=parseFloat(getComputedStyle(e).fontSize);if(fs<11)r.tiny++});
   r.small=r.small.slice(0,6);r.zero=r.zero.slice(0,5);r.wide=r.wide.slice(0,5);return r})`;
 await ev(`SET.tips=false;META.maxArc=8;META.ends=["fim_emilia"]`);await ev(`document.querySelector('#bFree').click()`);
 await ev(`(function(){document.querySelector('#overlay').hidden=true;campJoin("emilia");L().loc="capital";PF.lastLoc="capital";S.h=10;renderHub()})()`);
 for(const k of ["lugar","ativ","mapa","reino","pess"]){const r=await ev(`(function(){document.querySelector('#overlay').hidden=true;${k==="lugar"||k==="ativ"?`UI().hzs="${k}";hzSet("aqui")`:`hzSet("${k}")`};renderHub();return JSON.stringify(${audit}("#hub"))})()`);o.push('hub '+k+': '+r)}
 const tabs=await ev(`["Perfil","Loja","Equipamento","Vida","Romance","Família","Pesca","Mercado","Pedidos","Missões","Negócios","Mundo","Diário","Bestiário","Conquistas","Galeria","Oficina","Ajustes"]`);
 for(const t of tabs){const r=await ev(`(function(){document.querySelector('#overlay').hidden=true;openMenu(${JSON.stringify(t)});return JSON.stringify(${audit}("#overlay"))})()`);o.push('menu '+t+': '+r)}
 await ev(`(function(){document.querySelector('#overlay').hidden=true;toTitle()})()`);
 o.push('título: '+await ev(`JSON.stringify(${audit}("#title"))`));
 o.forEach(x=>console.log(x));
};
