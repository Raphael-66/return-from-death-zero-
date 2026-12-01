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
