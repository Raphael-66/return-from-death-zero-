#!/bin/bash
# Bateria rápida usada pelo GitHub Actions (e por quem quiser rodar à mão).
# Falha se algum teste imprimir FAIL, erro de página, erro de console ou erro do próprio teste.
cd "$(dirname "$0")/.."
python3 -c "
import re;s=open('index.html').read();b=max(re.findall(r'<script>(.*?)</script>',s,re.S),key=len);open('/tmp/jogo.js','w').write(b)" && node --check /tmp/jogo.js || { echo "Erro de sintaxe no script do jogo"; exit 1; }
fail=0
run(){ out=$(timeout 600 "$@" 2>&1); echo "$out" | tail -4; if echo "$out" | grep -qE "^FAIL|PAGEERR|CONSOLE |TESTERR"; then echo "::error::falhou: $*"; fail=1; fi; }
for t in flow rg v20_versao v21_ambiente v22_trilha v54_festivais v56_cancoes v51_fosseis v51_hub_rolagem v51_matriz_ui v52_cenas v53_fazenda v53_monkey_fazenda; do echo "== $t"; run node tests/harness.js tests/$t.js; done
echo "== monkey livre"; MODE=free SMART=1 N=300 run node tests/harness.js tests/monkey.js
echo "== monkey retornos"; MODE=rg SMART=1 N=300 run node tests/harness.js tests/monkey.js
exit $fail
