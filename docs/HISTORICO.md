# Histórico de versões

## 2026-11-25 — Atualização 21: negócios e backup
- Negócios: foco de produção (`FOCO`: equilibrado, volume, qualidade), equipe (`STAFF`: vendedor que vende sozinho com 15% de comissão, supervisor +20%, guarda contra roubo), gerentes canônicos (`MGR`: Felt, Petra, Ram, Otto, Anastasia, Frederica, respeitando o arco), eventos diários (`BEV`), relatório da manhã (`PF.bizRep`), histórico de 7 dias com gráfico e lucro total (`PF.bizTot`).
- 4 comércios novos que produzem mercadorias de rota num armazém (Peixaria, Serraria, Veio arrendado, Vinícola), carregáveis na carroça para o comércio entre cidades.
- Backup em Ajustes: baixar arquivo, copiar código, restaurar de arquivo ou código (todas as chaves `rpm_*`).
- Mobbin (conector) exige plano pago: não foi usado.

## 2026-11-24 — Atualização 20: pesca nova
- 13 pontos de pesca, um por lugar do mapa (`FSPOT`/`SPOTS` com `place`), 88 espécies (7 a 10 por lugar), com comportamento (`b`: mixed, smooth, dart, sinker, floater), horário (`tm`), estação (`se`) e chuva (`rain`).
- Minijogo inspirado em Stardew Valley: barra de força no lançamento (lançamentos fortes atraem raros), fisgada, barra vertical com física (segurar sobe, soltar cai), medidor de captura, baú de tesouro e captura perfeita (bônus em moedas).
- Modo Livre: pesca no lugar onde você está (ação "Pescar" no mapa, categoria Pesca), 30 min por lançamento, sem limite de tentativas. Retornos: escolhe o ponto pelos arcos alcançados, com tentativas limitadas.
- Diário de pesca agrupado por lugar, com raridade, comportamento e condições. Conquistas novas.
- Calibração em `tests/fish_sim.js` (jogador simulado com reação humana).

## 2026-11-24 — Troca rápida de modo
- Botão "⇄" no lugar do título, no hub do Modo Livre e no topo do Retornos (`modeBtn`), trocando direto de modo (salva antes). Corrige o título "Modo Livre" cortado no topo.

## 2026-11-24 — Atualização 18: interface em gavetas
- Hub do Modo Livre reorganizado em gavetas (`hubDrawers`, estado em `PF.ui.open`), sem remover nada: cartão do dia com botão Dormir e ajuda recolhida; ações do lugar agrupadas (Explorar e lutar, Onde dormir e morar, Comércio e serviços, Missões, Festival); Pessoas aqui; Atividades com subgavetas (Vínculos, Treino, Mente, Vida, Da IA, Preparar o próximo Retorno, Especiais); Vida, casa e relacionamentos; Serviços da cidade; Perfil, história e poder (com indicador de poder no título).
- Menu com 4 categorias (Subaru, Pessoas, Mundo, Jogo) e abas dentro de cada uma (`MGROUP`).
- Correção: botão do Torneio era substituído por um Comércio duplicado (variável capturada errada na Atualização 16).

## 2026-11-24 — Atualização 17: grupo de batalha, caçadas lendárias e aliados canônicos
- Baralhos de parceiro para Felt, Reinhard, Crusch, Wilhelm, Ferris, Julius, Priscilla, Anastasia, Otto, Garfiel, Frederica, Al, Vincent e Roswaal.
- Modo Retornos: aliados fiéis ao cânone em cada batalha (Elsa: Emilia e Felt; lobos: Rem e Ram; Baleia: Rem, Crusch, Wilhelm, Ferris; Petelgeuse: Julius, Wilhelm, Ferris; Garfiel: Otto e Ram; Regulus: Emilia e Reinhard; Reid: Julius e Emilia; Império: Rem, Al, Vincent; Sphinx: Emilia, Beatrice, Ram). Provas e emboscadas usam o grupo do arco (`ARCALLY`).
- Modo Livre: "Grupo de batalha" (até 3 parceiros, ou automático) vale em caçadas, masmorras, ecos, torneio e covis (`PF.party`).
- Caçadas lendárias (`LH`): 7 feras (Garmr, Fênix Cinzenta, Grande Coelho, Hidra, Escorpião Imperador, Dragão de Geada, Serpente Negra); aceitar na Guilda, rastrear explorando 2×, covil com 2 guardiões + lendário; ameaça cresce a cada abate; volta em 7 dias.
- Ajustes: Baleia sem regeneração na fase 1, Regulus com proteção 3, Sphinx regeneração 4, chefes dos Arcos 6–8 mais duros (`mul`).

## 2026-11-24 — Atualização 16: ninguém aparece antes da hora
- `CHAR_ARC` / `CHAR_RE`: cada personagem só aparece a partir do arco em que entra na história (Retornos e Modo Livre): pessoas no mapa, aliados nas lutas, cartas comuns e globais do Retornos, atividades, eventos e eventos de vida.
- Modo Livre segue a história: `arcReach` não tem mais mínimo de Arco 2. No Arco 1 o cenário é a Capital (Mansão, Irlam, floresta e caverna passam para o Arco 2); Subaru dorme num canto do depósito de Rom; Emilia e Felt aparecem na Capital; atividades neutras da casa acontecem na Capital.
- Rem, Ram e Beatrice passam a ser do Arco 2; torneio só a partir do Arco 3.

## 2026-11-24 — Atualização 15: marcos canônicos, reinício completo e Retornos mais longo
- Romance depende de momentos canônicos vividos no Retornos (`CREQ`, `PF.canon`): Emilia (promessa no Arco 3 + beijo no Santuário no Arco 4), Rem (recomeçar do zero no Arco 3; adormecida do fim do Arco 3 até despertar no Arco 7), Ram (dizer que ela pode escolher a própria vida, Arco 4), Beatrice (contrato, Arco 4), Crusch (aliança na caçada, Arco 3), Anastasia (Arco 5), Priscilla (Arco 7).
- Cartas novas: `a4_ram`, `a4_kiss`, `a7_rem`. Saves antigos que já passaram desses arcos recebem os marcos implícitos.
- "Recomeçar tudo" apaga Retornos, Modo Livre e perfil (mantém conquistas e galeria).
- Retornos: 3 a 5 cartas comuns entre momentos da história, medidores começam entre 42 e 58, efeito elástico perto dos extremos, 24 situações novas do dia a dia e cartas que corrigem medidores perigosos.

## 2026-11-24 — Atualização 14: Modo Livre ligado à história
- Inimigos usam um **poder de referência por nível** (`refPow`), não copiam mais o baralho do jogador: evoluir no Modo Livre torna os chefes da história mais fáceis.
- Chefes da história com nível fixo por arco (2 + 3×arco + 2); o Retornos não ajusta mais o nível ao jogador.
- Limites pelo arco alcançado no Retornos: nível (8/12/16/20/25/30/35/40), atributos (3 + 3×arco), laços (Amigos no Arco 1 … Inseparáveis no Arco 5), namoro no Arco 3, noivado no 5, casamento no 6, filhos no 7. Progresso antigo acima do limite é mantido.
- Bônus de mortes com teto (+3), antes ilimitado.
- Painel "Próxima batalha da história" com poder do jogador × recomendado; o mesmo aviso aparece nas lutas contra chefes.
- Imperio (Arco 7) virou super chefe; ajustes de traços de Baleia, Regulus, Garfiel, Reid e Sphinx.

## 2026-11-24 — Relógio de horas e comércio (Atualização 13)
- Relógio sem limite com cansaço, madrugada, dormir tarde e desmaio às 07:00.
- Viagens em horas, viagem noturna com emboscadas.
- Comércio entre 12 cidades com 10 mercadorias.

## 2026-11-24 — Cônjuge em casa
- Morando juntos, o par fica na casa do casal à tarde/noite e muitas manhãs.

## 2026-11-24 — Atualização 11
- Torneio semanal na Capital, decoração das moradias (10 móveis), cartas lendárias com essências de super chefes. Julius e Wilhelm viram super chefes.

## 2026-11-24 — Atualização 10
- Animações de batalha, bestiário, 13 missões secundárias, sinergias com relacionamentos, 7 ações a dois, filhos.

## 2026-11-23 — Viagens por regiões
- Custo de viagem por regiões (substituído pelas horas na Atualização 13).

## 2026-11-23 — Atualização 8
- Rebalanceamento total das batalhas (vida e golpes adaptados ao baralho do jogador), super chefes canônicos com traços e fase 2, aprendizado por morte.
- Masmorras de 8 a 16 andares com mobs por ambiente e variações aleatórias.
- Bug corrigido: dormir sempre acordava na Mansão. Moradias em várias cidades.
- Vilas novas (Pedraferro, Liphas, Ribeirinha, Guaral), mapa maior em escala, Salão dos Ecos.
- Tela inicial só com Modo Retornos e Modo Livre.
- Correções: barra de vida invisível na batalha, toast deformado, texto de derrota.

## 2026-11-23 — Publicação
- GitHub Pages ativado (branch `main`, raiz). Pacote PWA (manifest, service worker, ícones).

## Atualização 22 — refinamentos
- Dicas de primeira vez (Modo Livre, Retornos, batalha, noite, pesca, negócios, comércio, masmorra, grupo). Botões "Entendi" e "Desligar dicas"; em Ajustes dá para religar e rever.
- Backup automático: ao dormir no Modo Livre e ao fim de cada arco, até 3 cópias em `rpm_bak` (a mais recente é substituída se tiver menos de 10 min). Restaurar em Ajustes.
- Aviso de versão nova: quando o service worker troca, aparece a barra "Nova versão do jogo instalada · tocar para atualizar". O registro checa atualização a cada 30 min.
- Perfil em gavetas: Atributos (com resumo) e "Como evoluir"; título com pontos livres da árvore.
- Teste: `tests/v22_refino.js`.

## Atualização 23 — acabamento premium
- **Guarda de spoilers**: nomes de personagens de arcos futuros viram "???" nos menus (Romance, Loja, Relíquias, Missões, Conquistas...). Barras de Vínculos de quem ainda não apareceu somem, itens do Mercado com esses nomes não são vendidos e a Galeria só lista quem já entrou. Corrigido: Vínculos do Modo Livre mostrava Rem, Ram e Beatrice no Arco 1.
- **Medidor de perfeição**: porcentagem geral (história, conquistas, códice, bestiário, pesca, missões, vínculos, lendárias, negócios, cartas lidas), no topo de Conquistas e na tela inicial. Conquistas de 25%, 50% e 100%.
- **Linha do tempo dos retornos**: cada morte nos Retornos ganha um apelido ("Subaru, o Exausto") e quantas cartas durou. Aparece na tela de morte e no Códice, com o retorno mais longo em destaque.
- **Correio da manhã** (Modo Livre): cartas de amigos (por arco e relação), cônjuge, filhos, resumo semanal dos negócios, aviso de festival e aniversários. Algumas trazem moedas, chá, XP ou relação.
- **Aniversários** no calendário do jogo: presente no dia vale o triplo (uma vez por ano). Aparecem no mapa e na aba Mundo › Calendário.
- **Som**: trilha ambiente gerada no aparelho (Web Audio, sem arquivos), com humor para título, dia, noite, pesca, Retornos e batalha; efeitos sonoros refeitos. Ajustes: música, volume e "menos movimento".
- **Visual**: tela inicial nova (cartões de modo, partículas, selo de perfeição), transições entre telas e abas, menu com cabeçalho fixo e botão Fechar sempre visível, emblema animado do inimigo e histórico curto na batalha, avisos com vidro fosco, nota da carta legível em qualquer fundo, "−0" dos negócios corrigido.
- **Offline**: o service worker guarda as fontes na primeira visita.
- Teste: `tests/v23_premium.js`.

