// Atualização 62: o último toque de um minijogo não pode "clicar" no Continuar da tela de resultado.
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);const o=[];
 await ev(`SET.tips=false;META.maxArc=1`);await ev(`document.querySelector('#bFree').click()`);
 await ev(`(function(){document.querySelector('#overlay').hidden=true;var t=document.querySelector('#tut');if(t)t.remove();PF.tree={};S.h=9})()`);
 for(const [act,sel,n] of [["Treinar com a espada","#cGo",8]]){
  await ev(`(function(){var i=allActs().findIndex(function(x){return x.n==="${act}"});doAct(i)})()`);
  await p.waitForTimeout(500);
  for(let k=0;k<n;k++){const b=await p.$(sel);if(!b)break;const r=await b.boundingBox();await p.mouse.click(r.x+r.width/2,r.y+r.height/2);await p.waitForTimeout(120)}
  await p.waitForTimeout(900);
  const r=await ev(`(function(){var ov=document.querySelector('#overlay');return [ov.hidden,/Continuar/.test(ov.innerText),/DESEMPENHO|Desempenho/.test(ov.innerText)]})()`);
  o.push((JSON.stringify(r)===JSON.stringify([false,true,true])?'':'FAIL ')+'resultado continua na tela depois do último golpe: '+JSON.stringify(r));
 }
 // simula o clique fantasma do Android: pointerdown termina o minijogo e o click chega no botão novo
 for(const [act,bot] of [["Treinar com a espada",`(function(){var b=document.querySelector('#cGo');for(var i=0;i<8;i++)b.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true}))})()`],
   ["Treino de esquiva",null]]){
  await ev(`(function(){document.querySelector('#overlay').hidden=true;S.h=9;var i=allActs().findIndex(function(x){return x.n==="${act}"});doAct(i)})()`);
  await p.waitForTimeout(400);
  if(bot)await ev(bot);else{await ev(`(function(){var s=document.querySelector('#mgSkip');if(s)s.click()})()`);}
  await p.waitForTimeout(200);
  const r=await ev(`(function(){var ov=document.querySelector('#overlay'),b=document.querySelector('#bOk');if(!b)return "sem botão";if(${bot?1:0})b.click();var a=[ov.hidden,!!document.querySelector('#bOk')];var b2=document.querySelector('#bOk');if(b2){b2.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true}));b2.click()}return a.concat([ov.hidden||!document.querySelector('#bOk')])})()`);
  o.push((JSON.stringify(r)===JSON.stringify([false,true,true])?'':'FAIL ')+act+': clique fantasma ignorado, toque novo fecha: '+JSON.stringify(r));
 }
 o.forEach(x=>console.log(x));
};
