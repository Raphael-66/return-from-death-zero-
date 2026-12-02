# Testes automáticos

Rodam o jogo de verdade no Chrome sem janela (Playwright), com um gancho `window.__T(código)` que executa código dentro do escopo do jogo.

```bash
node tests/harness.js tests/flow.js                  # Modo Livre: viagens, exploração, moradias, sono, masmorra, menus
node tests/harness.js tests/rg.js                    # Modo Retornos: batalhas canônicas, aprendizado por morte
node tests/harness.js tests/sim.js                   # simulação de balanceamento por perfil (inicial/meio/fim)
node tests/harness.js tests/story_sim.js             # chefes da história x perfis (só Retornos / normal / investido)
N=3000 node tests/harness.js tests/rg_flow.js        # ritmo do Retornos: cartas por arco e causas de morte
MODE=rg SMART=1 N=1500 node tests/harness.js tests/monkey.js    # jogo aleatório com lutas "inteligentes"
MODE=free SMART=1 N=3000 node tests/harness.js tests/monkey.js
node tests/harness.js tests/v10.js   # família, sinergias, bestiário, missões
node tests/harness.js tests/v11.js   # torneio, móveis, forja lendária
node tests/harness.js tests/v12.js   # cônjuge em casa
node tests/harness.js tests/v13.js   # relógio, viagens em horas, comércio
node tests/harness.js tests/v20_pesca.js   # pesca: lançamento, fisgada, minijogo, diário
node tests/fish_sim.js '{"s0":0.8,"s1":1.8,"dart":1.25,"up":0.37,"upd":0.1,"dn":0.23,"dnd":0.15}'   # taxa de captura por dificuldade e vara
node tests/harness.js tests/v17.js   # grupo de batalha, caçada lendária, aliados canônicos
node tests/harness.js tests/v23_premium.js   # correio, aniversários, perfeição, linha do tempo, spoilers, música
node tests/harness.js tests/v38_encerramentos.js   # encerramentos originais, créditos, tocador em Ajustes
node tests/harness.js tests/v38_radio.js   # rádio aleatório do Modo Livre
node tests/harness.js tests/v38_comercio.js   # revender na mesma cidade não dá lucro
node tests/harness.js tests/v39_correcoes.js   # menu no topo, amizades em corações, estalagens, aba desconhecida
node tests/harness.js tests/trip.js   # viagens em horas e noite na estrada
node tests/harness.js tests/v40_hub_guia.js   # barra do Modo Livre, guia da primeira vez, alto contraste
node tests/harness.js tests/v41_selecao.js   # quartel do campo: missões, doações, tarefa do dia
node tests/harness.js tests/v42_chefes_desafio.js   # falas dos chefes e Modo Desafio
node tests/harness.js tests/v43_estrada_mercado.js   # notícias do mercado e encontros na estrada
node tests/harness.js tests/v44_trono.js   # corrida ao trono e hub em cinco abas
node tests/harness.js tests/v45_guerra2.js   # guerra 2.0: cidades e postos, povos, diplomacia, etapas, domínio
node tests/harness.js tests/v46_pessoas.js   # pessoas no Aqui e aba Pessoas com ações
node tests/harness.js tests/v47_trono2.js   # mapa de apoio, pedidos, rivais, torneio, bônus
node tests/harness.js tests/v48_qualidade.js   # consequência visível, ritual de morte e retorno, falas do Retorno, mapa sob demanda
node tests/harness.js tests/v49_dia.js   # resumo do dia, bom dia, cabeçalho do lugar
node tests/harness.js tests/v51_matriz_ui.js   # matriz de interface em 390 px
node tests/harness.js tests/v51_fosseis.js   # saves antigos carregam e rodam o dia
node tests/harness.js tests/v51_hub_rolagem.js   # o hub abre no topo e não pula sozinho
node tests/harness.js tests/v52_cenas.js   # cenas de coração dos amigos
node tests/harness.js tests/v20_versao.js   # versão 2.0: prólogo, brasões, figuras, selo e novidades
node tests/harness.js tests/v21_ambiente.js   # som ambiente: cenas, render com pico/RMS, Ajustes, céu vivo
node tests/harness.js tests/v22_trilha.js   # trilha Horas II e ambiência: render com pico/RMS/grave (SEC=28 para audição)
node tests/harness.js tests/v54_festivais.js   # festivais imersivos: portão, praça, barracas, grande momento
bash tests/ci.sh   # bateria rápida do GitHub Actions (falha em qualquer erro)
node tests/harness.js tests/v53_fazenda.js   # fazenda: compra, obras, lavoura, equipe, animais, vendas
node tests/harness.js tests/v53_sim.js   # economia da fazenda por 84 dias (4 perfis)
node tests/harness.js tests/v53_monkey_fazenda.js   # cliques aleatórios na fazenda com invariantes
node tests/harness.js tests/v50_identidade.js   # fontes, fólio do dia, ícones, cor da hora, trilha composta
```

Saída esperada no fim: `no page errors`. Linhas `FAIL` indicam passo de teste quebrado.
Variáveis: `PW` (caminho do playwright), `CHROME` (executável do Chrome). Capturas de tela vão para `/tmp`.

## Versão 2.0
O harness marca `META.pro2` e `META.v20` como vistos antes de cada teste (o prólogo e as novidades não atrapalham os testes antigos). O `v20_versao.js` desfaz isso para testar o jogador novo.