## Atualização 24 — mapa novo e cidades com vida própria
- **Mapa redesenhado**: terra e mar, montanhas nevadas, florestas, dunas, rios, lagos, a grande árvore Flugel, estradas curvas, rosa dos ventos e escala. Névoa sobre o que ainda não chegou na história (nomes viram "???"). Pino e halo em "você está aqui", ✦ onde há atividade única hoje, ponto azul em lugares nunca visitados. Botões de zoom e de centralizar.
- **Toque num lugar abre uma ficha** (o que há lá, quem está lá agora, tempo de viagem) com o botão "Viajar". Antes, tocar já viajava.
- **8 cidades novas**: Bairro Pobre (Arco 1), Colinas do Moinho e Haras dos Dragões (Arco 2), Domínio Karsten (Arco 3), Ilha do Farol e Bazar de Kararagi (Arco 5), Acampamento da Mata (Arco 7) e Cidade das Cinzas (Arco 8). Cada uma tem espólios próprios, inimigos do ambiente e, quando faz sentido, moradia, mercado e comércio.
- **Atividades únicas (✦), uma por dia em cada lugar**: Depósito do Rom (vende espólios +20%), colheita, corrida de dragões-terrestres com aposta, duelo com a guarda Karsten, noite no farol, leilão de Kararagi, caçada na mata, reconstrução da Cidade das Cinzas (com etapas que liberam moradia e comércio). Cidades antigas também ganharam a sua: histórias em Irlam, sombra da Flugel, turno na forja, fogão comunitário, boatos da caravana (mostra a melhor rota de comércio do dia), gôndola em Pristella, chá no Santuário, leitura na Torre, arena de Guaral e mesa de estratégia em Vollachia.
- **Eventos de chegada**: cada lugar tem cenas próprias com escolhas. Na primeira visita aparece uma ficha de boas-vindas.
- **Pesca**: Lago do Farol, com 5 espécies novas.
- **Comércio**: tapetes de Kararagi, selas de dragão e farinha do moinho.
- **Atlas** na aba Mundo, por região, e "Lugares visitados" no medidor de perfeição. Conquistas novas: Andarilho, Cartógrafo, Turista dedicado, corrida, leilão e reconstrução.
- Teste: `tests/v24_mapa.js`.

## Atualização 25 — gavetas em sanfona
- No Modo Livre, abrir uma gaveta fecha as outras do mesmo grupo (ações do lugar, atividades, cartões do hub). A que abriu é trazida para a vista. Ao montar a tela, se houver várias abertas no mesmo grupo, só a primeira fica aberta.
- Teste: `tests/v25_gavetas.js`.

## Atualização 25 (parte 2) — Campos da Seleção, nações vizinhas e guerra entre impérios
Decisões do dono: só no Modo Livre; guerra = mapa de territórios + batalhas decisivas; guerras são "e se..." e só abrem depois do fim do Arco 8; um campo por vez, troca com custo.
- **Campos da Seleção** (a partir do Arco 3): Emilia, Crusch, Priscilla, Anastasia e Felt, escolhidos no Salão da Seleção (Capital). Influência, 5 postos com bônus, tarefa diária na sede do campo. Trocar custa metade da influência antiga e −12 de relação com a candidata, com 7 dias de espera. Aba Mundo › Seleção.
- **Mapa maior (880×1120)**: Reino Sagrado de Gusteko ao norte, Cidades-Estado de Kararagi a oeste e mais terras de Vollachia ao sul. Lugares novos (Gusteko, Passo Nevado, Mosteiro do Gelo, Porto das Velas, Rota do Oásis) ficam como "Após o fim" até o Arco 8 terminar.
- **Guerra entre impérios** (depois do fim): 14 territórios de 4 nações (`TER`, `NAT`). Vollachia e Gusteko atacam (aviso com 2 dias); defenda numa batalha decisiva ou reforce com moedas. Sala de guerra na Capital: territórios, missões de front (Estandartes ⚑), diplomacia (aliança ou guerra com Kararagi, trégua com moral baixa) e crônica. Ofensivas custam ⚑3 e são batalhas em duas ondas: vanguarda e depois o general (chefe com fase 2). Tomar a capital de uma nação faz ela se render e pagar tributo. Lugares ocupados não têm comércio nem atividade única, e podem ter patrulhas. No mapa: cor de cada nação, frentes de guerra em vermelho e ⚔ nos ataques a caminho.
- Teste: `tests/v25_guerra.js`.

## Atualização 26 — identidade visual
- **Emblemas em SVG** desenhados para o jogo (traço de gravura, 24×24, `ICO` + sprite `#icoSprite`): 35 lugares, 4 nações, 5 brasões dos campos da Seleção e os ícones dos modos (Retornos e Livre). Aparecem no mapa, na ficha do lugar, na chegada, no Atlas, no cabeçalho do mapa, nos Campos da Seleção e na Sala de guerra. Funcionam offline, sem imagens externas.
- **Paleta em tokens** (`:root`): noite, ardósia, véu, ouro régio, sangue do retorno, gelo, mais `--miasma`, `--mathers`, `--ok`, `--warn`, `--bad`, sombras `--sh1/--sh2` e `--goldgrad`.
- **Acabamento**: fundo com luz suave no topo, cartões com brilho fino e sombra curta, botão principal em ouro com relevo, avatares em medalhão com anel na cor da pessoa, gavetas abertas com título dourado, barras com brilho.
- Funções: `ico(id, classe)`, `plIco(lugar)`. Teste visual: `tests/v26_visual.js`.

## Atualização 27 — mapa em estilo atlas
- O terreno do mapa foi refeito por completo (`atlasArt()`, guardado em cache por arco):
  - litoral irregular com curvas de profundidade no mar e textura de ondas;
  - terras altas e baixadas com sombreamento;
  - serras com encosta clara e escura e neve: Serra do Norte com o Passo Nevado e Montes da Fronteira com a passagem para Guaral;
  - florestas, dunas e neve com textura (Mathers, Mata Densa, Augria, estepe de Kararagi, planalto de Gusteko);
  - Grande Lago com a ilha do Farol e outros lagos menores;
  - quatro rios que engrossam até a foz (Rio de Lugunica, Rio Gelado e outros);
  - fronteiras nacionais tracejadas com brilho.
- Nomes de nações em curva acompanhando o terreno, nomes de regiões, serras e águas (águas em itálico azul), grade de cartógrafo (A–H, 1–9), moldura dupla, rosa dos ventos e cartela com título e escala.
- O mapa abre com zoom 0,9 para mostrar mais da geografia.

## Atualização 28 — mapa colorido de cartografia e zoom consertado
- **Cores de mapa de verdade**:
  - mar azul com faixas claras perto da costa;
  - planícies verdes e terras altas castanhas;
  - florestas verde-escuras com copas desenhadas, mais 10 bosques espalhados;
  - desertos cor de areia com dunas e o planalto de Gusteko branco de neve;
  - montanhas marrons com picos nevados, rios e lagos azuis;
  - estradas em marrom tracejado, fronteiras em vinho;
  - nomes em tinta marrom, águas em itálico;
  - rosa dos ventos e cartela em tom de pergaminho.
- A névoa dos lugares futuros virou neblina clara. Os emblemas dos lugares continuam como medalhões escuros, para destacar.
- **Zoom**: a regra antiga `.wmap.wbig{width:640px}` travava o tamanho e os botões não faziam efeito. Agora os botões + e − funcionam (de "mapa inteiro na moldura" até 2,2×), há zoom com dois dedos no celular e Ctrl + roda no computador. O mapa abre em 0,6× para mostrar mais.
- Teste: `tests/v28_zoom.js`.

## Atualização 29 — identidade "Cristal e Miasma"
- **Paleta nova, tirada do universo do jogo** no lugar do azul-marinho com dourado:
  - base em roxo-sombra (miasma da Bruxa): `--ink #120e1d`, `--ink2 #1a1529`, `--ink3 #251e3a`, `--line #3a3157`;
  - texto em marfim-lavanda `#f1ecf7`;
  - **cristal** `#7fe3e0` (gelo de Emilia) como cor de ação, seleção e foco. O token `--gold` agora aponta para o cristal;
  - **carmim** `#e0475f` (Retorno pela Morte) para perigo e para o Modo Retornos;
  - **miasma** `#9a7cf0` para fragmentos e mente;
  - **ouro velho** `#d9b26f` só para moedas, raridade e conquistas.
- As 103 cores fixas antigas do CSS foram convertidas para os tons novos. O mapa de pergaminho e as cartas ficaram como estavam.
- **Títulos** em IM Fell English (estilo livro antigo), com Marcellus como reserva. Texto corrido continua em Karla.
- **Ícones**:
  - lugares viram **gemas octogonais** (no mapa, na ficha, na chegada e nos cartões de modo), enquanto pessoas continuam em medalhões redondos;
  - mortes, sanidade, fragmentos e moedas ganharam ícones em SVG (`iconizeStats`), que substituem ↺ ☾ ◆ ¤ automaticamente.
- **Modo Retornos** em cartão carmim e **Modo Livre** em cartão de cristal. `theme-color` e o manifesto atualizados para `#120e1d`.
- Correção: a classe `in` dos ícones colidia com `.in` das janelas; renomeada para `ii`.

## Atualização 30 — logo nova
- Ícone do app redesenhado na identidade "Cristal e Miasma": um cristal facetado ciano dentro de um anel carmim com seta girando para trás (o Retorno pela Morte), marcas de relógio em lilás e fundo roxo-sombra.
- Arquivos: `icons/icon-512.png`, `icon-192.png`, `apple-touch-icon.png` (180), `favicon-32.png` (versão simplificada), `icon-maskable-512.png` (desenho a 80%, para a máscara circular do Android) e a fonte vetorial `icons/logo.svg`. No manifesto, os ícones comuns ficaram com `purpose: any`.
- A mesma logo substitui o relógio no topo da tela inicial (`LOGO_SVG`), com o anel girando devagar (respeita "menos movimento").

## Atualização 31 — revertida
- O Retorno pela Morte no Modo Livre foi desfeito a pedido do dono; o jogo voltou ao estado da Atualização 30. Dados que sobraram em aparelhos (`rpm_loop`, `PF.lp`, `S.lid`) não são usados e não atrapalham.

## Atualização 32 — Histórias pessoais e Mundo vivo (Modo Livre)
- **Histórias pessoais** (`STORY`): 7 personagens (Emilia, Rem, Ram, Beatrice, Crusch, Priscilla, Anastasia), 4 capítulos cada, com texto próprio.
  - Cada capítulo aparece num **lugar e numa janela de horas** quando o vínculo chega ao estágio certo (Conhecidos → Próximos), no máximo um por dia por pessoa.
  - As escolhas somam traços: coragem, coração ou sinceridade. O traço mais forte define o tom do final.
  - O final dá um **bônus permanente** (`STORY[id].perk`, somado no `eq()`). Estado em `PF.story`.
  - O botão aparece em "Especial daqui".
