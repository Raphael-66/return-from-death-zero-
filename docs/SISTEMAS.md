# Sistemas do jogo

## Batalha (cartas)
- Energia por rodada `enMax()` (3 + bônus), mão `handSize()` (5 + bônus), vida `maxHp()`.
- Carta: `{n,c(custo),dmg,multi,blk,heal,draw,en,weak,dot,pay,san,o(dono)}`. Bônus de dano/defesa: `bonus(dono)`.
- Inimigo: `cfg = {enemy, hp, intents[], i2[] (fase 2), arch, lv, tier, tr, tr2, drain, hold, win, lose}`.
- **Níveis de inimigo** (`tier`): `mob`, `elite`, `boss`, `super`. Super chefes = personagens canônicos (`CANON`).
- **Traços** (`tr`, `tr2` na fase 2): `multi` (golpes por rodada), `armor` (armadura renovada), `ward` (reduz cada golpe seu), `enrage` (fúria a partir da rodada N, +10%/rodada), `regen`.
- `levelize(cfg)` → `tuneFoe`: vida e golpes calculados a partir do **baralho do jogador** (simulação `estPT`) e da vida dele. Veja `BALANCEAMENTO.md`.
- **Retorno pela Morte**: cada derrota para o mesmo chefe no Retornos dá −8% vida e −4% golpes na próxima tentativa (até −40%/−20%). Guardado em `RG.bt`.
- **Sinergias**: Laço (carta de alguém próximo logo depois de uma de Subaru), Duplas (`PAIRS`), Par (cura após carta do par; casado salva de golpe fatal 1×), Filhos (carta própria aos 10 anos com laço 40).
- Animações: `fxDiff` compara estado antes/depois de `playCard`/`endTurn`.

## Ligação entre os modos
- Força vem do Modo Livre (equipamentos, árvore, atributos, cartas, laços/sinergias, lendárias) e é usada nas batalhas da história, que têm poder fixo por arco.
- O arco do Retornos (`META.maxArc`, função `storyArc`) limita nível, atributos, laços e etapas do romance no Modo Livre.

## Modo Retornos
- Marcos canônicos (`CFLAGS`) são copiados para `PF.canon` e liberam etapas do romance no Modo Livre (`CREQ`).
- Ritmo: 3–5 cartas comuns entre momentos da história; medidores com efeito elástico (ganhos ×0,6 acima de 65 e ×0,35 acima de 80; perdas ×0,75 abaixo de 35 e ×0,5 abaixo de 20).
- 8 arcos (`ARCS`), cartas `K(...)`, medidores, mortes (`DTH`, `rgDie`), memórias, metas (`AGOAL`), prova final (`trialCfg`), emboscadas (`encounterCard`).
- Batalhas da história: `BAT.elsa` (segurar 6 rodadas), `lobos`, `baleia`, `culto` (Petelgeuse), `garfiel`, `regulus`, `torre` (Reid), `imperio`, `mortos` (Sphinx).

## Modo Livre
- **Relógio**: `S.h` de 7 (07:00) até 31 (07:00 do dia seguinte). Ações custam 2h (`advanceTime()`). 22–24h: −1 sanidade/h; madrugada: −2,5/h, XP −25%, −15% vida nas lutas. Dormir tarde reduz o descanso e acorda mais tarde; às 31h desmaio (−10, acorda 12:00).
- **Mapa**: `PLACES` (+ `vil` para vilas, `dg` para masmorras), `POS` (640×760), `ROADS`, regiões `ZONE` (M Mathers, C Centro, O Oeste, A Augria, V Vollachia).
- **Viagem**: `travelH(a,b)` em horas (30 min até 2 dias), montarias encurtam, viagens longas acampam às 22:00 (ou seguem de noite com risco).
- **Moradias** `RES[lugar]` = `[nome, preço, bônus de sono, aluguel/semana, descrição]`. Dormir acorda onde dormiu (`sleepPlace`). Móveis `FURN` por casa.
- **Romance**: estágios `STG` (pontos `rp`), status `corte → namoro → noivado → casado` (`rsOf`), morar juntos, lua de mel, ações `YACT`, filhos (gravidez 10 dias, crescem 1 ano/semana, até 3).
- **Cônjuge**: morando juntos, à tarde/noite está na casa do casal (`coupleHome`).
- **Masmorras** `DUN`: 8 a 16 andares, guardião a cada 5, elites, acampamentos, armadilhas, saque em mochila.
- **Missões** `SQ`: passos `visit`, `fight`, `explore`, `pay`, `boss`, `choice`; até 3 ativas.
- **Torneio** semanal na Capital: quartas (elite), semi (chefe), final (super: Julius/Wilhelm/Garfiel).
- **Salão dos Ecos** (Capital): revanche diária com cada super chefe.
- **Forja lendária** (Loja): 3 essências do super chefe + ¤1500 + ◆5 → carta `LEG`.
- **Comércio**: `TG` (10 mercadorias), `TCITY` (12 cidades); preço = base × origem/distância/procura × oscilação diária × oferta do dia; carga 12 (+montaria).
- **Bestiário**: registra cada inimigo (vitórias, derrotas, traços); 1ª vitória contra chefe ◆+1, super ◆+2.
- Outros: pesca, mercado/forja de equipamento, pedidos, negócios, facções, pets/montarias, estações e festivais, rede de relações, diário.

