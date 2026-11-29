// Atualização 46: "Pessoas aqui agora" volta para Aqui; aba Pessoas lista todo mundo com corações, onde está e ações.
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);const o=[];const sh=async n=>{await p.waitForTimeout(500);await p.screenshot({path:'/tmp/shots/'+n+'.png'})};
 const st=async(n,c)=>{try{o.push(n+': '+JSON.stringify(await ev(c)).slice(0,500))}catch(e){o.push('FAIL '+n+': '+e.message.slice(0,300))}};
 await ev(`SET.tips=false;META.maxArc=4`);await ev(`document.querySelector('#bFree').click()`);
 await st('aqui mostra quem está no lugar',`(function(){document.querySelector('#overlay').hidden=true;L().loc="casa";PF.lastLoc="casa";S.h=8;UI().hz="aqui";UI().hzs="lugar";renderHub();var d=[].filter.call(document.querySelectorAll('#hMapCard details'),function(x){return /Pessoas aqui agora/.test(x.textContent)})[0];return d?[d.offsetParent!==null,d.querySelectorAll("button").length]:"sem gaveta"})()`);
 await st('aba pessoas',`(function(){hzSet("pess");var c=document.querySelector('#pessCard');return [c.querySelectorAll('.psn').length,c.querySelectorAll('.psrow').length,c.innerText.replace(/\\n+/g," / ").slice(0,200)]})()`);
 await sh('v46_pessoas');
 await st('conversar',`(function(){var b=document.querySelector('#pessCard [data-pm]');b.click();return [!document.querySelector('#overlay').hidden,document.querySelector('#overlay').innerText.replace(/\\n+/g,' / ').slice(0,120)]})()`);
 await st('perfil',`(function(){document.querySelector('#overlay').hidden=true;document.querySelector('#pessCard [data-pp]').click();return (document.querySelector('#overlay .tab[aria-selected="true"]')||{}).textContent})()`);
 await st('ir até alguém',`(function(){document.querySelector('#overlay').hidden=true;L().loc="floresta";PF.lastLoc="floresta";S.h=9;hzSet("pess");renderHub();var b=document.querySelector('#pessCard [data-pgo]');if(!b)return "sem botão";var to=b.getAttribute("data-pgo");b.click();return [to,L().loc]})()`);
 o.forEach(x=>console.log(x));
};