- **Aba Histórias** no grupo Pessoas: progresso, próximo capítulo (lugar, horário e o que falta) e a **agenda de hoje** de cada personagem.
- **Rotina por hora** (`ROUT`, com variações por dia da semana em `RVAR`): a partir do Arco 2, cada personagem segue uma rotina e os pontinhos no mapa acompanham a hora. O cônjuge continua em casa à noite.
- **Convites** (`PF.inv`): de manhã, às vezes alguém próximo convida para treino, chá, feira, jantar, estrelas ou uma tarefa, num lugar e horário (também chega como carta). Comparecer dá relação +10 e sanidade +5; faltar custa −2. Um cartão no hub mostra convites e histórias prontas.
- **Mapa vivo**:
  - primavera com flores, verão verde, outono com florestas cor de ferrugem e inverno com neve e lagos congelados;
  - entardecer em tom rosado e noite azulada com luzes acesas nas cidades.
- Conquistas: "Uma história começa", "Até o fim", "Conhecer de verdade", "Encontro marcado". Teste: `tests/v32_historias.js`.

## Atualização 33 — calendário por estação
- As datas do Modo Livre agora são como no Stardew Valley: "2 de Verão, Ano 1" (4 estações de 21 dias = ano de 84 dias; festivais e aniversários continuam iguais).
- O cartão do dia mostra o dia da semana ("Terça"), a data e o ano. Na tela inicial, o Modo Livre mostra a data da estação.
- Todo texto "Dia N" do Modo Livre (cartas, diário, relatórios, quadro de pedidos, sala de guerra) é convertido automaticamente (`calText`, por `MutationObserver`). O jogo continua contando `S.day` por dentro, então nenhum save muda.
- Linha da estação no mapa: dias até a próxima estação e próximo festival.
- Aba Mundo › Calendário: grade da estação por semana (Seg–Dom), com hoje destacado, festival ✦ e aniversários ♥.
- Funções: `calLong(d)`, `calShort(d)`, `calWeek(d)`, `yearOf(d)`. Teste: `tests/v33_calendario.js`.

## Atualização 34 — Relacionamentos no estilo Stardew Valley
- No Modo Livre, as abas **Vínculos**, **Romance** e **Histórias** viraram uma só: **Relacionamentos** (grupo Pessoas: Relacionamentos e Família). No Modo Retornos, as abas próprias continuam como estavam.
- Cada pessoa aparece numa linha com:
  - retrato em medalhão, nome e estado da relação;
  - **10 corações** (meio coração incluído); para quem pode ser par, os corações 9 e 10 ficam trancados até começarem a namorar, como no Stardew;
  - 💬 conversou hoje, 🎁 presente hoje, 🎂 aniversário, ★ capítulos da história, 📍 onde a pessoa está agora.
- A lista é ordenada por relação, e quem ainda não apareceu na história fica como "???".
- No topo, "hoje": aniversários, convites e capítulos de história prontos.
- Tocar abre o **perfil**: corações, aniversário, onde está, progresso e próximo capítulo da história, rotina do dia, mais as ações de antes (conversar, presentear, declarar-se, vida a dois).
- Atalhos antigos (`openMenu("Vínculos")`, `openMenu("Histórias")` e o botão do cartão do hub) levam à página nova. Teste: `tests/v34_relacionamentos.js` (o `v32_historias.js` foi ajustado).

## Atualização 35 — níveis de namoro, noivado e casamento + amizades
- **14 corações para quem pode ser par**, em faixas que só se abrem no nível certo (`relLevel`, que lê `rsOf(id).s` do par):
  - amizade: corações 1–8, em rosa, abertos para todos;
  - namoro: corações 9–10, em magenta;
  - noivado: corações 11–12, em dourado;
  - casamento: corações 13–14, em cristal.
- Corações trancados aparecem tracejados. Pessoas sem romance (Beatrice e as amizades) vão até 10.
- No perfil de quem pode ser par, uma **escada de níveis** mostra o que cada um libera e quais ainda estão trancados.
- **Amizades** (`FRIENDS`): Velho Rom, Felt, Otto, Wilhelm, Julius, Garfiel e Frederica entram em Relacionamentos, cada uma liberada no seu arco.
  - Cada amizade tem gostos, aniversário, local, conversa, presentes e ações a dois de convivência.
  - Amizades não têm declaração, vida a dois nem propostas, e os botões românticos somem também do menu da pessoa no hub.
  - Por dentro, elas entram em `REL_C` com `fr:true`, e Rom ganhou agenda no Bairro Pobre.
- A lista se divide em "Coração" e "Amizades". As amizades contam no medidor de perfeição.
- Teste: `tests/v35_niveis_amizades.js`.

## Atualização 36 — pesca mais ágil
- Cada lançamento de pesca no Modo Livre agora gasta **10 minutos** (`FISHH`), e não mais 30.
- O cansaço da madrugada (depois das 22h e das 24h) passou a ser contado pelo tempo exato, guardando a sobra em `S.fq`. Antes, cada ação arredondava para cima, e ações curtas cansariam demais. Doze lançamentos entre 22h e 24h custam o mesmo que uma ação de 2h nesse horário.
- Teste: `tests/v36_pesca_tempo.js`.

## Atualização 37 — árvore de habilidades refeita
Decisão do dono: no Modo Retornos, os indicadores se equilibram **só pelas cartas**. Nenhuma habilidade da árvore mexe mais neles. Relíquias, preparos, equipamentos e Determinação ficaram como estavam.
- **Saíram** (`TREE_OUT`, 20 habilidades):
  - começar com indicador +X: a1, b1, c1, d1;
  - efeitos ruins menores: a2, b2;
  - ganhos extras: c2, d2, c6;
  - indicador subindo no fim do arco: a5, b5, c5, d5;
  - anular perdas: a6, b6;
  - evitar mortes por indicador: a4, c4, e5;
  - Determinação: e1, e7.
  Os pontos gastos nelas voltaram (`PF.treeV=37`), com um aviso no Perfil.
- **Mente → conhecimento**: Leitura do inimigo (vê os próximos 2–3 ataques), Faro de explorador (sorte +4%/nível), Atalhos conhecidos (viagens −10%/nível no Livre), Olhar atento (eventos mostram se a escolha tende a ser boa, ruim ou arriscada) e Nervos de aço (mantida).
- **Laços → relacionamentos**: Sorriso honesto (conversas +1/nível), Palavras certas (presentes de que a pessoa gosta +2/nível), Devoção mútua (mantida), Memória afetiva (aniversário ×4), Promessa eterna (faltar a convites não magoa, e cada convite dá +5).
- **Renome → economia**: Boa fama (+1 de reputação/nível), Rede de contatos (mantida), Lábia de mercador (vendas +5%/nível, inclusive no comércio entre cidades), Patrão respeitado (negócios produzem +8%/nível), Nome na capital e Butim (mantidas).
- **Corpo**: Guarda alta (+3 de escudo/nível no começo da luta) e Instinto de sobrevivência (uma vez por luta, o golpe fatal deixa você com 1 de vida). Golpe que dói e Vitalidade foram mantidas.
- **Retorno**: ficaram Aprender com a dor, Olhar da bruxa, Passe livre e Memória da morte.
- Teste: `tests/v37_arvore.js`.

## Atualização 38 — encerramentos originais e rádio
Pedido do dono: músicas no clima dos encerramentos do anime. As faixas oficiais têm direitos autorais, então foram compostas **músicas próprias**: acordes, melodias e arranjos originais, tocados pelo sintetizador do aparelho (funciona offline e não pesa no download).
- `ENDS`: 4 encerramentos, cada um com acordes por compasso, melodia em `Nota:batidas` e intensidade por seção (introdução, verso, refrão, final):
  - I "Tempo que volta" (Arcos 1–2), Lá menor, 74 bpm, piano;
  - II "Promessa de gelo" (Arcos 3–4), Ré maior, 84 bpm, caixinha de música;
  - III "Cidade de cristal" (Arcos 5–6), Mi menor, 92 bpm, arpejos;
  - IV "Além da neve" (Arcos 7–8), Fá# menor, 96 bpm, sinos, cordas e tambor.
- `endBuild` monta a lista de notas; `EP`, `epStart`/`epStop`/`epTick` tocam com antecedência (lookahead) num ganho próprio que some ao parar. Enquanto um encerramento toca, `musMood` devolve `null` e a trilha ambiente se cala.
- **Créditos** (`creditsShow`, camada `#credits`): no fim de cada arco do Retornos aparece "♪ Ver o encerramento", com arco, retornos, laços principais e a música. "Menos movimento" deixa os créditos parados, com rolagem manual.
- **Rádio do Modo Livre** (`RADIO`, `SET.radio`, ligado por padrão): toca os 4 encerramentos em ordem aleatória (sem repetir até passar por todos) enquanto você está no hub, com a trilha ambiente nos intervalos de 25 s. Para sozinho em batalhas e na pesca. Controle no cartão do dia (ligar, desligar, próxima).
- Ajustes: tocador dos 4 encerramentos, chave do rádio e botão para ver os créditos.
- Testes: `tests/v38_encerramentos.js` (partituras somam 4 batidas por compasso, créditos, tocador) e `tests/v38_radio.js`.

## Correção 38.1 — comprar e revender na mesma cidade dava lucro
O dono notou (em vídeo) que dava para comprar e vender a mesma mercadoria no mesmo mercado e lucrar sem viajar.
- Causa: a Lábia de mercador (Atualização 37, +5% por nível nas vendas) deixava a venda acima da compra. Com o nível 3, "venda" ficava maior que "compra" na mesma tela, e como comprar sobe o preço do dia, revender logo em seguida também dava lucro.
- Correção: `PF.trd.src` guarda onde cada mercadoria foi comprada. O bônus da Lábia não vale na cidade de compra, e a venda nunca passa do preço de compra do mesmo lugar (`sellP` ≤ `buyP` − 1). A tela de Comércio mostra um aviso quando a habilidade está ativa.
- O bônus continua valendo nas outras cidades, que é o comércio de verdade.
- Teste: `tests/v38_comercio.js` (1.170 combinações de compra e revenda em todas as cidades, nenhuma com lucro).

## Atualização 39 — correções da revisão
- Menu: a barra de abas fica sempre no topo (classe `.menuin`); antes, abas curtas (Família, Diário, Galeria, Pedidos) centralizavam e a barra pulava de altura.
- Perfeição: "Amizades" conta corações (0/70), não pontos internos (0/735).
- Estalagem (Quarto simples e Suíte) não aparece mais dentro de masmorras (`here.far&&!here.dg`).
- `openMenu` com aba que não existe no Modo Livre abre o Perfil, e não a antiga página de Vínculos.
- `tests/trip.js` reescrito para as viagens em horas (curta, longa com noite na estrada, montaria).
- Teste: `tests/v39_correcoes.js`.

## Atualização 40 — hub em abas, guia da primeira vez e alto contraste
- **Barra fixa no rodapé** do Modo Livre (`#hubnav`, `HZ`): Aqui (dia, pessoas, ações do lugar), Mapa (mapa, ficha do lugar, como viajar), Atividades (as gavetas grandes) e Menu. A aba fica em `PF.ui.hz`. O hub caiu de ~2.770 px para ~1.570 (Aqui), ~850 (Mapa) e ~840 (Atividades).
  - `hzMark` marca cada bloco do hub com `data-hz` depois do `renderHub`; o CSS esconde o que não é da aba. Blocos novos sem marca caem em "Aqui".
  - Ao chegar num lugar, a barra volta para "Aqui". Ao abrir "Mapa", o mapa centraliza em você (`centerMap`).
  - Toast e dicas sobem para não ficar atrás da barra (`body.hasnav`).