## Pesca
- `SPOTS` (um por lugar do mapa) e `FISH` (`s` = pontos, `b` = comportamento, `tm`/`se`/`rain` = condições). `pickFish` sorteia entre as espécies ativas; a força do lançamento (`FS.power`) aumenta a chance de raros.
- Minijogo em `fHook` (estado `FS.G`): barra `barH` cresce com a vara; progresso sobe dentro da barra e cai fora; baú (`chest`) e captura perfeita.

## Moedas
¤ moedas (comuns) · ◆ fragmentos (raros) · ☾ sanidade · ↺ mortes.

## Acabamento (Atualização 23)
- **Spoilers**: `MASKN` (regex por nome e arco) + `maskFuture(root)`, aplicado ao `#pane` por um `MutationObserver` no `#overlay` e no `openMenu`. Usa `nowArc()`.
- **Perfeição**: `perfCats()` devolve categorias `{n,got,tot,w}`; `perfPct()` faz a média ponderada; `perfCheck()` libera `perf25/50/100`.
- **Linha do tempo**: `META.tl` (até 60), `META.tlBest`, `epithet(id,n)`; `RG.tStart` marca a carta em que o retorno começou.
- **Correio**: `PF.mail` (até 40 cartas `{d,f,w,t,x,g,got,rd}`), `MAILT` (cartas por remetente), `mailMorning()` roda ao acordar, `openMail()`. Botão `#hMail` no cartão do dia.
- **Aniversários**: `BDAY` (estação, dia), `bdOn(day)`, bônus ×3 no `relAdd` quando o clique veio de um presente (`GIFTCLK`); `PF.bdg` evita repetir no mesmo ano.
- **Som**: `aud()` monta compressor, reverberação e barramentos (`AUD.mus`, `AUD.fx`); `MOODS` define a trilha; `musMood()` escolhe pelo que está na tela. `SET.mus`, `SET.musv`, `SET.calm`.

## Mapa e lugares (Atualização 24)
- O mapa tem 720×780 (`MAPW2`, `MAPH2`); `POS` foi deslocado 80 px para a direita para abrir Kararagi (zona `K`). `mapArt()` desenha o terreno; `mapSVG` desenha estradas (`roadPath`), névoa, nós e controles. `MAPSEL` guarda o lugar tocado; `plSheetHTML(id)` monta a ficha; `mapBind()` intercepta os toques no cartão do mapa (fase de captura).
- `plFeat(loc)` lista o que há num lugar (atividade única, masmorra, pesca, comércio, mercado, moradia, missões, negócios, eventos).
- `UACT[loc]`: atividade única do dia (`run()` devolve [texto, efeito] ou `ui` = race/auction/rebuild/duel). `PF.ua` (dia feito), `PF.uaN` (contagem com `multi`), `PF.uaSeen`. Categoria `uniq` em `ACAT` ("Especial daqui"), aberta por padrão.
- `PEV[loc]`: eventos de chegada (formato dos eventos de vida, efeitos por `applyLF`). Disparam com 40% de chance na chegada, no máximo um por dia e lugar; a primeira visita mostra `arrivalCard`. `PF.lastLoc`, `PF.pvis` (lugares visitados).
- Cidade das Cinzas: `PF.rb` (0–100). Em 50% cria `RES.cinzas`; em 75% libera o comércio (`tradeOk`).

