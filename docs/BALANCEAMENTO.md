# Balanceamento (números atuais e como foram calibrados)

## Poder de referência (Atualização 14)
- `refPow(lv)`: com `a = (lv − 2)/3`, dano/rodada `16 + 2,3(a−1)`, defesa/rodada `11 + 2,2(a−1)`, vida `32 + 3,6(a−1)`.
- `tuneFoe` usa esses valores (não o baralho real). Poder exibido = dano + 0,5×defesa + 0,35×vida efetiva.
- Resultado da simulação `tests/story_sim.js` (chefes da história, % de vitória na 1ª tentativa):
  - só joga o Retornos: passa os Arcos 1–2, trava do 3 em diante (o aprendizado por morte acaba liberando).
  - evolução normal: ~40–100% conforme o chefe (média ~65%).
  - investiu no Modo Livre: ~100%.

## Inimigos (`TIERP` em `tuneFoe`)
| Nível | T (rodadas de dano total do jogador) | a (fração da vida máx. por golpe médio) | b (fração da defesa média por rodada) |
|---|---|---|---|
| mob | 2.7 | 0.13 | 0.40 |
| elite | 3.7 | 0.16 | 0.50 |
| boss | 4.6 | 0.15 | 0.55 |
| super | 5.4 | 0.15 | 0.50 |

- `vida = DPT × T × alívio × mul`; `golpe médio = (vidaMáx × a + defesaPorRodada × b) × alívio × mul`, mantendo o formato do arquétipo (`ARCH[*].pat`).
- **Alívio por nível** (`relief`): comuns/elite `1 − 0,05×(refLv − lv)` entre 0,55 e 1,35; chefes entre 0,85 e 1,3.
- `mul`: +1,5% por arco; −10% nos arcos 1–2 (exceto super); masmorras +2% por andar.
- Fase 2: golpes ×1,2 (chefe) ou ×1,3 (super).
- Traços de armadura/regeneração/proteção escalam com `DPT/20` (0,85 a 2,5; proteção no máx. 1,4).
- Dificuldade "Difícil": golpes ×1,3.

## Metas usadas na calibração (simulação `tests/sim.js`, jogador automático simples)
- Comuns: ~100% de vitória, perdendo ~25–30% da vida.
- Elite: ~80–95%. "Mortal": 30–60%.
- Chefe: 60–100% (varia com o baralho).
- Super chefe na 1ª tentativa: ~10–60% no meio do jogo e ~30–90% no fim. O bônus de Retorno pela Morte compensa.
- Robô com política simples chega ao Arco 8 do Retornos (`tests/monkey.js` com `SMART=1`).

## Economia de tempo (Modo Livre)
- Ações: 2h. Viagens: 30 min / 1h / 3h / 6h / 14h / 24–30h.
- Cansaço: 0,5 sanidade a cada meia hora entre 22h e 24h; 1,25 de madrugada.

## Super chefes canônicos (`CANON`)
Elsa, Baleia Branca, Petelgeuse, Garfiel, Regulus, Reid, Sphinx, Roswaal, Sirius, Julius, Wilhelm — cada um com `tr`, `tr2` e texto de fase 2 (`p2`).

## Fazenda (Atualização 53)
Alvo: um canteiro rende cerca de ¤ 4,5–6 por dia; um lavrador (¤ 12/dia, 8 canteiros) se paga com folga; animais se pagam em 20–30 dias.
- Terrenos: Irlam ¤ 700, Lago ¤ 900, Várzea ¤ 1.800 (× 1 / 1,5 / 2,1 pelo tamanho). Cerca de pedra + ¤ 220, sebe + ¤ 160.
- Obras: casa 400, galinheiro 450, estábulo 800, estufa 1.000, moinho 700, queijaria 650, alojamento 600.
- Animais: galinha ¤ 90 (ovo 5, ração 1), vaca ¤ 320 (leite 14, ração 4), ovelha ¤ 180 (lã 16 a cada 2 dias, ração 2). Revenda pela metade.
- Equipe: aprendiz 12, experiente 17 (+10%), mestre 24 (+20%). Vendas: 85/90/95% do preço × bônus do terreno (Irlam 1,1, Várzea 1,25).
- Simulação (`tests/v53_sim.js`, 84 dias, 3 sementes):

| Perfil | Investimento | Saldo/dia | Se paga em |
|---|---|---|---|
| Pequena, lida diária | 1.100 | +30 | ~36 dias |
| Média, lavoura + vendas, sem lida | 1.670 | +17 | ~95 dias |
| Média, lida + 8 galinhas | 3.140 | +79 | ~40 dias |
| Completa, 4 na equipe nível 2 | 10.600 | +149 | ~72 dias |

Referência: a renda mediana do Modo Livre sem fazenda é ~¤ 55/dia.