- **Guia da primeira vez** (`TUT`, `tutShow`, camada `#tut`): 2 ou 3 telas curtas por sistema (Modo Livre, barra, Retornos, batalha, pesca, negócios, comércio, masmorra, grupo, relacionamentos, correio, guerra). Usa o mesmo registro das dicas antigas (`META.tips`): quem já viu a dica de um sistema não vê o guia de novo. Ajustes ganhou a seção "Guia" para rever qualquer um e a chave dos guias.
- **Alto contraste** (`SET.hc`, `html.hc`): textos mais claros, fundos mais escuros, bordas mais fortes, botões desativados tracejados e foco branco bem visível.
- Testes: `tests/v40_hub_guia.js`; `tests/v28_zoom.js` abre a aba Mapa antes de dar zoom.

## Atualização 41 — apoio à Seleção Real: missões e doações
Ideia do dono: usar o apoio à Seleção Real para criar uma lista de missões e doações de itens, porque a história é sobre isso também.
- **Quartel do campo** (`campHQ`, ação `camphq` na sede do campo e no Salão da Capital), com três abas: Missões, Doações e Tarefa do dia (a tarefa antiga, que continua só na sede).
- **Missões** (`MKIND`, `mBoard`, `PF.camp.mb`): três por vez, com título próprio de cada campo. Tipos: vencer lutas, explorar, pescar, lucrar no comércio e visitar um lugar. Contadores em `PF.camp.cnt` (`endBattle`, `fResult`, `explore`). Recompensa: influência, moedas e XP. Receber no quartel ou em Mundo › Seleção. A vaga volta no dia seguinte. Conquista "Voz da campanha" (10 missões).
- **Doações** (`DON`, `donGive`, `PF.camp.don`): 4 pacotes por campo (20 no total), em ordem, como os pacotes do Stardew. Cada espaço pede um tipo: item exato, um entre vários, espólios de uma raridade, peixes, mercadorias da carroça ou moedas. Doar só na sede ou no Salão. Recompensas crescentes (`DRW`). Conquistas: primeiro pacote, os quatro de um campo, os vinte.
- Perfeição ganhou a categoria "Pacotes da Seleção" (20).
- Guia novo: "Seleção Real".
- Teste: `tests/v41_selecao.js`.

## Atualização 42 — falas dos chefes e Modo Desafio
- **Falas dos chefes** (`BOSSL`, `bossL`, `bSay`): texto próprio (não são falas da obra) para Elsa, a matilha, a Baleia Branca, Petelgeuse, Garfiel, Regulus, Reid, os soldados do Império, Sphinx, Roswaal e Sirius. Momentos: início, metade da vida, fase 2, vida baixa de Subaru, vitória e derrota. A fala aparece num balão abaixo do emblema do inimigo (`.say42`) por até uma rodada; feras e a Baleia têm narração em vez de fala. Vale nos dois modos (Ecos lendários do Livre incluídos).
- **Modo Desafio** (`desMenu`, `desNew`, save separado `rpm_slot_rgd`, `RG.ch`): liberado depois de ver um final do Retornos. A Determinação não cresce ao morrer e os chefes não enfraquecem com as derrotas (`bossMemo` devolve vazio); as memórias da história continuam valendo. Fragmentos em dobro no fim de cada arco, recorde em `META.des.best`, conquistas "Sem rede de proteção" (Arco 4) e "Retorno puro" (Arco 8). O botão fica na tela inicial e o topo do Retornos mostra "Desafio".
- `tests/v22_refino.js` atualizado para o guia da Atualização 40.
- Teste: `tests/v42_chefes_desafio.js`.

## Atualização 43 — encontros na estrada e notícias do mercado
- **Notícias do mercado** (`PF.mev`, `MEVT`, `mevRoll`, `mevF`): a cada dia, chance de uma notícia nova (no máximo 2 ativas). Tipos: escassez (×1,45 numa cidade, 3 dias), safra farta (×0,7 na cidade de origem, 2 dias), feira (×0,88 em tudo numa cidade, só hoje) e caravana roubada (×1,25 em todo lugar, 2 dias). Mudam `priceOf`, então compra e venda sobem e descem juntas no mesmo lugar (a revenda na mesma cidade continua sem lucro). Aparecem no Comércio, no botão de Comércio do lugar e em Mundo › Mercado. Só usam mercadorias de cidades já alcançadas (`tgReach`).
- **Encontros na estrada** (`ROAD`, `roadEvent`): 25% de chance ao viajar uma ou mais horas de dia, no máximo 2 por dia (`L().road`), e só se nenhuma outra janela abriu na chegada. Oito encontros: carroça atolada, viajante ferido, pedágio de mentira (pagar ou lutar), bardo, atalho pela mata, caravana saqueada (avisar a guarda cria a notícia "caravana roubada"), mercador ambulante (lote com desconto) e apoiadores do seu campo da Seleção (influência). Conquista "Gente da estrada" (10 encontros).
- Teste: `tests/v43_estrada_mercado.js`.

## Atualização 44 — Corrida ao trono e hub em cinco abas
Pedido do dono: a guerra do fim estava confusa porque ninguém estava no trono. Agora levar a candidata ao trono é a missão principal do Modo Livre.
- **Regiões** (`REG`, `PF.thr.sup`): as 5 regiões de Lugunica (Centro, Planícies, Terras de Mathers, Oeste, Dunas de Augria) dividem 100% de apoio entre as 5 candidatas (`REG0` dá a largada). `supAdd` tira dos outros na proporção. Região fechada até algum lugar dela ser alcançado (`regOpen`).
- **Rivais** (`thrDay`, roda uma vez por dia): cada rival tem 60% de chance de ganhar 1–3% numa região; 30% de chance de uma ação grande (+4–6%) que vira notícia (`RIVT`) e deixa a resposta na mesma região 50% mais forte por um dia.
- **Fazer campanha** (ação `campanha` em cada cidade de Lugunica, uma por dia por cidade): discursar (precisa de sanidade 30, rende mais com reputação), ouvir os moradores ou patrocinar uma festa. O posto no campo aumenta o efeito. Missões, pacotes de doação e encontros também dão apoio.
- **Provas** (na Capital, liberadas pelo posto): Debate na Capital (responder como a candidata responderia; 2 de 3), Duelo de cavaleiros (contra o cavaleiro da rival mais forte) e Audiência com o Conselho (exige 2 pacotes e 5 missões).
- **Votação do Conselho** (`coronation`): com as 3 provas, liderando 3 das 5 regiões e depois de ver um final do Retornos (`desOk`). Mostra o resultado região por região e coroa a candidata (`PF.thr.crowned`). Depois disso ninguém troca de campo.
- **Guerra**: `warStart` e `warTick` esperam a coroação. Saves que já estavam em guerra ficam com os ataques pausados até ter uma rainha.
- **Missão principal** (`thrStep`): o próximo passo aparece no topo de Aqui › Lugar e na aba Reino, com botão "Ir para" que abre o lugar no mapa.
- **Hub em cinco abas**: Aqui (com sub-abas Lugar e Atividades), Mapa, Reino (missão principal; sub-abas Trono, Regiões, Campo e Guerra), Pessoas (histórias e quem está no lugar, com atalho para Relacionamentos) e Menu. A Sala de guerra abre de qualquer lugar pela aba Reino.
- Conquistas: Voz da praça, Campeão do campo, Diante dos Sábios, Longa vida à rainha. Guia novo: "Corrida ao trono".
- Testes: `tests/v44_trono.js`; `tests/v25_guerra.js` coroa antes de abrir a guerra.

## Atualização 45 — Guerra 2.0 (depois da coroação)
- **Cidades e postos** (`PTS`, `PTBY`, `PTL`, `PF.w2.pt`): 43 pontos com dono e guarnição. 16 cidades e 3 postos de Lugunica, mais os pontos de cada povo. As ligações saem da distância no mapa e das estradas. Só dá para atacar o que está ao lado de um ponto seu ou de um aliado.
- **Povos** (`NAT2`): Vollachia (em guerra), Gusteko (desconfiado; declara guerra se a opinião cair ou na etapa 3), Kararagi (neutro), e três novos: **Culto da Bruxa** (esconderijos dentro do reino, não negocia), **Corsários das Velas** (costa oeste, aceitam pagamento por proteção) e **Nômades de Augria** (deserto do leste, neutros).
- **Batalhas** (`w2Battle`, `w2Result`): posto em 1 batalha (⚑2), cidade em 2 (⚑3), capital em várias vitórias (⚑4). Tomar a capital de um povo faz ele se render (tributo). Defesas e missões de front rendem Estandartes ⚑. Milícias retomam cidades do reino mal guardadas.
- **Diplomacia** (`dipDo`): opinião de −100 a 100. Presentes (uma vez por dia), trégua (10 dias), paz (opinião 25), aliança (opinião 60; aliados ajudam a defender e atacam inimigos em comum), proteção paga aos corsários (14 dias) e declarar guerra.
- **Etapas** (`W2CH`): Defender a coroa (repelir 2 ataques), Limpar o reino (tirar tudo do Culto), Contra-ataque (conquistar 3 pontos de outros povos) e Paz para Lugunica (nenhum povo em guerra nem só em trégua). Cada etapa dá moedas e conquista, e vira a missão principal depois da coroação.
- **Mapa de domínio**: aba Mapa › Domínio pinta a área de cada povo, mostra frentes de guerra em vermelho, bandeiras nas cidades, escudos nos postos e ⚔ nos ataques a caminho. Tocar numa bandeira abre a ficha do ponto (atacar, reforçar, diplomacia).
- **Sala de guerra nova**: Agora (etapa, ataques a caminho, missão de front), Frentes (o que dá para atacar e reforçar), Diplomacia e Crônica. Abre pela aba Reino de qualquer lugar.
- Saves que já estavam em guerra levam o dono de cada território para as cidades.
- **Correção da 44**: as abas Mapa e Atividades mostravam tudo, porque a classe da aba era apagada logo depois de aplicada.
- Testes: `tests/v45_guerra2.js`; `tests/v25_guerra.js` ficou só com os campos da Seleção.

## Atualização 46 — relacionamentos de volta à mão
O dono notou que, depois da 44, as ações de relacionamento tinham sumido do hub.
- A gaveta "Pessoas aqui agora" voltou para Aqui › Lugar, como antes (a 44 tinha mudado ela para a aba Pessoas).
- A aba **Pessoas** virou uma página própria (`pessRender`): quem está aqui com você (toque para conversar e fazer as ações), e a lista de todo mundo já conhecido com corações, onde a pessoa está agora, botão "Conversar" quando ela está no mesmo lugar e "Ir" para viajar até ela. Tocar no nome abre o perfil em Relacionamentos.
- Teste: `tests/v46_pessoas.js`.

## Atualização 47 — Corrida ao trono melhorada
O dono escolheu as quatro melhorias propostas.
- **Mapa de apoio**: aba Mapa › Apoio pinta cada região com a cor da candidata que lidera (mais forte quando a vantagem é grande) e mostra uma etiqueta por região com a líder e o seu apoio. Tocar na etiqueta abre a ficha da região (`regionCard`): apoio das cinco, bônus de liderança e cidades com "Ir" ou "Campanha". As sub-abas do Mapa agora são Mapa, Apoio e Domínio (este só na guerra).
- **Pedidos do povo** (`PEDS`, `pedDo`): cada cidade tem um pedido por dia (ponte caída, feira, bandidos, crianças sem abrigo, febre, briga por terra, muro rachado, festa do padroeiro), com duas formas de resolver (tempo, moedas, itens, peixes, mercadorias ou luta). Aparece no topo da campanha, à parte das três abordagens.
- **Rivais de verdade** (`rivEvent`, 40% de chance por dia, ao entrar numa cidade do reino): barraca da rival (debate rápido ou conversar com ela), sabotagem (investigar com luta, desmentir ou ignorar), desafio de cavaleiro, presentes da rival (responder com festa) e **aliança entre campos**: a rival mais fraca pode sair da disputa e passar 60% do apoio dela para você (`PF.thr.out`). Rivais que saíram não fazem mais campanha.
- **Debate** com 10 perguntas (eram 4).
- **Torneio dos Cavaleiros** (Capital, posto Membro, uma vez por semana): até 3 lutas seguidas contra os cavaleiros das rivais mais fortes. Campeão: apoio +3% em todas as regiões, moedas e influência.
- **Bônus de liderança**: cada região liderada rende ¤ 20 × fase da história por dia. A aba Reino › Regiões mostra quantas você lidera e quem saiu da disputa.
- Conquistas: "Juntos pelo trono" e "Campeão da Seleção".
- Teste: `tests/v47_trono2.js`.

