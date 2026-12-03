// Atualização 57: o Lar. Comprar casa → escolher como lar → despedida → cômodo → dormir → manhã em casa → jantar → cores → casa da fazenda.
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);const o=[];const sh=async n=>{await p.waitForTimeout(450);await p.screenshot({path:'/tmp/shots/'+n+'.png'})};
 const st=async(n,c)=>{try{o.push(n+': '+JSON.stringify(await ev(c)).slice(0,330))}catch(e){o.push('FAIL '+n+': '+e.message.slice(0,300))}};
 await ev(`SET.tips=false;META.maxArc=6`);await ev(`document.querySelector('#bFree').click()`);
 await st('save sem lar',`(function(){document.querySelector('#overlay').hidden=true;var t=document.querySelector('#tut');if(t)t.remove();S.day=12;S.h=10;L().loc="floresta";PF.lastLoc="floresta";UI().hz="aqui";UI().hzs="ativ";renderHub();return [L().lar||null,!!document.querySelector('[data-ac="lar"]'),RES.floresta[0][0]]})()`);
 await st('compra a cabana e vira opção de lar',`(function(){var lf=L();lf.job=Math.max(1,lf.job||0);S.coin=9000;buyRes("floresta",1);renderHub();var b=document.querySelector('[data-ac="lar"]');return [RS().floresta,!!b,b&&b.innerText.slice(0,40)]})()`);
 await st('escolhe e vê a despedida',`(function(){document.querySelector('[data-ac="lar"]').click();document.querySelector('[data-lp="floresta"]').click();var t=document.querySelector('#overlay').innerText;return [LAR().loc,/quarto emprestado/i.test(t),META.ach.indexOf("lar2")>=0]})()`);
 await sh('v57_despedida');
 await st('abre o lar',`(function(){document.querySelector('#lbOk').click();var ov=document.querySelector('#overlay');return [!!ov.querySelector('.larsvg'),ov.querySelectorAll('[data-lr]').length,larCap()]})()`);
 await st('constrói a varanda e dorme em casa',`(function(){var c=S.coin;document.querySelector('[data-lr="varanda"]').click();var A=LAR();var ob=A.obra;document.querySelector('#overlay').hidden=true;sleepDay();var t=document.querySelector('#tut');if(t)t.remove();return [ob,c-S.coin,A.rm.varanda,A.wake===S.day,L().loc]})()`);
 await st('manhã em casa',`(function(){document.querySelector('#overlay').hidden=true;var A=LAR();A.day=-1;S.san=50;var r=larMorning();return [r&&r.san,S.san,A.day===S.day,larMorning()]})()`);
 await st('visita na varanda',`(function(){relOf("felt").rp=60;var A=LAR();A.day=-1;var R=Math.random;Math.random=function(){return .01};var r=larMorning();Math.random=R;larMorningShow(r);var ov=document.querySelector('#overlay');var t=ov.innerText;var rp=relOf(r.out.vis).rp;ov.querySelector('[data-lv="cha"]').click();return [!!(r.out&&r.out.vis),/veio ver você/.test(t),relOf(r.out.vis).rp-rp]})()`);
 await sh('v57_visita');
 await st('jantar à noite',`(function(){S.h=18;larOpen();var b=document.querySelector('[data-lj]');if(!b)return "sem convidado";var id=b.getAttribute('data-lj'),rp=relOf(id).rp;b.click();return [relOf(id).rp-rp,LAR().jan===S.day,!!document.querySelector('.larmsg')]})()`);
 await st('cores e nome',`(function(){document.querySelector('#larNm').value="Recanto do Lago";document.querySelector('[data-lf="2"]').click();document.querySelector('[data-lt="1"]').click();return [LAR().nm,LAR().fa,LAR().te,larName()]})()`);
 await sh('v57_cabana');
 await st('cômodos lotados',`(function(){var A=LAR();A.rm={varanda:1,jardim:1,biblioteca:1};larOpen();return [larRooms().length,larCap(),document.querySelector('[data-lr="estante"]').disabled]})()`);
 await st('casa da fazenda como lar',`(function(){document.querySelector('#overlay').hidden=true;delete PF.farm;L().loc="vila";farmBuy({land:"irlam",size:0,fence:"mad",name:"Sítio Teste"});FZ().built.casa=1;larSet("fazenda");var x=resAt("vila");return [LAR().loc,larName(),x&&x.n,x&&x.b,larKind()]})()`);
 await sh('v57_fazenda');
 for(const k of ["chale","bairro","nobre","flut"]){await st('desenho '+k,`(function(){var o=ovl('<div class="fz53 lar57">'+larSVG({kind:"${k}",fa:1,te:0,rm:{varanda:1,jardim:1,biblioteca:1}})+'</div>');return document.querySelectorAll('#overlay .larsvg *').length>20})()`);await sh('v57_'+k)}
 await st('sem rolagem lateral',`document.documentElement.scrollWidth<=innerWidth`);
 o.forEach(x=>console.log(x));
};
