// Atualização 64: primeira impressão (sem avisos de veterano, aviso no topo), menu que cresce, números do topo com nome,
// rótulo de perigo por poder, tentativas por luta e Reflexos ajustada.
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);const o=[];const sh=async n=>{await p.waitForTimeout(400);await p.screenshot({path:'/tmp/rev/'+n+'.png'})};
 const st=async(n,c,want)=>{try{const r=JSON.stringify(await ev(c));const bad=want!==undefined&&r!==JSON.stringify(want);o.push((bad?'FAIL ':'')+n+': '+r.slice(0,300)+(bad?' (esperado '+JSON.stringify(want)+')':''))}catch(e){o.push('FAIL '+n+': '+e.message.slice(0,300))}};
 await p.evaluate(()=>{localStorage.clear()});await p.reload();await p.waitForTimeout(500);
 await ev(`META.pro2=1;META.v20=1;gset("rpm_meta",META)`);
 await st('perfil novo sem avisos de veterano',`[!!PF.new58,!!PF.new59,!!PF.new60,!!PF.new61,!!PF.treeBack,Array.isArray(PF.tabs64),PF.fr64===undefined]`,[false,false,false,false,false,true,true]);
 await ev(`SET.tips=false`);await p.click('#bFree');await p.waitForTimeout(700);
 await ev(`(function(){var o=document.querySelector('#overlay');if(o)o.hidden=true;var t=document.querySelector('#tut');if(t)t.remove()})()`);
 await st('menu do jogador novo é menor',`(function(){openMenu("Perfil");return [].map.call(document.querySelectorAll('#overlay .tab'),function(b){return b.getAttribute("data-t")})})()`);
 await st('abas guardadas',`(function(){openMenu("Perfil");var t=[].map.call(document.querySelectorAll('#overlay .tab'),function(b){return b.getAttribute("data-t")});return ["Família","Pesca","Mercado","Pedidos","Negócios","Bestiário"].filter(function(x){return t.indexOf(x)>=0})})()`,[]);
 await st('perfil sem avisos na tela',`(function(){openMenu("Perfil");var t=document.querySelector('#pane').textContent;return [/Constelações novas/.test(t),/Habilidades refeitas/.test(t),/Treino sem teto/.test(t)]})()`,[false,false,false]);
 await st('aba pedida direto ainda abre',`(function(){openMenu("Pesca");var s=document.querySelector('#overlay .tab[aria-selected="true"]');return s&&s.getAttribute("data-t")})()`,"Pesca");
 await st('aba libera quando o sistema aparece (dia 3 → Mercado e Pedidos)',`(function(){document.querySelector('#overlay').hidden=true;S.day=3;renderHub();openMenu("Perfil");var t=[].map.call(document.querySelectorAll('#overlay .tab'),function(b){return b.getAttribute("data-t")});return [t.indexOf("Mercado")>=0,t.indexOf("Pedidos")>=0,t.indexOf("Negócios")>=0]})()`,[true,true,false]);
 await ev(`document.querySelector('#overlay').hidden=true`);
 await st('números do topo com nome',`(function(){renderHub();var s=[].map.call(document.querySelectorAll('#hub header .hr > span[role=button]'),function(x){return x.getAttribute("title")});return s})()`,["Mortes","Sanidade","Fragmentos","Moedas"]);
 await p.mouse.click(...(await p.evaluate(()=>{const r=document.querySelector('#hub header .hr .coin').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})));await p.waitForTimeout(300);
 await st('toque mostra o que é cada número',`(function(){var d=document.querySelector('#st64');return d?d.innerText.replace(/\\s+/g," ").slice(0,160):null})()`);
 await sh('v64_numeros');
 await p.mouse.click(200,600);await p.waitForTimeout(200);
 await st('fecha ao tocar fora',`!document.querySelector('#st64')`,true);
 await st('aviso sobe quando há escolhas embaixo',`(function(){document.querySelector('#hub').hidden=true;document.querySelector('#rg').hidden=false;toast("teste");var a=document.querySelector('#toast').classList.contains("top64");document.querySelector('#rg').hidden=true;document.querySelector('#hub').hidden=false;toast("teste");return [a,document.querySelector('#toast').classList.contains("top64")]})()`,[true,false]);
 await st('rótulo de perigo por poder',`(function(){PF.lvl=1;var a=diffLabel(5);PF.lvl=40;["vit","res","pow","int","agi"].forEach(function(k){PF[k]=40});var b=diffLabel(5);PF.lvl=1;["vit","res","pow","int","agi"].forEach(function(k){PF[k]=0});return [a,b,diffLabel(40)]})()`);
 await st('tentativas por luta',`(function(){startBattle({enemy:"Boneco de treino",hp:300,intents:[10],win:"_hub",lose:"_hubl",allies:[],lvd:true});endBattle(false);document.querySelector('#overlay').hidden=true;startBattle({enemy:"Boneco de treino",hp:300,intents:[10],win:"_hub",lose:"_hubl",allies:[],lvd:true});endBattle(true);document.querySelector('#overlay').hidden=true;openMenu("Ajustes");return [PF.atc64["Boneco de treino"],/Boneco de treino/.test(document.querySelector('#pane').textContent)]})()`,[{a:2,w:1},true]);
 await st('Reflexos: +1 energia e depois +1 carta',`(function(){document.querySelector('#overlay').hidden=true;PF.tree={f3:1};var e0=enMax(),h0=handSize();PF.tree={f3:1,f1:1};var e1=enMax(),h1=handSize();PF.tree={f3:1,f1:2};return [e1-e0,enMax()-e0,h1-h0,handSize()-h0,ndText(ND.f1,2)]})()`,[1,1,0,1,"+1 de energia e +1 carta na mão por rodada"]);
 // veterano: perfil antigo continua vendo todas as abas
 await ev(`gset("rpm_pf",{xp:0,lvl:9,pts:0,tree:{},prep:[0,0,0,0],treeV:61})`);await p.reload();await p.waitForTimeout(500);
 await ev(`SET.tips=false`);await p.click('#bFree');await p.waitForTimeout(600);await ev(`(function(){var o=document.querySelector('#overlay');if(o)o.hidden=true})()`);
 await st('veterano vê todas as abas',`(function(){openMenu("Perfil");return [PF.tabs64===undefined,document.querySelectorAll('#overlay .tab').length]})()`,[true,18]);
 o.forEach(x=>console.log(x));
};
