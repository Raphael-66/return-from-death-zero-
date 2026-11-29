// Viagens em horas (Atualização 13 em diante): curtas chegam no mesmo dia; longas viram viagem com noite na estrada.
module.exports=async p=>{
 const ev=s=>p.evaluate(s2=>__T(s2),s);const o=[];
 const st=async(n,c)=>{try{o.push(n+': '+JSON.stringify(await ev(c)).slice(0,300))}catch(e){o.push('FAIL '+n+': '+e.message.slice(0,200))}};
 await st('start',`(function(){document.querySelector('#bFree').click();META.maxArc=8;SET.tips=false;document.querySelector('#overlay').hidden=true;S.h=8;renderHub();return L().loc})()`);
 await st('curta: capital->bairro',`(function(){L().loc="capital";S.h=8;var h0=S.h;goPlace("bairro");return [L().loc,+(S.h-h0).toFixed(2),!!L().trip]})()`);
 await st('longa saindo às 19h',`(function(){document.querySelector('#overlay').hidden=true;L().loc="capital";L().trip=null;S.h=19;var far=TCITY.concat(Object.keys(PLBY)).filter(function(k){return PLBY[k]&&PLBY[k].arc<=arcReach()&&k!=="capital"}).sort(function(a,b){return travelH("capital",b)-travelH("capital",a)})[0];window.__far=far;goPlace(far);var t=L().trip;return [window.__far,travelH("capital",window.__far),L().loc,!!t,t&&+t.left.toFixed(1),fmtH(S.h)]})()`);
 await st('noite na estrada',`(function(){document.querySelector('#overlay').hidden=true;if(!L().trip)return "chegou direto";S.h=22;campOverlay();var b=document.querySelector('#tCamp');if(!b)return "sem botão";var d=S.day;b.click();return [S.day-d,fmtH(S.h),!!L().trip]})()`);
 await st('segue viagem',`(function(){var r=[];for(var i=0;i<6&&L().trip;i++){tripStep();if(L().trip){S.h=22;campOverlay();document.querySelector('#tCamp').click()}r.push(L().loc+"@"+fmtH(S.h))}return [L().loc,!!L().trip,r.join(",")]})()`);
 await st('montaria encurta',`(function(){document.querySelector('#overlay').hidden=true;L().loc="capital";L().trip=null;S.h=8;goPlace("pristella");var a=S.h-8;document.querySelector('#overlay').hidden=true;L().loc="capital";L().trip=null;var P=PT();P.mounts=P.mounts||{};P.mounts.cavalo=1;P.mnt="cavalo";S.h=8;goPlace("pristella");var b=S.h-8;return {sem:a,comCavalo:b}})()`);
 console.log(o.join('\n'));
};
