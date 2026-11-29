// Atualização 40: barra de abas no Modo Livre, guia da primeira vez e alto contraste.
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);const o=[];const sh=async n=>{await p.waitForTimeout(450);await p.screenshot({path:'/tmp/shots/'+n+'.png'})};
 const st=async(n,c)=>{try{o.push(n+': '+JSON.stringify(await ev(c)).slice(0,400))}catch(e){o.push('FAIL '+n+': '+e.message.slice(0,300))}};
 await ev(`META.maxArc=4;META.tips={};SET.tips=true`);await ev(`document.querySelector('#bFree').click()`);
 await st('guia do modo livre',`(function(){var t=document.querySelector('#tut');return t?t.innerText.replace(/\\n+/g," / "):"sem guia"})()`);
 await sh('v40_guia');
 await st('passa o guia',`(function(){for(var i=0;i<4;i++){var b=document.querySelector('#tutNext');if(b)b.click()}return [META.tips.free,META.tips.nav,!!document.querySelector('#tut')]})()`);
 await p.waitForTimeout(500);
 await ev(`(function(){for(var z=0;z<12;z++){var nb=document.querySelector('#tut:not(.out) #tutNext');if(!nb)break;nb.click()}document.querySelector('#overlay').hidden=true;var tb=document.querySelector('#tipbox');if(tb)tb.hidden=true})()`);
 const hh=[];for(const k of ["aqui","mapa","ativ"]){hh.push(await ev(`(function(){hzSet("${k}");var hub=document.querySelector('#hub');var vis=[].filter.call(hub.querySelectorAll('[data-hz]'),function(e){return e.offsetParent!==null}).length;return "${k}: altura="+hub.scrollHeight+" visíveis="+vis})()`))}
 o.push('abas: '+hh.join(' | '));
 await st('barra',`(function(){var n=document.querySelector('#hubnav');return [!n.hidden,[].map.call(n.querySelectorAll('button'),function(b){return b.textContent+(b.getAttribute('aria-current')==="true"?"*":"")}).join(",")]})()`);
 await ev(`hzSet("aqui")`);await sh('v40_aqui');await ev(`hzSet("mapa")`);await sh('v40_mapa');await ev(`hzSet("ativ")`);await sh('v40_ativ');
 await st('viajar volta para Aqui',`(function(){hzSet("mapa");S.h=9;goPlace("vila");return [L().loc,hzCur()]})()`);
 await st('menu',`(function(){document.querySelector('#hubnav [data-hz="menu"]').click();return [!document.querySelector('#overlay').hidden,(document.querySelector('#overlay .tab[aria-selected="true"]')||{}).textContent]})()`);
 await st('batalha esconde a barra',`(function(){document.querySelector('#overlay').hidden=true;startHunt({enemy:"Teste",arch:"bruto",lv:3},1);return document.querySelector('#hubnav').hidden})()`);
 await st('guia da batalha',`(function(){var t=document.querySelector('#tut');var r=t?t.querySelector('.tutk').textContent:"-";for(var z=0;z<12;z++){var nb=document.querySelector('#tut:not(.out) #tutNext');if(!nb)break;nb.click()};return r})()`);
 await ev(`B=null;show("hub");renderHub()`);await p.waitForTimeout(700);
 await st('relacionamentos',`(function(){openMenu("Romance");var t=document.querySelector('#tut');var r=t?t.querySelector('h3').textContent:"-";for(var z=0;z<12;z++){var nb=document.querySelector('#tut:not(.out) #tutNext');if(!nb)break;nb.click()};return r})()`);
 await st('ajustes',`(function(){openMenu("Ajustes");document.querySelector('#hcTg').click();var hc=document.documentElement.classList.contains("hc");var n=document.querySelectorAll('[data-tut]').length;document.querySelector('[data-tut="fish"]').click();var t=!!document.querySelector('#tut');return {altoContraste:hc,guias:n,rever:t}})()`);
 await p.waitForTimeout(400);await sh('v40_rever');
 await ev(`(function(){for(var z=0;z<12;z++){var nb=document.querySelector('#tut:not(.out) #tutNext');if(!nb)break;nb.click()}})()`);
 await p.waitForTimeout(400);await sh('v40_hc');
 await ev(`SET.hc=false;applySet()`);
 o.forEach(x=>console.log(x));
};
