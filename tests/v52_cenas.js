// Atualização 52: cenas de coração. Com corações suficientes e no mesmo lugar, a cena abre sozinha, uma por dia, em ordem.
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);const o=[];const sh=async n=>{await p.waitForTimeout(400);await p.screenshot({path:'/tmp/shots/'+n+'.png'})};
 const st=async(n,c)=>{try{o.push(n+': '+JSON.stringify(await ev(c)).slice(0,400))}catch(e){o.push('FAIL '+n+': '+e.message.slice(0,300))}};
 await ev(`SET.tips=false;META.maxArc=4`);await ev(`document.querySelector('#bFree').click()`);
 // leva a Felt a 2 corações e põe o jogador onde ela está
 await st('nada sem corações',`(function(){document.querySelector('#overlay').hidden=true;PF.hsc={seen:{},day:-1};relOf("felt").rp=0;return hscNext()})()`);
 await st('preparar',`(function(){relOf("felt").rp=22;var t=Math.min(S.t,2),pl=placeOf("felt",S.day,t);if(!pl)return "sem lugar";L().loc=pl;PF.lastLoc=pl;var x=hscNext();return [pl,heartsOf("felt").v,x&&x.n]})()`);
 await st('abre sozinha',`(function(){renderHub();return "ok"})()`);
 await p.waitForTimeout(1100);
 await st('cena aberta',`(function(){var o=document.querySelector('#overlay');return [!o.hidden,!!o.querySelector('.hsc52'),o.innerText.replace(/\\n+/g,' / ').slice(0,160)]})()`);
 await sh('v52_cena');
 await st('avança e escolhe',`(function(){var n=0;while(document.querySelector('#hsN')&&n<6){document.querySelector('#hsN').click();n++}var b=document.querySelector('[data-hc]');var rp=relOf("felt").rp;b.click();return [n,relOf("felt").rp-rp,!!document.querySelector('#hsF'),PF.hsc.seen.felt2]})()`);
 await sh('v52_fim');
 await st('fecha e não repete no dia',`(function(){document.querySelector('#hsF').click();relOf("felt").rp=80;return [document.querySelector('#overlay').hidden,hscNext()]})()`);
 await st('dia seguinte: próxima em ordem',`(function(){PF.hsc.day=-5;var x=hscNext();return x&&[x.w,x.h]})()`);
 await st('não pula cena',`(function(){PF.hsc={seen:{},day:-1};relOf("felt").rp=80;var x=hscNext();return x&&x.h})()`);
 await st('pessoas mostra contagem',`(function(){PF.hsc.seen.felt2=1;hzSet("pess");var t=document.querySelector('#pessCard').innerText;return /cenas 1\\/3/.test(t)})()`);
 await st('modo retornos não dispara',`(function(){var m=S.mode;S.mode="rg";var x=hscNext();S.mode=m;return x})()`);
 await st('arco respeitado (Otto só no 3)',`(function(){META.maxArc=2;relOf("otto").rp=80;PF.hsc={seen:{},day:-1};var ok=!HSC.some(function(x){return x.w==="otto"&&charOk("otto")});META.maxArc=4;return ok})()`);
 await st('todas as cenas atingíveis (≤8 ♥)',`HSC.every(function(x){return x.h<=8&&REL_C[x.w]&&x.c.length>=2})`);
 o.forEach(x=>console.log(x));
};