## Atualização 48 — salto de qualidade, rodada 1 da nova equipe
Direção (`docs/DIRECAO.md`): "Cada volta pesa, cada laço segura". Rodada focada no ciclo principal do Modo Retornos.
- **Design**: depois de cada escolha, os números da mudança sobem de cada medidor (+5 verde, −8 vermelho) e o medidor pulsa (`deltaFx`). Cartas de narração com as duas opções iguais mostram um botão só. Medidor perto do limite ganha um "!".
- **Arte**: o nome de quem fala virou uma plaquinha legível com a cor do personagem; a carta entra como se fosse dada da mesa; a tela de morte entra com desfoque; o **Retorno** tem um ritual próprio (tela dessatura, um relógio gira para trás, "Retorno N"). Respeita "menos movimento".
- **Som**: motivo original de 4 notas do Retorno (Lá, Mi, Ré, Dó): claro e com um sopro ao contrário no retorno, grave e incompleto na morte, com o coração parando. Batimento quando um medidor está perto do limite (aviso antes da morte). Som de carta sendo dada e de escolha confirmada. A música abaixa nesses momentos.
- **Narrativa**: o texto do Retorno passa a lembrar o que aconteceu (`RL48`, estilo storylet): primeira volta, marcos de 5/10/25/50 retornos, morte repetida, causa da morte (cada medidor, excesso, batalha) e o arco atual. Falas inéditas têm prioridade.
- **Economia**: simulação mostrou ◆ 135 acumulados no Arco 5 sem nenhuma relíquia comprada. A tela de morte agora diz quanto falta para a próxima relíquia ou que já dá para comprar.
- **Engenharia**: medição do hub (30 renderizações) apontou o SVG do mapa e as medidas de layout como o maior custo. O mapa só é desenhado na aba Mapa e os cartões Reino/Pessoas só nas suas abas: 29 ms → 15 ms por renderização, 3.005 → 351 elementos no hub.
- Testes: `tests/v48_qualidade.js`; `tests/v24_mapa.js`, `v26_visual.js` e `v27_atlas.js` abrem a aba Mapa antes.

## Atualização 49 — Modo Livre, rodada 2 da equipe: "um dia que vale a pena contar"
- **Design (o ciclo do dia)**: ao dormir, a tela da manhã ganha dois quadros. **Fim do dia**: moedas, experiência ou nível, corações ganhos com cada pessoa, itens, peixes, influência e apoio somado nas regiões (só com o mesmo campo). **Bom dia**: dia da semana e data, o pensamento do dia, clima com efeito, festival, aniversários, cartas não lidas e a missão principal.
- **Engenharia**: retrato do dia (`PF.d49`, `snap49`) tirado ao começar cada dia e comparado ao dormir.
- **Narrativa**: pensamento do dia em estilo storylet (`THO49`), com prioridade: aniversário do Subaru, aniversários, festival, primeiro e último dia da estação, sanidade baixa, casamento ou par, ataques na guerra, campanha atrás, clima e estação.
- **Arte**: cabeçalho do lugar (`hero49`) no topo de Aqui › Lugar: céu que muda com a hora (madrugada, amanhecer, dia, entardecer, noite), morros na cor da estação, emblema do lugar, hora, estação e clima. Os quadros da manhã viraram um "livro-caixa" com números alinhados e cores de ganho e perda.
- **Som**: motivo do amanhecer (5 notas, caixinha de música) ao acordar, e uma contagem curta para cada ganho do dia.
- **Economia**: 49 dias simulados: mediana de ¤ +55 por dia, gastos grandes isolados. Sem ajuste; o saldo agora aparece todo dia.
- Teste: `tests/v49_dia.js`.

## Atualização 50 — identidade "Livro de Horas", trilha composta e hub do Modo Livre
- **Direção** (`docs/IDENTIDADE.md`): "um livro de horas iluminado, aberto à noite". O Modo Livre é o mesmo livro de dia (a hora pinta a página); o Retornos, o mesmo livro em tinta de sangue. Substitui "Cristal e Miasma".
- **Paleta**: tinta `#100e16`, marfim `#f3ead8`, ouro `#e2b867` só no que é tocável e na moeda; joias com função fixa: rubi (morte, perigo), lápis-lazúli (sanidade), esmeralda (laços), ametista (fragmentos), cristal (memória). O roxo e o verde-água antigos foram convertidos em toda a folha de estilo.
- **Tipografia**: Cardo (títulos) e Fira Sans (texto, números tabulares), embutidas no arquivo (licença OFL). Sai o link do Google Fonts: a fonte certa aparece até no primeiro uso sem internet.
- **Ícones**: conjunto novo da casa (grade 24, traço 1,6, preenchimento leve): lanterna, mapa, coroa, pessoas, livro na barra de baixo; ampulheta, casa, loja, pena, coração, espada, lua, folha, estrela, bolsa, pergaminho e peixe nas gavetas; lua e carta nas ações rápidas.
- **Tela inicial**: brasão novo (mostrador de horas que gira, livro aberto, cristal e o fio vermelho do retorno), título com filete e losango de ouro, subtítulo em itálico, botões de modo com moldura.
- **Hub do Modo Livre**: o céu do lugar e o cartão do dia viraram um só "fólio" no topo (lugar, estação, clima, data, hora grande, barra do dia, sanidade, Dormir, Correio e Rádio), acima da missão principal. A hora não aparece mais duas vezes. Céu com estrelas à noite e moldura de ouro.
- **Cor da hora**: aurora (rosa-pêssego), dia (ouro), ocaso (brasa), noite (lápis) tingem o brilho do fundo, o dia da semana, o filete e o marcador de joia da barra de baixo.
- **Trilha "Horas"** (`MUS50`): no lugar da melodia sorteada, temas compostos de 8 compassos para título, aurora, dia na cidade, dia na natureza, ocaso, noite, Retornos, luta e pesca, com acorde, baixo, melodia escrita, arpejo, sinos e percussão leve. O motivo do Retorno (Lá, Mi, Ré, Dó) é o leitmotiv. Variação em 3 voltas (melodia, melodia com arpejo, respiro com eco do motivo). Rádio e canções de encerramento continuam com prioridade.
- Teste: `tests/v50_identidade.js`.

## Atualização 51 — rodada de testes (QA) da equipe
Pergunta da rodada: "O Modo Livre funciona e se mantém legível para quem joga no celular, inclusive com saves antigos?"
- **Matriz de interface em 390 px** (`tests/v51_matriz_ui.js`): as 5 abas do hub, as 18 abas do menu e a tela inicial, conferindo rolagem lateral, cartões com altura zero, alvos de toque pequenos e texto abaixo de 11 px. Resultado: nada a corrigir fora do mapa (rótulos pequenos de propósito no zoom afastado).
- **Saves fósseis** (`tests/v51_fosseis.js`): um save sem os campos das Atualizações 40–49 abre, troca de aba, usa o quartel, a campanha, o comércio e dorme sem nenhum erro; uma guerra antiga sem rainha fica em pausa.
- **Bug achado no teste de primeira vez**: o hub abria rolado até o fim, e às vezes pulava sozinho. Causa 1: gavetas que já nascem abertas disparam "toggle", e o código trazia cada uma para a vista. Causa 2: ao redesenhar o hub, o navegador "ancorava" a rolagem e ela mudava de lugar. Correção: só a gaveta que o jogador toca é rolada até a vista; o hub abre no topo, volta ao topo ao trocar de aba e mantém a posição quando se redesenha (`overflow-anchor:none`). Teste: `tests/v51_hub_rolagem.js`.
- Monkey nos dois modos (2.500 e 1.500 ações) sem erro, sem NaN e sem valores negativos.

## Atualização 52 — cenas de coração dos amigos (Modo Livre)
- 21 cenas curtas (`HSC`) para os 7 amigos que ainda não tinham história própria: Velho Rom, Felt, Otto, Wilhelm, Julius, Garfiel e Frederica. Três por pessoa, com 2, 5 e 8 corações.
- A cena abre sozinha quando você está no mesmo lugar que a pessoa e tem corações suficientes: no máximo uma por dia, sempre em ordem, e nunca por cima de outra janela, guia ou batalha.
- Cada cena tem 2 ou 3 momentos e termina numa escolha com efeito na amizade (+4 a +8), XP e registro no diário.
- A aba Pessoas mostra "cenas X/3 (próxima com N ♥)" para cada amigo. Conquistas "Um momento só nosso" e "Colecionador de momentos".
- Não repete o que já existe: as candidatas e o pessoal da mansão continuam com as cenas marco (`REL_SC`) e as histórias pessoais (`STORY`).
- Estado em `PF.hsc` (`seen`, `day`) com valor padrão; saves antigos não mudam.
- Teste novo: `tests/v52_cenas.js`. `tests/v32_historias.js` ajustado ao mapa preguiçoso da Atualização 48.

## Atualização 53 — a fazenda (Modo Livre)
- Cadeia completa: **comprar o terreno → construir a casa → contratar a equipe → plantar, criar, transformar e vender**.
- **Compra com personalização** (`farmBuyUI`): 3 terrenos (`FLAND`: Campo de Irlam, Clareira do lago com solo fértil, Várzea Real perto do mercado da capital), 3 tamanhos (6, 9 ou 12 canteiros), 3 cercas com efeito (madeira, pedra sem bichos, sebe florida que anima a equipe), 4 cores de telhado, 6 símbolos de placa e nome livre. Prévia ilustrada que muda a cada escolha.
- **Obras** (`FBLD`, uma por vez, prontas em 2–3 noites): casa, galinheiro, estábulo, estufa (4 canteiros de qualquer estação), moinho (trigo → farinha), queijaria (leite → queijo) e alojamento (+2 vagas). Dá para ampliar o campo depois.
- **Lavoura**: 9 culturas por estação (`FCROP`), algumas rebrotam. Só cresce o que foi regado (a chuva rega). Na troca de estação, o que é de fora murcha, menos na estufa. Se o plano não dá tempo, a fazenda planta sozinha a melhor cultura que ainda cabe na estação.
- **Lida do dia** (2 horas, uma por dia): colhe, planta, rega e alimenta os animais.
- **Animais** (`FAN`): galinhas, vacas e ovelhas, com ração diária.
- **Equipe** (`FROLE`): Lavoura (8 canteiros por pessoa), Criação e Vendas. Três níveis com salário e bônus, candidatos novos a cada semana, ânimo que cai sem pagamento (a pessoa vai embora em 0), agrado de ¤ 20.
- **Relatório da noite** na aba Noite e uma linha no "Bom dia". Produtos viram mercadorias comuns (`fz_*`): vendem no Mercado e morangos e uvas servem nas doações que pedem frutas.
- Ilustração em SVG no estilo "Livro de Horas": telhado e cerca escolhidos, canteiros que mostram rega, broto e fruto, animais, moinho que gira (parado no modo calmo), chuva e noite.
- Mundo ganhou a seção "Fazenda"; ação nova no mapa na categoria "Fazenda" (`ACAT`). Guia de primeira vez e 4 conquistas.
- Estado em `PF.farm` (nulo até a compra); saves antigos não mudam.
- Testes: `tests/v53_fazenda.js` (fluxo inteiro pela interface), `tests/v53_sim.js` (economia por 84 dias, 4 perfis), `tests/v53_monkey_fazenda.js` (900 cliques aleatórios com invariantes).