## Facções da história e guerra (Atualização 25)
- `CAMP` (5 campos), `CRK` (postos), `PF.camp {id, inf{}, sw, task}`; `campPerk()` soma bônus no `eq()` do Modo Livre; `campJoin(id)` faz a troca com custo.
- Mapa: `MOX/MOY` (140, 200) deslocam o mapa antigo; `mapArt` envolve o desenho antigo num `<g transform>` e acrescenta Gusteko, Kararagi e o sul. Lugares `post:1` têm arco 9 até `warEra()` (= `META.ends` não vazio); `postOpen()` libera.
- Guerra: `PF.war {on, ter{id:{o,s}}, rel{vol,gus,kar}, atk[], mor{}, ban, log[], fr}`; `warTick()` roda ao dormir; `warBattle(kind, ter, nat, wave, ref)` monta a batalha (`cfg.war`); o `endBattle` troca o botão Continuar para a segunda onda ou para `warResult`. `placeOcc(loc)` bloqueia comércio e atividade única.

## Fazenda (Atualização 53)
- `PF.farm {land, loc, name, size, fence, roof, sym, built{}, obra{id,left}, plots[{c,g,w,r}], gh[], plan, gplan, an{gal,vac,ove}, fed, lida, work[{n,lv,tr,role,mood,unp,bon}], pool{day,c[]}, keep, conv{}, rep, tot{h,sold}}`. `FZ()` devolve `null` sem fazenda.
- `farmNight(d)` roda no `sleepDay` (camada 53) **antes** do resumo da manhã: obra → salários e ânimo → lavoura da equipe → crescimento (rega ou chuva; estação) → bichos → animais → moinho/queijaria → vendas → relatório (`F.rep`). `today49` ganha uma linha.
- `farmWork()` é a lida manual (2h, uma por dia). `fzPick`/`fzBest` escolhem a cultura que dá tempo na estação.
- Produtos são `GOODS` com prefixo `fz_` no `LT()`; frutas entram nas listas `any` de `DON` que pedem frutas.
- Interface: `farmBuyUI(land)`, `farmOpen()` (abas em `FZUI.tab`), ilustração `fzSVG(o, live)`. Ação no mapa: `faz:buy`/`faz:open` (categoria `faz` em `ACAT`). Mundo: `WSEC` id `faz`.

## Constelações (Atualização 58)
- Árvore de habilidades (`BR`/`ND`, pontos em `PF.tree`, `PF.pts`) mostrada como mapa por ramo (`cstBuild`, `cstSVG`). Use `trRaw(id)` para o nível comprado; `tr(id)` inclui os nós virtuais do juramento ativo.
- Juramentos: `JUR[ramo]` com `eq` (somas em `eq(k)`) e `tr` (níveis virtuais). Ativo: `jurAct()`; condições: `jurOk(ramo)` (nível ≥ `JUR_LV`, ≥ `JUR_PTS` pontos no ramo, `brSpent`).
- Nó novo: adicione em `BR`, refaça `ND` e dê uma etiqueta em `NTAG` (b, l, r, t).

## Atributos e treino (Atualização 59)
- `ATTR` tem 5 entradas (vit, res, pow, int, agi). Efeitos: `vitB`, `resRed`, `powB`, `intB`/`intXp`, `dodgeCh`. Marcos: `MARCOS[k]`, nível de marco `mk(k)`.
- Fôlego: `FOL()` (renova a cada dia), custo `FOL_COST`; o ganho passa por `trainGain` × `TRAIN_F`.
- Minijogos de treino: `MG.combo`, `MG.run`, `MG.parry`, `MG.dodge` (+ `memory`). A atividade com `tr` passa `o.lv` = atributo principal (`mainAttr`), e `o.hard` deixa mais difícil.

## Habilidades (Atualização 60)
- Ids atuais: `b3`, `f3`, `f1` e `xa1…xg6`. Ids antigos não existem mais na árvore, mas `tr(idAntigo)` ainda funciona por `ALIAS60` (não use ids antigos em código novo).
- Mecânicas novas ficam nos envoltórios `_sb60` (início da batalha), `_pc60` (carta jogada; `B.pcd` conta cartas de dano na rodada, `B.fb` marca o primeiro sangue), `_et60` (fim da rodada), `_eb60h` (fim da batalha; `PF.dv` guarda o inimigo do déjà vu) e `_fa60` (Rotina).
