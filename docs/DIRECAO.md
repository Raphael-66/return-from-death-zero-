# Documento de Direção (equipe lendária)

## Visão
**"Cada volta pesa, cada laço segura."** Um jogo de cartas e de vida em que morrer é um ritual que ensina, e as pessoas são o que mantém Subaru de pé.

## Fantasia do jogador
Ser alguém comum que só tem uma vantagem: lembrar. Errar, voltar, entender e salvar quem importa.

## Pilares
1. **Toda escolha tem peso visível**: o jogador vê o que pode mudar antes de escolher e vê o que mudou depois.
2. **A morte é ritual, não castigo**: cada morte mostra o que rendeu, e cada volta é diferente.
3. **Laços são a salvação**: relacionamentos, campos e alianças abrem caminhos que força sozinha não abre.
4. **Feito à mão**: identidade "Livro de Horas" (ver `IDENTIDADE.md`), textos próprios, música própria, nada de genérico.

## Anti-pilares
Não é um jogo de grind; não pune quem joga pouco; não reproduz falas, letras ou arte oficial; não usa dark patterns.

## Restrições
PWA de um arquivo, offline, celular de 390 px como referência, saves antigos sempre válidos.

## Rodadas
| Rodada | Foco | Situação |
|---|---|---|
| 1 (Atualização 48) | ciclo principal do Retornos: escolha → consequência → morte → retorno; desempenho do hub | feita |
| 2 (Atualização 49) | Modo Livre: o dia como ciclo (acordar com um plano, lugar com cara própria, resumo ao dormir) | feita |
| 2b | primeiros 10 minutos para quem nunca jogou (FTUE) e identidade visual de cada arco | proposta |
| 2c (Atualização 50) | identidade "Livro de Horas": paleta, fontes embutidas, ícones, trilha composta por hora, hub do Modo Livre mais direto | feita |
| 3 (Atualizações 52–53) | Modo Livre: cenas de coração dos amigos e a fazenda completa | feita |
| 4 (Versão 2.0) | "O livro ganha rosto": iluminuras, prólogo jogável, selo 2.0 e testes automáticos no GitHub | feita |
| 5 (Versão 2.1) | som ambiente por lugar, hora e clima; céu vivo no cabeçalho | feita |
| 6 | fundação técnica: dividir o código em partes com build de um arquivo | proposta |

## Registro de decisões
- 2026-11-30 — Rodada 1 foca no Retornos (modo principal) em vez de espalhar polimento pelo jogo todo. Motivo: é o que todo jogador vê primeiro e mais vezes. Descartado: polir todas as telas ao mesmo tempo (escopo).
- 2026-11-30 — Mapa do hub só é desenhado na aba Mapa. Motivo: medição mostrou que o SVG de 216 KB e as medidas de layout eram a maior parte do custo de cada renderização. Resultado: 29 ms → 15 ms por renderização no computador de teste (no celular a diferença é maior).
- 2026-11-30 — Motivo musical do Retorno (Lá, Mi, Ré, Dó) vira a assinatura sonora: claro no retorno, grave e incompleto na morte.
- 2026-11-30 — Rodada 2 (Modo Livre) organiza tudo em volta do dia, como no Stardew: "Um dia que vale a pena contar". Descartado nesta rodada: horta e eventos de coração (escopo; ficam para a rodada 3).
- 2026-11-30 — Economia do Modo Livre medida em 49 dias simulados: mediana de ¤ +55 por dia, gastos grandes em dias isolados (até ¤ −2.220). Sem ajuste agora; o resumo do dia passa a mostrar o saldo ao jogador.
- 2026-11-30 — Identidade "Livro de Horas" substitui "Cristal e Miasma". Motivo: o roxo com verde-água lia como painel de aplicativo; o ouro sobre tinta dá um rosto próprio e deixa claro o que é tocável. Descartado: trocar só as cores (não resolvia a tipografia de sistema nem a trilha sorteada).
- 2026-11-30 — Fontes Cardo e Fira Sans embutidas no arquivo (~200 KB). Motivo: o jogo é offline e a fonte do Google não chegava no primeiro uso sem internet.
- 2026-11-30 — Trilha sorteada vira trilha composta por hora e lugar, com o motivo do Retorno como leitmotiv.
- 2026-11-30 — Rodada 3 (QA): lição registrada como regra: **o evento "toggle" também dispara quando o código abre uma gaveta**; toda rolagem automática precisa vir de um toque do jogador. Teste novo "abre no topo e não pula" entra na suíte.
- 2026-12-01 — **Versão 2.0 = "O livro ganha rosto".** Diagnóstico jogando: a carta do Retornos, a batalha e as listas mostravam só iniciais; o novo jogador não vivia a morte e o retorno logo de cara. Decisão: brasões e figuras originais em SVG (símbolos, nunca retratos de personagens da obra) e prólogo jogável curto. Descartado nesta versão: dividir o código em módulos (risco alto para saves e para as 50 camadas de envoltório; vira rodada própria) e ambiência sonora por lugar (custo médio, impacto menor que o rosto do jogo).
- 2026-12-01 — Testes passam a rodar sozinhos no GitHub a cada envio (`tests/ci.sh`). Lição: um sistema de primeira vez (prólogo) muda o caminho de todos os testes antigos que começam do zero; o harness agora marca o que é "primeira vez" como visto, e um teste próprio cobre o jogador novo.
- 2026-12-01 — Versão 2.1: ambiência sintetizada em vez de gravações (mantém o arquivo único e offline). Lição: nomes de variáveis de camada colidem com o tempo (`_ps21` já existia); camadas novas usam nomes descritivos (`_psAmb`).
- 2026-12-01 — Versão 2.2: a ambiência da 2.1 soava "de bipe" (osciladores crus e tudo filtrado em 2,4 kHz). O dono cobrou o padrão da skill de som. Refeito com instrumentos por função, sala de concerto e temas de 16 compassos. Lição: som novo sempre passa por render, medição (pico, RMS, grave) e arquivo de audição **antes** de publicar.
- 2026-12-01 — Versão 2.3: lição do vídeo do dono. **Nada de `filter` CSS em elemento que é arrastado ou girado no celular** (vira camada solta no Android). **Som tem orçamento de processamento**: medir o custo do render offline (ms por segundo de áudio) e preferir reverb por atrasos a convolução longa. O espectrograma de uma gravação de tela é um bom detector de cortes de áudio.
- 2026-12-01 — Atualização 54: festivais como lugar, não como menu. O dono pediu que o nome público fique "Versão 2.0"; versões viram "Atualização N" por dentro. Lição: tratadores de ação (`PAH`) com prefixo genérico ("fest:") engolem ações novas do mesmo prefixo; use `PAH.unshift` ou um prefixo novo.
- 2026-12-02 — Atualização 55: o atalho da 2.3 (rede de atrasos no lugar do reverb) resolveu os cortes mas deixou o som metálico. Lição: **toda troca de efeito de áudio passa por espectrograma antes de publicar**, não só por pico/RMS. Medida nova no kit: energia 80–300 Hz contra 400–2000 Hz (`/tmp/band.sh` descrito no histórico).