## Versão 2.0 — "O livro ganha rosto"
- **Iluminuras**: brasões originais em SVG para 34 personagens (`EMB`, símbolos como cristal de gelo, livro com chave, roda de carroça, espada com flor; nunca retratos) e 11 figuras próprias de inimigos (`FIG`: lobo, golem, sombra, ladrão encapuzado, soldado, culto, baleia, serpente, coelho, ave, escorpião), escolhidas pelo nome (`FIGRX`).
  - Carta do Retornos: medalhão iluminado (`embBig`) no lugar da letra (a imagem própria do jogador continua com prioridade).
  - Batalha: o centro do emblema (`sigil`) mostra o brasão ou a figura.
  - Listas de pessoas: toda `.rpic` com inicial vira brasão (`illum`, via `MutationObserver`), sem mexer nas telas antigas.
- **Prólogo jogável** (`PRO`, `proPlay`): loja de conveniência → mundo novo → praça → beco → primeira morte → primeiro retorno → a escolha que matou aparece com ⚠ → começa o Arco 1. Cenas com silhuetas desenhadas, som da morte e do retorno, "Pular prólogo". Só para quem nunca jogou (`META.pro2`); dá para rever pelas Novidades. Conquista "O primeiro passo".
- **Selo 2.0** no título e tela **Novidades da 2.0** (uma vez, para quem já jogava; `META.v20`).
- **Testes automáticos no GitHub** (`.github/workflows/testes.yml` + `tests/ci.sh`): sintaxe, 9 testes e monkey nos dois modos a cada envio na `main`.
- O harness marca o prólogo e as novidades como vistos (testes antigos começam direto); `tests/v20_versao.js` testa o jogador novo.

## Versão 2.1 — som ambiente e o lugar vivo
- **Ambiência sintetizada** (sem arquivos, offline): camadas contínuas de ruído filtrado que respiram (vento, chuva, murmúrio de gente, água, ar de dentro de casa) + eventos soltos com posição no estéreo (`AEV`: pássaros, grilos, coruja, tilintar, carroça, sino, relógio, lareira, gotas, água, uivo do vento).
  - Cenas por tipo de lugar (`AMBP`): cidade (Irlam, Capital), mansão, floresta (lago, Santuário), água (Pristella), deserto (Torre), frio (Vollachia). Muda de dia para a noite (pássaros → grilos e coruja; a rua esvazia; a lareira acende), com o clima (chuva por cima de tudo, vento frio, neblina abafa) e no inverno (assobio de vento).
  - Barramento próprio (`AUD.amb`) direto no compressor, fora do filtro da música; troca de cena com fade de 2 s; só toca no hub do Modo Livre (para na batalha, no Retornos, nas canções de encerramento e com a aba escondida).
  - Ajustes: "Som ambiente" com liga/desliga e volume (`SET.amb`, `SET.ambv`).
  - Render offline das 8 cenas: RMS entre −34 e −40 dBFS, picos abaixo de −18 dBFS (por baixo da música).
- **Céu vivo** no cabeçalho do lugar (`sky21`): chuva, neve no inverno, vaga-lumes nas noites de natureza e de verão, poeira de luz de dia, névoa. Desliga no modo calmo e com "reduzir movimento".
- **Transição de tela**: cada tela entra com um fade curto (desliga no modo calmo).
- Correção: `ambStop` sem contexto de áudio (trocar de aba antes do primeiro som).
- Teste novo: `tests/v21_ambiente.js` (cenas, render com pico e RMS, Ajustes, céu); entrou no `tests/ci.sh`.

## Versão 2.2 — trilha "Horas II" e ambiência refeita
- **Trilha nova** (`H2`): 8 temas compostos de 16 compassos (parte A e parte B), escritos à mão em notação compacta (`"semitom/duração"` por compasso, acordes por grau):
  Livro aberto (título, Lá menor), Aurora (Ré maior), Feira de Irlam (dia na cidade, Sol maior), Trilha do lago (dia na natureza, Fá com toque lídio), Ocaso (Mi bemol com sétimas), Noturno (Mi menor), Volta (Retornos, Si menor com segunda frígia) e Luta (Ré menor, em marcha).
  - O **motivo do Retorno** (Lá, Mi, Ré, Dó) está em todos: inteiro no título, pela metade no Noturno, partido na Volta, em marcha na Luta, e como eco de sinos na volta de respiro.
  - **Instrumentos sintetizados por função** (`INS`): harpa e alaúde dedilhados (filtro que fecha), piano elétrico e caixinha de música por FM, sinos com parciais inarmônicas, flauta com vibrato atrasado e sopro, violoncelo e naipe de cordas desafinados com vibrato, coral com três formantes, staccato e metais na luta, baixo, bumbo, taiko, chocalho, aro e relógio.
  - **Arranjo contra cansaço**: 1ª volta com o instrumento principal, 2ª com o segundo instrumento + arpejo + contracanto, 3ª respira (só harmonia e o motivo nos sinos). Nos chefes, a luta ganha coral, metais dobrados e taiko em dobro. Com a mente baixa no Retornos, a melodia desafina de leve.
  - **Mixagem**: a música não passa mais pelo filtro de 2,4 kHz (cadeia própria com corte de grave abaixo de 38 Hz, prateleira suave nos agudos e sala de concerto com pré-atraso). Baixo uma oitava acima para soar no alto-falante do celular (grave de 8–22% da energia; 37% na luta, de propósito).
  - Renders: RMS entre −30 e −36 dBFS, sem silêncios nem clipping; custo de 0,1–0,5 ms por passo.
- **Ambiência refeita** (`ambLayer2`, `AEV2`): murmúrio de gente com "sílabas" (formantes que andam), vento em duas faixas com rajadas, chuva com chiado, ronco e pingos espalhados, água batendo, lareira com grave e estalos, ar de dentro de casa; pássaros de três espécies (pios, trinado, chamado de duas notas), grilos com pulsos, coruja com sopro, tilintar com parcial metálica, carroça que passa de um lado ao outro, relógio tique-taque com caixa, sino de igreja longo. Volume ~5–8 dB abaixo da música.
- Teste novo: `tests/v22_trilha.js` (render de cada tema e cena com pico, RMS e porcentagem de grave; `SEC=28` gera a audição completa); entrou no `tests/ci.sh`.

## Versão 2.3 — correções do vídeo do dono (carta e cortes de som)
- **Bolinha que se soltava da carta**: o brasão da carta usava `filter: drop-shadow(... color-mix(...))`. No Chrome do Android, o filtro vira uma camada própria que não é recortada pela borda da carta nem acompanha a rotação no mesmo quadro: o brasão sumia e sobrava o brilho, que escorregava ao arrastar. Agora o brilho é um degradê dentro do próprio SVG (sem filtro CSS), o desenho tem tamanho explícito (`width:78%; aspect-ratio:1`) e ocupa a carta inteira. O mesmo filtro saiu do emblema da batalha.
- **Cortes de áudio** (buracos de 50–400 ms vistos no espectrograma do vídeo): processamento pesado demais para o celular.
  - A sala de concerto da música deixou de ser convolução de 3,6 s em estéreo e virou uma rede de 4 atrasos com realimentação filtrada.
  - Vibrato compartilhado (um oscilador para todas as notas).
  - Coral com uma serra e dois formantes; cordas com duas serras e cauda mais curta; staccato com uma serra.
  - Reverb dos efeitos encurtado de 2,6 s para 1,4 s.
  - Render offline do tema do Retornos: de 158 para 81 ms de processamento por segundo de áudio (−49%).
- **Grave pesado no Retornos**: o ostinato subiu uma oitava e ficou mais baixo, com acento nos tempos (grave de 17% para 3–4% da energia).

## Atualização 54 — festivais imersivos (nome público continua "Versão 2.0")
- **Decisão do dono**: o nome que o jogador vê fica **Versão 2.0**. As mudanças seguem numeradas por dentro como atualizações (esta é a 54); o rodapé não muda mais a cada pacote.
- **O jogador entra na festa**: no dia 10 de cada estação, a vila mostra um portão ("Entrar na festa") no lugar dos quatro botões antigos. A praça vira uma tela própria (`#f2`), das 16h à meia-noite, e cada atividade gasta tempo.
  - **Praça desenhada** por festival (`f2SVG`): céu, bandeirinhas ou luzes, barracas com toldo, multidão que balança e o marco do centro (mastro florido, plataforma das lanternas, mesas compridas, fogueira). Os pontos tocáveis abrem cada barraca.
  - **Barracas**: comida típica (3 pratos por festival), o jogo da festa (Trançar a coroa = memória com flores; Soltar a lanterna = equilíbrio contra o vento; Corrida do saco e Guerra de bolas de neve = ritmo) que dá fichas, gente da história presente na festa (com uma fala do festival; passear com alguém faz dessa pessoa a companhia da noite), concurso (o melhor produto da fazenda aumenta a chance), prêmios com fichas e a sua banca (+50% no Mercado).
  - **O grande momento às 20h**: chuva de pétalas, lanternas subindo, o brinde das mesas ou a fogueira acesa. Animação na praça, sinos, coral e cordas, e um texto próprio. Se alguém te acompanha, a cena é com essa pessoa (amizade +10).
  - **Lembranças**: uma por festival a cada ano (`PF.fsv`), trocada por fichas. Conquistas "Dentro da festa", "Campeão da praça" e "As quatro estações".
  - **Som**: tema novo "Praça em festa" (Ré maior, 112 bpm; a flauta vira caixinha na neve e harpa nas lanternas) e multidão mais cheia enquanto a praça está aberta.
- Correção de português: "Hoje é o Noite das Lanternas" virou "Hoje é dia de Noite das Lanternas".
- `MG.memory` aceita símbolos e cores próprios (`o.runes`, `o.cols`).
- Estado do dia em `PF.fe2` (zera sozinho no dia seguinte); saves antigos não mudam.
- Teste novo: `tests/v54_festivais.js` (entrou no `tests/ci.sh`).

## Atualização 55 — som corrigido e aviso de festival ao acordar
- **Som "esquisito"** (vídeo do dono, Trilha do lago na floresta). O espectrograma mostrou duas causas:
  1. **A sala da 2.3 soava metálica e tremida**: 4 atrasos curtos (31–46 ms) realimentados, sem difusão, viram um "flanger" em toda a música (listras finas verticais). Trocada por convolução **curta e mono** (1,5 s, um canal, com pré-atraso, corte de grave e estéreo por um atraso de 13 ms). O reverb dos efeitos virou o mesmo tipo (1,1 s mono). Custo: 59 ms por segundo de áudio no render (antes da 2.3 eram 158; com a rede de atrasos, 81).
  2. **Acordes embolados no grave**: o colchão de cordas dobrava notas para perto da tônica (a sétima caía meio tom abaixo dela). Agora o acorde é aberto na região média (de Lá3 a Mi5), sem a tônica nos acordes de 4 notas e sem notas a menos de um tom. Cordas com serra + triângulo e filtro mais fechado, colchão mais baixo, baixo mais curto e mais baixo.
  - Resultado na Trilha do lago: o grave embolado (80–300 Hz) ficou 10 dB abaixo da melodia (antes, 4 dB); Feira e Ocaso, ~7 dB.
