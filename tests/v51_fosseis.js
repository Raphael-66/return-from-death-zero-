// Atualização 50: saves antigos ("fósseis") sem os campos novos carregam e rodam o dia inteiro sem erro.
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);const o=[];const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 const st=async(n,c)=>{try{o.push(n+': '+JSON.stringify(await ev(c)).slice(0,300))}catch(e){o.push('FAIL '+n+': '+e.message.slice(0,200))}};
 // cria um save, depois apaga os campos de versões recentes, como se fosse da Atualização 30
 await ev(`SET.tips=false;META.maxArc=8;META.ends=["fim_emilia"]`);await ev(`document.querySelector('#bFree').click()`);
 await ev(`(function(){document.querySelector('#overlay').hidden=true;campJoin("emilia");save();pfSave();
   var pf=JSON.parse(localStorage.getItem("rpm_pf"));["thr","w2","d49","mev","ui","trd","auc","roadN"].forEach(function(k){delete pf[k]});if(pf.camp){delete pf.camp.don;delete pf.camp.cnt;delete pf.camp.mb}if(pf.war){pf.war.on=true}localStorage.setItem("rpm_pf",JSON.stringify(pf));
   var fr=JSON.parse(localStorage.getItem("rpm_free"));delete fr.fq;localStorage.setItem("rpm_free",JSON.stringify(fr))})()`);
 await p.reload();await p.waitForTimeout(800);
 await ev(`SET.tips=false`);await ev(`document.querySelector('#bFree').click()`);await p.waitForTimeout(400);
 await st('abre',`(function(){document.querySelector('#overlay').hidden=true;renderHub();return [S.mode,L().loc,!!document.querySelector('#hubnav')]})()`);
 for(const k of ["aqui","mapa","reino","pess"])await st('aba '+k,`(function(){hzSet("${k}");return document.querySelectorAll('#hub [data-hz]').length})()`);
 await st('quartel e campanha',`(function(){L().loc="capital";renderHub();campHQ("miss");campHQ("don");document.querySelector('#overlay').hidden=true;campaignMenu();document.querySelector('#overlay').hidden=true;return thrStep().t})()`);
 await st('guerra legada pausada',`(function(){warRoom();var t=document.querySelector('#overlay h2').textContent;document.querySelector('#overlay').hidden=true;return [t,w2on()]})()`);
 await st('dormir',`(function(){S.h=21;document.querySelector('#hSleep').click();return [S.day,!!document.querySelector('#overlay .day49')]})()`);
 await st('comércio',`(function(){document.querySelector('#overlay').hidden=true;L().loc="vila";tradeMenu();return !!document.querySelector('#overlay .trow')})()`);
 o.push('erros de página: '+errs.length+' '+JSON.stringify(errs.slice(0,3)));
 o.forEach(x=>console.log(x));
};
