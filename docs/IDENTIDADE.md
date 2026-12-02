# Identidade visual e sonora — "Livro de Horas" (Atualização 50)

## Frase de direção
**Um livro de horas iluminado, aberto à noite.** O Modo Livre é o mesmo livro durante o dia: a hora pinta a página. O Modo Retornos é o mesmo livro escrito com tinta de sangue.

Substitui "Cristal e Miasma" (Atualização 29). O cristal continua, mas como joia pequena (memória e magia), não como cor de tudo.

## Pilares de arte
1. **Ouro e tinta.** Fundo de tinta quase preta, texto cor de marfim, ouro só no que se toca. Se brilha, é interativo.
2. **Joias com significado.** Cada cor forte é uma joia com uma função fixa. Nunca é decoração.
3. **O dia pinta a página.** No Modo Livre, a hora muda a luz do hub inteiro (aurora, dia, ocaso, noite).
4. **Ornamento só onde guia.** Filetes, capitulares e cantoneiras marcam títulos e o que é importante. Corpo de texto limpo.

Clima: **antigo, aconchegante, precioso.**

## O que NÃO somos
Painel de aplicativo roxo-escuro com botões verde-água; neon; brilho em tudo; fonte de sistema nos títulos.

## Paleta
| Papel | Token | Hex |
|---|---|---|
| Tinta (fundo) | `--ink` / `--ink2` / `--ink3` | `#100e16` / `#18151f` / `#221d2b` |
| Filete (bordas) | `--line` | `#3b3346` |
| Marfim (texto) | `--paper` | `#f3ead8` |
| Texto secundário | `--mute` | `#b3a891` |
| **Ouro** (interativo, moeda) | `--ouro`, `--gold` | `#e2b867` (degradê `#f6dc9c → #e2b867 → #b58a3e`) |
| Rubi (morte, perigo) | `--rubi`, `--carmim`, `--blood` | `#e0475f` |
| Lápis-lazúli (mente, sanidade) | `--lapis`, `--moon` | `#8ea6f2` |
| Esmeralda (laços, sucesso) | `--esmeralda` | `#5fcf9a` |
| Ametista (fragmentos, miasma) | `--ametista`, `--miasma` | `#a57cf0` |
| Cristal (memória, magia) | `--cristal`, `--ice` | `#7fe3e0` |

Regras: 60% tinta, 30% marfim e filete, 10% ouro e joias. Rubi nunca enfeita. Cor nunca sozinha: cada joia vem com um ícone.

## Color script do dia (Modo Livre)
| Hora | Nome | Luz da página |
|---|---|---|
| 05–08 | Aurora | rosa-pêssego `#f0a38f` |
| 08–17 | Dia | ouro `#e2b867` |
| 17–19:30 | Ocaso | laranja-brasa `#ef8a5a` |
| 19:30–05 | Noite | lápis `#8ea6f2` |

A cor da hora aparece no céu do cabeçalho, no filete do topo, no realce da barra de baixo e no brilho do fundo.

## Tipografia
- **Títulos: Cardo** (serifa de livro antigo, feita para manuscritos). Capitulares, nomes de lugares, datas.
- **Texto: Fira Sans** (muito legível no celular, números tabulares para hora, moedas e status).
- As duas vêm dentro do arquivo (sem internet). Licença SIL OFL.

## Ícones
Grade de 24 px, traço de 1,6, pontas redondas, um preenchimento leve (`.f`) para dar volume. Barra de baixo, status e títulos de gaveta usam o mesmo conjunto. Status: retorno (relógio voltando), lua (sanidade), fragmento (gema), moeda.

## Som — trilha "Horas"
- **Leitmotiv**: o motivo do Retorno (Lá, Mi, Ré, Dó). Aparece claro no título, tímido à noite, partido no Retornos e em marcha na luta.
- **Cada hora tem um tema composto** (melodia escrita, não sorteada), com camadas: acorde, baixo, melodia, contracanto e sinos.
  - Título: harpa e canto lento em Lá menor, o motivo inteiro.
  - Aurora: caixinha de música em Ré maior.
  - Dia (cidade): valsa leve em Sol maior. Dia (natureza): pastoral em Fá maior, flauta.
  - Ocaso: Mi bemol maior com sétimas, mais lento.
  - Noite: Mi menor, cordas longas e sinos, motivo pela metade.
  - Retornos: Si frígio, pulso de relógio.
  - Luta: Ré menor, ostinato rápido e motivo em marcha. Pesca: Fá pentatônico calmo.
- Rádio e canções de encerramento continuam iguais e têm prioridade.

## Iluminuras (Versão 2.0)
- **Brasões de personagem** (`EMB`): símbolo de traço único (2,6 na grade de 48), pontas redondas, em tinta escura sobre a cor da pessoa (listas) ou na cor da pessoa sobre medalhão de tinta com anel pontilhado de ouro e quatro losangos (carta). Regra: **símbolo, nunca retrato**. Nada de rosto, roupa ou penteado dos personagens da obra.
- **Figuras de inimigos** (`FIG`): silhuetas cheias em marfim, olhos em rubi (a única cor de perigo), dentro do emblema da batalha.
- **Prólogo**: cada cena tem uma cor de luz (loja fria e branca, rua ao entardecer, praça dourada, beco azul-escuro, morte em rubi, fim em tinta e ouro) e uma silhueta simples.

## Som ambiente (Versão 2.1)
Frase: **"o lugar respira por baixo da música".** Ambiência é cama, não tema: ruído filtrado que respira devagar e poucos eventos espalhados no estéreo. Cada tipo de lugar tem uma assinatura (cidade = murmúrio e tilintar; mansão = relógio e lareira; floresta = pássaros de dia, grilos à noite; água = bolhas; deserto = vento que varre; frio = assobio). Nível ~10–15 dB abaixo da música. Nada de loop curto: os eventos são sorteados a cada segundo.

## Trilha "Horas II" (Versão 2.2)
| Momento | Tema | Tom | Instrumento principal → segundo |
|---|---|---|---|
| Título | Livro aberto | Lá menor, 64 | harpa → flauta, sobre coral e cordas |
| Aurora | Aurora | Ré maior, 76 | caixinha de música → harpa, arpejo de harpa |
| Dia na cidade | Feira de Irlam | Sol maior, 96 | flauta → alaúde, chocalho e bumbo |
| Dia na natureza | Trilha do lago | Fá (lídio), 70 | flauta → harpa, contracanto de violoncelo |
| Ocaso | Ocaso | Mi bemol (sétimas), 66 | piano elétrico → violoncelo |
| Noite | Noturno | Mi menor, 56 | harpa → sinos, violoncelo |
| Retornos | Volta | Si menor (2ª frígia), 72 | harpa → coral, staccato e relógio |
| Batalha | Luta | Ré menor, 132 | metais → cordas, taiko (coral nos chefes) |
Regra: a melodia mora na região média (alto-falante do celular); o grave é apoio, não protagonista.

## Canções do rádio (Atualização 56)
Encerramentos são **canções**: forma com refrão e mudança de tom no final, voz sem letra (vocalise) como protagonista, um estilo por par de arcos (piano, valsa de caixinha, city pop, épico). Letra cantada nunca: a voz é instrumento.
