// Atualização 39: menu sempre no topo, amizades em corações, sem estalagem em masmorra, aba desconhecida abre o Perfil.
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);const o=[];
 const st=async(n,c)=>{try{o.push(n+': '+JSON.stringify(await ev(c)).slice(0,400))}catch(e){o.push('FAIL '+n+': '+e.message.slice(0,300))}};
 await ev(`SET.tips=false;META.maxArc=8`);await ev(`document.querySelector('#bFree').click()`);
 const tops=[];for(const t of ["Perfil","Família","Diário","Galeria","Pedidos","Loja"]){await ev(`document.querySelector('#overlay').hidden=true;openMenu(${JSON.stringify(t)})`);await p.waitForTimeout(450);tops.push(t+"="+await ev(`Math.round(document.querySelector('#overlay .mhead').getBoundingClientRect().top)`))}
 o.push('topo do menu: '+tops.join(' '));
 await st('amizades',`(function(){var c=perfCats().filter(function(x){return x.k==="ami"})[0];return c.got+"/"+c.tot})()`);
 await st('estalagem em masmorra',`(function(){var r=[];Object.keys(PLBY).forEach(function(k){var p=PLBY[k];if(!p.far)return;document.querySelector('#overlay').hidden=true;L().loc=k;PF.lastLoc=k;renderHub();if(document.querySelector('#hub [data-ac="inn1"]'))r.push(k+(p.dg?"(masmorra!)":""))});return r.join(",")})()`);
 await st('aba desconhecida',`(function(){document.querySelector('#overlay').hidden=true;openMenu("Habilidades");return (document.querySelector('#overlay .tab[aria-selected="true"]')||{}).textContent})()`);
 o.forEach(x=>console.log(x));
};