## Constelações (Atualização 58)
- Pontos até o nível 40: 1 por nível, +1 a cada 5 níveis, +1 nos níveis 20, 30 e 40 (eco) = 50. Custo da árvore inteira: 95 (cerca de 53% alcançável), por ramo: Mente 12, Corpo 10, Laços 11, Renome 17, Retorno 9, Combate 17, Vida 19.
- Juramento: nível 10 e 8 pontos no ramo. Valor estimado de cada um ≈ 4 a 6 pontos de árvore, menos o preço:
  - Estrategista: sorte +10%, +1 carta / −6 vida. Muralha: +16 vida, +6 escudo, −2 sanidade por golpe / −1 carta.
  - Coração Aberto: aliados +2, conversas +2, presentes +4 / sorte −10%. Mercador: lojas −10%, XP +15% / −5 vida.
  - Abraçar a Morte: ◆ +2 e XP +10 por Retorno, Determinação +2 / +1 sanidade por golpe. Fúria: cartas +2, +1 energia / −10 vida.
  - Vida Simples: +6 XP em atividades, +9 sanidade ao dormir / −5 vida.
- Preços com dano negativo foram evitados de propósito (um bônus negativo poderia deixar uma carta com dano ≤ 0).
- Desaprender: grátis até o nível 10, depois ◆ 1 por nível. Redistribuir tudo: grátis até o nível 10, depois ◆ 10.

## Treino e nível dos inimigos (Atualização 59)
- `refLv = max(arcBaseLv(arco) + (nível−1)×0,25, round(nível×0,95))`. Nível 1 → 5, 10 → 10, 20 → 19, 40 → 38, 60 → 57.
- Antes, no teto de cada arco, o nível de referência já ficava perto do nível do jogador (ex.: Arco 8, nível 40 → ~39), mas os atributos puxavam os inimigos para cima.
- Simulação rápida (perfil novo, sem árvore, sem equipamento; poder do jogador / recomendado):
  - nível 40: sem treino 34/84, treino médio (atributos = 0,4 × nível) 56/84, treino pesado (0,9 × nível) 90/84;
  - nível 60: sem treino 34/113, treino médio 68/113, treino pesado 124/113.
  
  Árvore, equipamentos, cartas e laços completam a diferença: quem treina pesado passa do recomendado.
- Sessões perfeitas para chegar a um atributo: 10 → ~10, 25 → ~35, 50 → ~108. Com 4 treinos cheios por dia, 50 num atributo leva umas 4 semanas de jogo.

## Dificuldade medida (Atualização 64)
- Ferramenta: `N=24 node tests/harness.js tests/v64_dificuldade.js` (emboscadas e chefes por arco, 3 perfis, e vitória por razão de poder).
- A razão de poder (`myPower()/recPower(lv)`) prevê bem o resultado; os limites do rótulo saíram daí (1,1 / 0,9 / 0,6).
- Energia é o recurso mais forte: cada +1 por rodada vale cerca de +33% de ações. Toda fonte nova de energia permanente precisa passar pelo robô antes.
- Metas para os próximos ajustes: emboscadas do jogador normal entre 80 e 95% de vitória; chefes entre 55 e 85% (≈1,2 a 1,8 tentativas). Use os dados reais de `PF.atc64`.

## Chefes calibrados (Atualização 65)
- Calibrador (não está no CI, é ferramenta): `PROF=normal ARCS=6 MULS=1.1,1.2,1.3 N=12 node tests/harness.js tests/calibrar_chefes.js` (com `CUR=1` mede os valores atuais). Varie `BOSSMUL65[arco]` (vida e golpes) ou, com `ATK=1 BASE=<mul>`, `BOSSATK65[arco]` (só golpes).
- Valores atuais: `BOSSMUL65={1:.9,2:1.29,3:1.44,4:1.4,5:1.33,6:1.3,7:1.3,8:1.3}`, `BOSSATK65={6:1.24,7:1.62,8:1.4}` (os demais 1).
- Bônus fixo por carta: até +4 inteiro, acima vale metade (`SOFT65`).
- Ajuda opcional: −18% de vida e golpes no chefe, oferecida depois de 2 derrotas sem vitória.
- Ao mudar cartas, árvore ou atributos, rode `tests/v64_dificuldade.js` e confira se os chefes do perfil normal continuam entre 55% e 85%.

## Chefes e treino (Atualização 66)
- Os chefes dos arcos acompanham o índice de treino (`trainIdx66` = média dos atributos ÷ nível). Acima de 0,3: golpes ×(1 + KA66·(índice − 0,3)), vida pela raiz.
- Metas no robô: perfil normal entre 50 e 70% (o Arco 1 pode ser mais fácil); quem treinou muito entre 60 e 75%. Ruído com 30 lutas: ±10%.
- Valores atuais em `HISTORICO.md` (Atualização 66). Recalibre com `tests/calibrar_chefes.js` (modos `CUR=1`, `MULS`, `ATK=1`, `K=1`).
