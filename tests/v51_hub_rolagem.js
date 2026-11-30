// Atualização 51: o hub abre no topo e não pula sozinho quando as gavetas nascem abertas.
module.exports=async p=>{const ev=s=>p.evaluate(s2=>__T(s2),s);const o=[];
 await ev(`try{localStorage.clear()}catch(e){}`);await p.reload();await p.waitForTimeout(600);
 await ev(`SET.tips=false;document.querySelector('#bFree').click()`);await p.waitForTimeout(700);
 o.push('abre no topo: '+await ev(`document.querySelector('#hub').scrollTop`));
 await ev(`(function(){document.querySelector('#overlay').hidden=true;document.querySelector('#hub').scrollTop=300;renderHub()})()`);await p.waitForTimeout(500);
 o.push('depois de atualizar (esperado ~300): '+await ev(`document.querySelector('#hub').scrollTop`));
 await ev(`hzSet("pess")`);await p.waitForTimeout(200);o.push('trocar de aba volta ao topo: '+await ev(`document.querySelector('#hub').scrollTop`));
 await ev(`(function(){hzSet("aqui");var s=document.querySelector('#hub details.drawer:not([open]) > summary');if(s)s.click()})()`);await p.waitForTimeout(700);
 o.push('gaveta tocada continua funcionando: '+await ev(`!!document.querySelector('#hub details.drawer[open]')`));
 o.forEach(x=>console.log(x));
};
