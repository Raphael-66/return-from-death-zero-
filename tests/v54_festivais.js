// Atualização 54: festivais imersivos. Portão na vila → praça → comida, jogo (minijogo), gente, concurso, prêmios, banca → grande momento às 20h.
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);const o=[];const sh=async n=>{await p.waitForTimeout(450);await p.screenshot({path:'/tmp/shots/'+n+'.png'})};
 const st=async(n,c)=>{try{o.push(n+': '+JSON.stringify(await ev(c)).slice(0,360))}catch(e){o.push('FAIL '+n+': '+e.message.slice(0,300))}};
 await ev(`SET.tips=false;META.maxArc=4`);await ev(`document.querySelector('#bFree').click()`);
 await st('sem festival não há portão',`(function(){document.querySelector('#overlay').hidden=true;var t=document.querySelector('#tut');if(t)t.remove();S.day=3;L().loc="vila";PF.lastLoc="vila";UI().hz="aqui";UI().hzs="ativ";renderHub();return !!document.querySelector('[data-ac="fest:enter"]')})()`);
 await st('dia do festival: portão no lugar dos 4 botões',`(function(){S.day=10;S.h=15;S.coin=500;renderHub();return [!!document.querySelector('[data-ac="fest:enter"]'),!!document.querySelector('[data-ac="fest:contest"]'),festToday().n]})()`);
 await st('entra e abre às 16h',`(function(){document.querySelector('[data-ac="fest:enter"]').click();var t=document.querySelector('#tut');if(t)t.remove();return [!!document.querySelector('#f2'),S.h,document.querySelectorAll('#f2 [data-f2]').length,musMood()]})()`);
 await sh('v54_praca_flores');
 await st('comida',`(function(){var s0=S.san,h0=S.h;document.querySelector('#f2 .f2grid [data-f2="comida"]').click();document.querySelector('#f2 [data-fa="comer"]').click();return [S.san-s0,S.h-h0,!!document.querySelector('#f2 .f2msg')]})()`);
 await st('jogo dá fichas',`(function(){var st=F2(),f0=st.fi;document.querySelector('#f2 [data-f2=""]').click();document.querySelector('#f2 .f2grid [data-f2="jogo"]').click();document.querySelector('#f2 [data-fa="jogar"]').click();var mg=document.querySelector('#overlay #mgSkip');mg.click();return [st.fi-f0,st.j,document.querySelector('#overlay').hidden]})()`);
 await st('gente e convite',`(function(){document.querySelector('#f2 [data-f2=""]').click();document.querySelector('#f2 .f2grid [data-f2="gente"]').click();var n=document.querySelectorAll('#f2 [data-fa="passear"]').length;document.querySelector('#f2 [data-fa="passear"]').click();return [n,F2().com]})()`);
 await sh('v54_gente');
 await st('concurso com produto da fazenda',`(function(){addGood("fz_abobora",1);document.querySelector('#f2 [data-f2=""]').click();document.querySelector('#f2 .f2grid [data-f2="concurso"]').click();var t=document.querySelector('#f2 .f2t').textContent;document.querySelector('#f2 [data-fa="concurso"]').click();return [/Abóboras/.test(t),F2().cont,(LT().fz_abobora||0)]})()`);
 await st('prêmio: lembrança',`(function(){F2().fi=20;document.querySelector('#f2 [data-f2=""]').click();document.querySelector('#f2 .f2grid [data-f2="premios"]').click();document.querySelector('#f2 [data-fa="premio"][data-fv="lemb"]').click();return [F2().fi,f2HasSouv("flores")]})()`);
 await st('grande momento trancado antes das 20h',`(function(){document.querySelector('#f2 [data-f2=""]').click();document.querySelector('#f2 .f2grid [data-f2="centro"]').click();return [!document.querySelector('#f2 [data-fa="momento"]'),!!document.querySelector('#f2 [data-fa="esperar"]')]})()`);
 await st('às 20h: o momento com quem convidou',`(function(){var id=F2().com,r0=relOf(id).rp;document.querySelector('#f2 [data-fa="esperar"]').click();document.querySelector('#f2 [data-fa="momento"]').click();var t=document.querySelector('#f2 .f2cx2').textContent;return [S.h,relOf(id).rp-r0,t.indexOf(REL_C[id].n)>=0,META.ach.indexOf("fest2")>=0]})()`);
 await sh('v54_momento_flores');
 await st('guardar e sair',`(function(){document.querySelector('#f2 [data-fa="guardar"]').click();var c=F2().clim;document.querySelector('#f2X').click();return [c,!document.querySelector('#f2'),musMood()]})()`);
 for(const [d,n] of [[31,'lanternas'],[52,'colheita'],[73,'neve']]){
  await st('festival '+n,`(function(){S.day=${d};S.h=20.5;L().loc="vila";PF.fe2=null;F2UI.sp=null;f2Enter();var t=document.querySelector('#tut');if(t)t.remove();document.querySelector('#f2 .f2grid [data-f2="centro"]').click();document.querySelector('#f2 [data-fa="momento"]').click();return [festToday().id,document.querySelectorAll('#f2 svg *').length>150,document.documentElement.scrollWidth<=innerWidth]})()`);
  await sh('v54_momento_'+n);
  await ev(`document.querySelector('#f2X').click()`);
 }
 await st('aviso ao acordar no dia do festival',`(function(){document.querySelector('#overlay').hidden=true;PF.fwake=-1;S.day=31;S.h=7;L().loc="casa";PF.lastLoc="casa";renderHub();return new Promise(r=>setTimeout(()=>{var o=document.querySelector('#overlay');r([!o.hidden,!!o.querySelector('.fw55'),o.innerText.indexOf("Noite das Lanternas")>=0,!!document.querySelector('#fwGo')])},900))})()`);
 await sh('v55_aviso');
 await st('ir para Irlam e não repetir',`(function(){document.querySelector('#fwGo').click();var loc=L().loc;renderHub();return new Promise(r=>setTimeout(()=>{r([loc,PF.fwake===S.day,document.querySelector('#overlay').hidden||!document.querySelector('#overlay .fw55')])},900))})()`);
 await st('dia comum sem aviso',`(function(){document.querySelector('#overlay').hidden=true;S.day=33;renderHub();return new Promise(r=>setTimeout(()=>{r(!document.querySelector('#overlay .fw55'))},900))})()`);
 await st('save antigo sem PF.fe2',`(function(){delete PF.fe2;delete PF.fsv;S.day=10;S.h=17;renderHub();return !!document.querySelector('[data-ac="fest:enter"]')})()`);
 o.forEach(x=>console.log(x));
};