- **Aviso de festival ao acordar** (`fwakeShow`): no dia do festival, depois do resumo da manhã, uma tela mostra a praça desenhada, o horário (abre às 16h, o grande momento às 20h), a lembrança do ano e um botão "Ir para Irlam" (ou "Entrar na festa"). Uma vez por dia (`PF.fwake`), com um acorde de alaúde e sino.
- `tests/v54_festivais.js` ganhou o aviso (aparece, leva a Irlam, não repete, não aparece em dia comum).

## Atualização 56 — as quatro canções do rádio, recompostas
- Diagnóstico: as canções de encerramento (Atualização 38) usavam osciladores crus (seno/triângulo/serra), passavam por um filtro de 3,6 kHz e duravam ~1 min, sem forma de canção. A melodia era um "bipe".
- **Forma de canção** (`SONG`): introdução, verso, refrão, verso, refrão, ponte, refrão final **com mudança de tom** e final. Durações: Tempo que volta 3:02, Promessa de gelo 1:37, Cidade de cristal 2:03, Além da neve 2:25.
- **Voz cantada sem letra** (`INS.voz`): vocalise com duas serras, três formantes que mudam de vogal a cada nota (a, o, e, u, i), vibrato atrasado, deslize entre notas ligadas e um sopro no ataque. Introdução e final ficam com o instrumento do estilo; verso, refrão e ponte com a voz.
- **Arranjos por estilo** com os instrumentos da trilha Horas II (+ piano novo, `INS.pno`, com quatro parciais e decaimento por altura):
  - *Tempo que volta* (piano): piano em arpejo, cordas, bumbo e chocalho no refrão, coral e flauta no refrão final (+2 semitons). O refrão usa o motivo do Retorno (Lá, Mi, Ré, Dó).
  - *Promessa de gelo* (valsa 3/4): harpa em "um-dois-três", sinos, caixinha dobrando a voz no refrão, cordas.
  - *Cidade de cristal* (city pop): piano elétrico em arpejo, baixo sincopado, bumbo, aro e chocalho, cordas.
  - *Além da neve* (épica): coral e sinos na introdução, cordas e violoncelo no verso, staccato, taiko, metais e coral no refrão, mudança de tom de +1.
- Mixagem: sem o filtro de 3,6 kHz; sala curta e mono da trilha; baixo uma oitava acima e bumbo mais leve (grave 4,6 dB abaixo da região da voz). RMS entre −27,6 e −30,5 dBFS.
- Teste novo: `tests/v56_cancoes.js` (`SECMAX=200` e `ONLY=0..3` renderizam a canção inteira, uma por vez); entrou no `tests/ci.sh` em versão curta.

## Atualização 57 — o Lar (casa própria, parte 1)
- **Evolui as moradias** da Atualização 16 (`RES`) em vez de criar um sistema paralelo: as casas que o jogador já tem continuam dele, e uma casa comprada (aluguel não conta) pode virar o **lar** (`L().lar`).
- **Lugares novos**: casa no bairro baixo (`RES.bairro`, ¤ 1.500) e cabana à beira do lago (`RES.floresta`, ¤ 2.200, sobre palafitas). A **casa da fazenda** vira moradia quando é o lar (`resAt` reconhece o lugar da fazenda; sono +10).
- **Estilos de vida por lugar** (`LKIND`), cada um com desenho próprio (`larSVG`) e um efeito:
  - chalé de Irlam: +2 fichas ao entrar na festa; vizinhança visita mais;
  - sobrado do bairro: favores e pequenos sumiços;
  - distrito nobre: recepções que rendem apoio à candidata e uma taxa de ¤ 30 por semana;
  - cabana do lago: +6 de sanidade a mais ao acordar; visitas raras;
  - casa do canal: +3 de sanidade e peixe na janela; umidade de ¤ 10 por semana;
  - casa da fazenda: equipe +2 de ânimo por noite.
- **Personalização**: nome, cor das paredes (5) e do telhado (4).
- **Cômodos** (`LROOM`, 2 a 4 por casa, um por noite): varanda (visitas), jardim (+4 de sanidade), biblioteca (+6 de XP), estante de lembranças (mostra lembranças de festival e troféus, +1 de sanidade por item, até 5). Os cômodos aparecem no desenho.
- **A manhã em casa** (`larMorning`): acordar no lar dá +3 de sanidade e os efeitos dos cômodos; às vezes vem uma **visita** (com varanda; quem tem 3+ corações; chá ou mostrar a casa) ou um **acontecimento do lugar** (`LARE`). O aviso de festival tem prioridade.
- **Jantar**: a partir das 17h, receber alguém com 6+ corações (amizade +6, 2 horas, cena curta).
- **Mudança**: a primeira vez tem uma cena de despedida do quarto emprestado na mansão. Mudar de lar deixa os cômodos para trás.
- Hub: ação "⌂ Seu lar" no lugar da casa (categoria `lar` no `ACAT`); aba Mundo com a seção "Lar". Conquistas "Lar, doce lar", "Casa cheia" e "Porta aberta".
- **Correção durante a produção**: o nome `LEV` já existia (era usado pelo sono) e foi sobrescrito; renomeado para `LARE`. Lição virou teste: `tests/ci.sh` agora falha com qualquer `var` repetido no nível de cima do script (exceto `MOODS`, `PLACES` e `WX`, antigos).
- Teste novo: `tests/v57_lar.js` (entrou no `tests/ci.sh`).
- **Parte 2 (depois)**: decoração completa com móveis e morar junto dentro do lar.

## Atualização 58 — Constelações (árvore de habilidades refeita)
- **Diagnóstico**: a árvore era uma lista vertical de "+X%" em 7 abas, sem hierarquia, sem identidade de build e com respec só total (◆ 10).
- **Mapa em constelações** (`cstSVG`, `cstLayout`): cada ramo é desenhado como uma constelação (linhas acendem ao aprender, estrelas que dá para aprender pulsam). Toque numa estrela para ver o cartão de detalhe (`cstDetail`): tipo do nó, **onde ele age** (`NTAG`: ⚔ Batalha, ☀ Modo Livre, ✺ Retornos, ✦ Tudo), efeito atual e prévia do próximo nível.
- **Três tipos de nó**: passo (círculo, vários níveis), notável (losango, nós de custo 2 ou únicos) e **juramento** (estrela grande no pé de cada constelação).
- **Juramentos** (`JUR`): um por ramo, despertam no nível 10 com 8 pontos gastos no ramo; só um ativo por vez (`PF.jur`), trocar é grátis. Cada um dá um bônus forte e cobra um preço (ex.: Fúria: cartas +2 e +1 de energia, −10 de vida máxima). Efeitos via `eq` e nós virtuais em `tr` (não mexem nos pontos gastos). Se as condições deixarem de valer, o juramento adormece.
- **Seletor de ramos** em grade 4×2 com pontos gastos, barra de progresso, ponto dourado quando há algo para aprender e ★ no ramo do juramento.
- **Trilha de marcos** (`cstRoad`): os próximos níveis com recompensa (pontos, juramentos, títulos). **Pontos de eco** novos nos níveis 20, 30 e 40 (`ECO_LV`, `PF.ms`), pagos também a quem já passou desses níveis.
- **Desaprender nó a nó** (`pfUnlearn`): grátis até o nível 10, depois ◆ 1; não deixa soltar um nó do qual outro depende. **Redistribuir tudo** com dois toques: grátis até o nível 10, uma vez grátis para todos nesta atualização (`PF.freeRe`), depois ◆ 10.
- Nenhum id de nó mudou; saves antigos migram (`PF.treeV=58`). Conquista "Juramento".
- Teste novo: `tests/v58_constelacoes.js` (entrou no `tests/ci.sh`).

## Atualização 59 — treino sem teto e inimigos pelo nível
- **Sai o limite por arco** de nível e atributos (`lvCap`, `atCap`). Laços e etapas do romance continuam presos à história. **Nível máximo 60** (títulos novos em 44, 50 e 56).
- **Inimigos pelo nível** (estilo Odyssey, sem copiar o seu poder): `refLv()` = maior entre o mínimo do arco (`arcBaseLv` + nível × 0,25) e o nível do Subaru × 0,95. Atributos não puxam mais os inimigos (antes `vit+res` subia o nível deles). `refPow` cresce até o nível ~62. Chefes da história usam o nível fixo do arco ou o seu nível + 1, o que for maior (`levelize`, `nextStoryBoss`).
- **Cinco atributos** (entra **Agilidade**, `PF.agi`):
  - Vitalidade: +1,5 de vida por ponto até 20, depois +1.
  - Resistência: dano recebido −% (`resRed`).
  - Força: cartas de Subaru +1 a cada 2 pontos até 10, depois a cada 4.
  - Intelecto: XP +1% a cada 2 pontos e Mente inicial no Retornos.
  - Agilidade: chance de esquivar de cada golpe, até cerca de 20% em 50 pontos.
- **Marcos** em 10, 25 e 50 (`MARCOS`), por exemplo:
  - recuperar vida por rodada;
  - escudo inicial;
  - todas as cartas +1/+2/+3;
  - cartas e energia extras na primeira rodada;
  - +1 de energia em toda rodada.
- **Curva de treino** mais suave (`1/(1+atributo×0,09)`), sem teto.
- **Fôlego diário** (`S.fol`, 100): cada treino gasta 25. Exausto, o treino rende 35%. Dormir recupera. A descrição das atividades mostra o fôlego.
- **Minijogos próprios** (dificuldade sobe com o atributo, `mgDiff`; recordes em `PF.mgr`):
  - `combo`: Força, golpes com centro dourado e combo;
  - `run`: Vitalidade, segurar para correr com o coração na faixa;
  - `parry`: Resistência, aparar no lado certo quando o anel fecha;
  - `dodge`: Agilidade, trocar de faixa e desviar;
  - `memory`: Intelecto, mais rodadas com Intelecto alto.
- **Treinos novos**: Treino de esquiva, Esquiva com Ram (Arco 2) e Espada com Wilhelm (Arco 3). Garfiel passa a usar o `parry` difícil.
- Painel de atributos refeito (marco atual, próximo marco com barra, fôlego). O cartão da história no hub não fala mais em limite por arco.
- Conquistas "Pés leves" e "Lenda do treino". Teste novo: `tests/v59_treino.js` (no `tests/ci.sh`).

## Atualização 60 — habilidades refeitas
- O dono pediu para manter só **Golpe que dói** (`b3`), **Golpe certeiro** (`f3`) e **Reflexos** (`f1`). Todas as outras habilidades foram refeitas (ids novos `xa*`…`xg*`). Os pontos das antigas voltaram ao jogador e o redistribuir ficou grátis de novo (`PF.treeV=60`, `PF.back60`).
- **Notáveis novos que mudam a luta**:
  - Ponto fraco: a 3ª carta de dano da rodada causa mais.
  - Plano guardado: a carta mais cara que sobrar fica na mão.
  - Guarda firme: parte do escudo que sobra passa para a próxima rodada.
  - Contra-ataque: escudo que segura o golpe inteiro devolve metade do dano.
  - Juntos somos mais: energia por aliado na 1ª rodada.
  - Vitória limpa: vencer sem perder vida rende ◆ e XP.
  - Déjà vu: a revanche contra quem venceu você começa com energia e carta extra.
  - Primeiro sangue: a primeira carta de dano da batalha causa mais.
  - Golpe de misericórdia: mais dano quando o inimigo está com menos da metade da vida.
  - Fúria contida: energia extra depois de perder vida.
  - Rotina: o primeiro treino do dia não gasta fôlego.
- Mecânicas antigas boas foram reaproveitadas em habilidades novas, juntando as repetidas: Explorador (sorte e viagens), Pescador (tentativas e faixa), Bom de negócio (comprar e vender), Cozinha de campanha. O código antigo continua perguntando pelos ids antigos; `ALIAS60` traduz para o id novo (ex.: `tr("a3")` lê `xa4`).
- Saíram de vez: Guarda alta (escudo inicial, agora vem da Resistência), Mão cheia, Sede de batalha e Tática do vencedor.
- Juramentos apontam para as habilidades novas (Muralha agora reforça Guarda firme).
- Testes: `tests/v60_habilidades.js` (novo, no CI). `v58_constelacoes`, `v38_comercio` e `v43_estrada_mercado` foram atualizados para os ids novos.

## Atualização 61 — fora as habilidades que só valiam no Retornos
- Saem Aprender com a dor, Olhar da bruxa, Passe livre, Memória da morte e Preparo caprichado. Os pontos voltam (`PF.treeV=61`, `PF.back61`). Os apelidos antigos `e2`, `e3`, `e4`, `e6`, `g7` deixam de existir (valem 0).
- O ramo **Retorno** vira "levantar depois de cair", e tudo nele vale nos dois modos:
  - À beira da morte: cartas de dano mais fortes com menos de 30% de vida.
  - Última chance: na primeira queda abaixo de 30%, +10 de escudo e +1 de energia.
  - Nada a perder: derrota ainda rende XP e 1 ◆.
  - Levantar: abaixo da metade da vida, recupera vida a cada rodada.
  - Déjà vu fica.
- **Vida**: Preparo caprichado vira **Ganha-pão** (atividades que pagam moedas rendem até 30% a mais).
- Juramento de Abraçar a Morte refeito: À beira da morte +6, Levantar +2, Determinação +2, em troca de −8 de vida máxima.
- Teste novo: `tests/v61_retorno.js` (no CI).

## Atualização 62 — tela de resultado sumindo
- Bug (vídeo do dono): ao terminar um minijogo de treino, a tela de resultado fechava sozinha e já abria o evento seguinte.
- Causa: os minijogos novos (Atualização 59) respondem ao `pointerdown`. No Android, ao soltar o dedo, o navegador ainda gera um `click` no mesmo ponto, e ali já estava o botão "Continuar" do resultado ("Golpear!" e "Continuar" ocupam quase a mesma faixa da tela).
- Correção: quando um minijogo termina com o dedo ainda na tela (houve `pointerdown` e o `click` ainda não veio), o primeiro `click` que não começou com um toque novo é engolido (até 1,5 s; `GH62`). Quando o minijogo termina por um clique normal (ex.: Pular), nada muda. Vale para todos os minijogos.
- Teste novo: `tests/v62_toque_fantasma.js` (falha sem a correção).
- Lição para o `CLAUDE.md`: botões que agem no `pointerdown` e trocam a tela precisam desse cuidado.

## Atualização 63 — trilha sonora nova: "vila lo-fi"
- O dono mandou duas referências em MP3: um tema de vila em paz de anime e um lo-fi de fim de tarde. As duas foram analisadas por espectrograma: andamento, tom, faixas de frequência, dinâmica, forma e swing. Nada delas foi copiado.
- Decisões do dono: batalha em **lo-fi mais intenso**; tristeza e Retornos com **piano lo-fi melancólico**.
- Motor novo `m3Step` (temas em `H3`, momentos `h3_*`):
  - **Três estilos**:
    - `vila`: dedilhado (`INS.pluck`), flauta, baixo caminhando (`m3Walk`), percussão leve.
    - `lofi`: piano elétrico com acordes de 7ª/9ª (`ch3`, `Q3`), batida em semicolcheias com swing (`lkick`, `lsnare`, `hat`), baixo com harmônico para o alto-falante do celular (`INS.sub`), vinil (`m3Vinyl`).
    - `pno`: piano sozinho, abafado.
  - **Barramento de fita** (`m3Bus`): passa-baixa por tema, saturação leve e o "respirar" no bumbo (`m3Duck`).
- **Dez temas originais**:
  - estilo vila: aurora, feira, lago e festival;
  - estilo lo-fi: título (introdução abafada que abre no compasso 5), ocaso, noturno e beira do lago;
  - luta: lo-fi intenso; no chefe, coro e taiko;
  - Volta (Retornos): piano melancólico.
- Um tema liga a trilha toda: graus 5 3 2 3 | 1 2 3 5 6 (`MOTIF3`), em maior na vila e no lo-fi e em menor na Volta.
- Cada música tem três voltas: o tema, uma variação com outro instrumento e um respiro.
- Volume medido igual ao da trilha antiga (RMS ≈ −28 a −31 dBFS no render). As canções do rádio não mudaram. O motor antigo (`H2`/`m2Step`) continua no código, sem uso, como referência.
- Teste novo: `tests/v63_trilha.js` (render offline de todos os temas, compassos com 8 colcheias, mapeamento dos momentos).

## Atualização 64 — melhorias da avaliação (Barra de Qualidade 3,5/5)
- **Primeira impressão**:
  - Um perfil novo (`PF.fr64`, marcado ao criar) não recebe mais os avisos de atualização para veteranos (Constelações novas, Habilidades refeitas, Treino sem teto…).
  - Os avisos curtos (`toast`) sobem para o topo e não pegam toques quando há escolhas embaixo (cartas do Retornos, batalha, janelas). Antes, "Conquista: O primeiro passo" cobria os botões da primeira carta.
- **Menu que cresce**: num perfil novo (`PF.tabs64`), as abas Família, Pesca, Mercado, Pedidos, Negócios, Bestiário, Códice e Relíquias só aparecem quando o sistema entra no jogo (`GATE64`, `tabOk64`), com o aviso "Nova aba no Menu". O jogador novo começa com 12 abas em vez de 18. Perfis antigos veem tudo, como antes. Uma aba pedida direto por um botão sempre abre.
- **Números do topo com nome**: tocar em ↺ ☾ ◆ ¤ mostra o que cada um é (`stInfo64`). Até o primeiro toque, eles ficam sublinhados.
- **Dificuldade medida** (`tests/v64_dificuldade.js`): robô com 3 perfis (novato, normal com árvore montada, dedicado) contra emboscadas e chefes de cada arco.
  - A parede nos chefes para quem não investe já existia na versão 57.
  - Com a árvore, as lutas viravam passeio. A maior culpada era **Reflexos** (+2 de energia = 67% mais ações; sozinha levava o chefe do Arco 5 de 0% para 75%). Ela continua, mas agora o nível 1 dá +1 de energia e o nível 2 dá +1 de energia e +1 carta na mão.
- **Rótulo de perigo por poder** (`diffLabel`): compara seu poder com o recomendado, não o nível. Calibrado com o robô:
  - razão ≥ 1,1 venceu 100% → Fácil;
  - 0,9–1,1 venceu 89% → Equilibrado;
  - 0,6–0,9 venceu 30–44% → Difícil;
  - abaixo de 0,6 venceu 9% → Mortal.
- **Tentativas por luta** (`PF.atc64`): o save guarda tentativas e vitórias contra cada inimigo. Ajustes mostra "Lutas mais difíceis para você", dado real para achar paredes.
- Aprendizado: as lutas ainda são "tudo ou nada" (a vitória salta de 0% para 100% com poucos pontos de diferença). O próximo passo é ajustar com os dados de `PF.atc64` de quem joga.
- Testes novos: `tests/v64_primeira.js` (no CI) e `tests/v64_dificuldade.js` (simulação; `N=` controla o número de lutas).

## Atualização 65 — fase 1 do plano para a nota 4,0: dificuldade
- **Diagnóstico** (robô `tests/v64_dificuldade.js` e calibrador):
  - As lutas eram "tudo ou nada": quem gastava a árvore passeava pelos chefes (100%), quem não gastava batia numa parede (0–30%, já na versão 57).
  - A causa principal eram os bônus fixos por carta que se somam (Golpe certeiro +3 em todas as cartas ≈ +34% de dano no Arco 5).
  - Três chefes (Torre, Império, Mortos) já tinham um `mul` próprio.
- **Bônus achatados** (`bonus`, `SOFT65=4`): até +4 por carta conta inteiro, acima disso vale a metade.
- **Chefes calibrados por arco**:
  - `BOSSMUL65` (vida e golpes) e `BOSSATK65` (só golpes, para os arcos finais não virarem esponjas de vida). Multiplicam o `mul` que o chefe já tinha.
  - Resultado no robô (perfil "normal", árvore montada), vitória nos Arcos 1–8: **100, 63, 79, 71, 71, 73, 58, 71%**. Meta: 55–85%; o Arco 1 é a exceção de propósito, por ser o primeiro chefe.
  - Novato no chefe do Arco 1: **71%**. O perfil "dedicado" continua vencendo tudo, que é a promessa do treino sem teto.
  - A curva é íngreme: no Arco 6, golpes ×1,22 dão 87% e ×1,26 dão 42%. Mexa nesses números com o calibrador, nunca no olho.
- **Ajuda opcional** (estilo Celeste): depois de 2 derrotas seguidas para o mesmo chefe sem nenhuma vitória (`PF.atc64`), o jogo pergunta se você quer ajuda. Aceitando, o chefe fica 18% mais fraco naquela luta (`cfg.assist65`). Dá para desligar em Ajustes (`SET.assist65`). O inimigo continua seguindo só o nível.
- Teste novo: `tests/v65_dificuldade.js` (no CI).

## Atualização 66 — chefes dos arcos difíceis até para quem treina
- Pedido do dono: deixar o jogo mais difícil, inclusive para quem treina muito, nos chefes dos arcos.
- **Índice de treino** (`trainIdx66`): média dos 5 atributos dividida pelo nível. O jogador normal fica em ≈ 0,3; quem treina muito, em ≈ 0,8.
- Acima de 0,3, os **chefes da história** crescem: golpes ×(1 + `KA66[arco]`·(índice − 0,3)) e vida pela raiz disso, para a luta ficar perigosa sem virar esponja. Emboscadas e caçadas continuam seguindo só o nível.
- Tentativa descartada: adaptar pelo "poder calculado" (`myPower`). Ele não enxerga bem as habilidades da árvore, então derrubava quem treinava no começo e quase não pesava no fim.
- **Calibração** (`tests/calibrar_chefes.js`, 30 lutas por arco, ruído ≈ ±10%):
  - perfil normal, Arcos 1–8: 100, 60, 53, 57, 60, 67, 77, 60%;
  - quem treinou muito: 63, 50–80, 60, 63, 57, 70, 63, 73%.
  - Valores: `KA66={1:1.85,2:1.22,3:.75,4:1,5:1.15,6:.62,7:.7,8:.65}`, `BOSSMUL65` do Arco 3 para 1,48, do 4 para 1,43 e do 5 para 1,36; `BOSSATK65` do Arco 7 para 1,67.
- A ajuda opcional depois de 2 derrotas (−18%) continua valendo para todos.
- O calibrador ganhou o modo `K=1` (varia `KA66`). Teste novo: `tests/v66_mestres.js` (no CI).
