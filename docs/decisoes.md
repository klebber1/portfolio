# Registro de decisões

Decisões que moldaram o site, com o motivo de cada uma. A mais nova fica embaixo.
Os requisitos citados (RF, RNF, RN) estão no documento "Portfólio Kleber: conteúdo e requisitos".

## 1. Foco em desenvolvimento web (29/11/2026)

O site apresenta um **desenvolvedor web**. Elétrica e eletrônica aparecem como experiência e base técnica, não como título.
Sistemas embarcados ficaram de fora por enquanto, porque ainda não há um projeto publicado que mostre isso.
O cargo aparece só como "desenvolvedor", sem nível (RN-01).

## 2. HTML, CSS e JavaScript puros, sem build (29/11/2026)

**Por quê:** é um site estático de poucas páginas. Framework traria dependências para manter e um passo de build para quebrar, sem ganho para o visitante.
**Custo aceito:** os textos da IHM existem em dois arquivos (PT e EN) que precisam ser mudados juntos.

## 3. Render Static Site com Blueprint (29/11/2026)

**Por quê:** grátis, publica sozinho a cada push na `main`, e o `render.yaml` deixa a configuração (inclusive os cabeçalhos de segurança) versionada no repositório.
**Custo aceito:** o endereço era um subdomínio do Render. Resolvido na decisão 18 (domínio próprio).

## 4. Português e inglês em pastas separadas (29/11/2026)

`/` para português e `/en/` para inglês, cada uma com HTML próprio. É mais simples que trocar o texto por JavaScript e funciona melhor para buscadores.

## 5. Política de segurança sem `'unsafe-inline'` (29/11/2026)

Nenhum script ou estilo dentro do HTML (RNF-SEG-01). Ajustes que o JavaScript precisa fazer em tempo real (tamanho do painel, posição da foto) usam o CSSOM, que a política permite.
Sem formulário, sem cookies e sem analytics (RNF-LEG-01): o contato é por link direto.

## 6. Página principal como IHM (29/11/2026)

Foram testados vários conceitos: osciloscópio, "compilando" (código caindo), jogo de estratégia e nove modelos de IHM.
A escolha final foi uma IHM de tela de tubo, preta com verde-água, com botões de painel, chave seletora de idioma, potenciômetro de tamanho de texto e botão de emergência, sobre a foto de um galpão com faíscas de solda.
**Por quê:** é a interface que o Kleber usa no trabalho de verdade, então o conceito conta a história dele sem precisar de texto.
**Custo aceito:** uma página assim é menos direta para quem só quer ler. Por isso existe a versão simples.

## 7. Versão simples em lista (29/11/2026)

`/simples/` e `/en/simples/` têm todo o conteúdo em texto corrido, no mesmo visual escuro. Atende quem está sem JavaScript, quem usa leitor de tela e o recrutador com pressa.

## 8. Moldura da IHM gerada por script (29/11/2026)

O HTML da IHM em PT e EN é gerado por `tools/gen_ihm.py` a partir de um só modelo, para que os dois idiomas nunca fiquem com botões diferentes.

## 9. Fontes: Space Grotesk, IBM Plex Sans e IBM Plex Mono (29/11/2026)

Escolhidas numa comparação lado a lado ("opção 2, Técnica"): títulos com personalidade, texto fácil de ler e uma mono para os detalhes de painel.

## 10. Fundo gerado por IA (29/11/2026)

O galpão foi gerado por IA (Microsoft Designer no computador, Gemini no celular). As faíscas e a luz giratória são desenhadas por cima, em código, nas posições da solda e do giroflex na imagem.
**Limite conhecido:** na imagem do celular, o braço do robô está cortado na própria borda da imagem.

## 11. Sem foto de perfil por enquanto (29/11/2026)

Na prévia com as fotos disponíveis, o resultado não agradou. Decidido ficar sem foto em vez de usar uma foto fraca. Pode entrar depois, com uma foto nova.

## 12. Versão nos links de CSS e JS (30/11/2026)

O Render guarda `/assets/` no navegador por 7 dias. Para a mudança aparecer na hora, cada alteração de CSS ou JS aumenta o `?v=N` nos links.

## 13. Nome completo no site (30/11/2026)

"Kleber Franzotti das Neves", com o sobrenome sempre numa linha só.

## 14. Tela de detalhes do Spin, sem link de código (30/11/2026)

O cartão do Spin na tela Projetos abre a tela 02.1, com o que o site faz, as tecnologias e números conferidos na base de conhecimento do projeto (159 testes em 20 arquivos, 2 dependências em produção).
**Por quê:** é o projeto web mais completo do Kleber e merece mais que um cartão.
**Sem link de código:** o repositório é da empresa e não é público. Publicar uma cópia, mesmo sem a marca, precisa de autorização escrita da Spin.

## 15. Prévia do link ao compartilhar (30/11/2026)

Cada página tem as tags Open Graph e `twitter:card` com título, descrição, endereço completo e uma imagem 1200 x 630 no idioma da página (`assets/img/og/`).
A imagem é gerada a partir de um molde HTML (`tools/og/cartao.html`) com as mesmas cores e fontes da IHM, para poder ser refeita quando o texto mudar.
Também entrou o `<link rel="canonical">` em cada página.

## 16. Sem a cascata de faíscas atrás do painel (30/11/2026)

A cascata que saía dos cantos de cima do painel foi retirada a pedido do Kleber: distraía quem estava lendo e não tinha origem na cena. Ficaram só as faíscas da solda do robô.

## 17. Java e Spring Boot fora das habilidades (30/11/2026)

Retirados da lista de habilidades (IHM e versão simples, PT e EN) a pedido do Kleber. Os projetos da faculdade em Java continuam citados na versão simples, como projetos, não como habilidade.

## 18. Domínio próprio, sem www (30/11/2026)

O site passa a ser `https://kleberfranzotti.com` (registrado na Hostinger, apontado para o Render). Canonical, `og:url`, `og:image`, `hreflang`, `sitemap.xml` e a imagem de prévia do link usam esse endereço.
**Por quê sem www:** endereço mais curto para falar, digitar e pôr no currículo. O `www` continua funcionando, mas redireciona para o endereço sem www, para os buscadores verem um endereço só.
**Custo aceito:** o endereço antigo (`kleber-franzotti.onrender.com`) continua abrindo o site; o canonical avisa os buscadores de que o oficial é o domínio próprio. A imagem de prévia ganhou `?v=2`, porque o LinkedIn e o WhatsApp guardam a antiga por dias.

## 19. Alarme de café vazio (30/11/2026)

O café da IHM agora desce até 0% (antes parava em 18%). Em 0% aparecia o alarme `ALM 04 · café esgotado` (mudou na decisão 22), com o rótulo em vermelho piscando devagar, a lâmpada ALM piscando e o número do medidor em vermelho. O botão REABASTECER CAFÉ volta tudo ao normal.
**Por quê:** pedido do Kleber, para a piada do café ter um final.
**Regras:** é discreto de propósito. Não toca som, não cobre a tela e não trava nenhum botão. Com "reduzir movimento" ligado no sistema, nada pisca e fica só o vermelho. A emergência continua com prioridade sobre o alarme de café.

## 20. Novas seções do manual de instruções (30/11/2026)

Tela 06, em PT e EN: condições ideais de operação, ponto forte de fábrica, limitações conhecidas, frase de fábrica e histórico de versões. Os textos são os que o Kleber aprovou na entrevista do manual, sem acréscimos.
**Por quê:** a frase de fábrica ("Se está funcionando, não mexe.") fica logo depois da limitação "precisa saber como funciona", porque uma brinca com a outra.
**Cuidados:** as condições ideais não citam trabalhar sozinho nem à noite, a pedido do Kleber. No histórico de versões, ADS aparece como "concluindo", porque o curso ainda não terminou (mudou na decisão 33).

## 21. Mais dois trabalhos em campo: painéis de iluminação externa (30/11/2026)

A tela 03 (e a seção "em campo" da versão simples) ganhou dois trabalhos, além do caso do galpão:
- **Almoxarifado:** painel de automação da iluminação externa. Uma foto por dentro e três da frente, uma para cada posição da chave seletora (manual, desligado, automático), lado a lado.
- **Oficina:** painel com o mesmo funcionamento, mas com 2 circuitos (iluminação externa lateral e frontal). Instalado, aguardando a fiação. Uma foto da frente e uma por dentro.

São **outros painéis**, não o da iluminação do galpão, e o texto diz isso.
**Por quê:** os três estados mostram o funcionamento sem precisar de texto: âmbar aceso no manual, nada aceso no desligado, verde aceso no automático.
**Cuidados:** as legendas falam só do que aparece nas fotos. Confirmado pelo Kleber: o modo automático é por fotocélula; ele montou os painéis e coordenou a instalação (a equipe dele instalou), então o texto diz "montei e coordenei a instalação". As fotos foram reduzidas para no máximo 1000 px e salvas sem os dados do celular (EXIF, que pode ter localização).

## 22. Alarme crítico do café em 10%, visível também no celular (30/11/2026)

O alarme vermelho (`ALM 04`) passou de 0% para **10%** (`CAFE_CRIT` em `assets/js/ihm.js`; para usar 5%, troque só esse número). Do 10% para baixo, o medidor da tela inicial fica vermelho, mostra um selo `ALM 04` piscando, a linha de alarme fica toda vermelha e a lâmpada ALM pisca.
**Por quê:** o Kleber viu o café chegar a 0% sem ver alarme. No teste, o alarme disparava, mas só na linha de alarme e nas lâmpadas, que no celular ficam abaixo da tela inicial (fora da vista de quem olha o medidor). O selo dentro do próprio medidor resolve isso.
**Também:** a linha de alarme agora é recalculada a cada passo do café, e não só nos valores exatos em que muda.

## 23. Abertura com portão, painel vindo para a frente, sujeira e sons (01/12/2026)

Pedido do Kleber. Na **primeira visita da sessão**, a página começa escura, com um botão **ENTRAR** piscando no meio de um portão de ferro. Ao apertar: as luzes acendem piscando, as engrenagens giram e o portão abre (cerca de 1,2 s). Aparece o galpão com o painel **parado de lado, apoiado num suporte de ferro**; ele gira e vem para a frente do visitante (1,3 s), e então começa a partida que já existia (linhas de BIOS).
**Regras:**
- Só na primeira visita da sessão (`sessionStorage`, chave `kf-entrou`). Quem troca de idioma ou volta à página vê só a partida. Para ver a abertura de novo (testar ou mostrar a alguém), use o endereço com `?abertura` no fim.
- Com "reduzir movimento" ligado no sistema, não há abertura, nem giro, nem partida: abre direto na tela inicial.
- Durante o giro do painel, qualquer toque ou tecla pula direto para a tela inicial. Na tela escura há um link discreto para a versão simples.
- A abertura é uma camada por cima da mesma página e não tira nada dela. (Correção de 02/12/2026: este item dizia que "o conteúdo continua todo no HTML, então os buscadores leem tudo". Não é verdade: o texto das telas vem do JavaScript. Ver a decisão 26.) A decisão de mostrar a abertura fica em `assets/js/entrada.js`, que roda antes de a página aparecer, para quem volta não ver o portão "piscar".
- O suporte é posicionado medindo onde fica o pé do painel já girado (um ponto invisível `.pe`), então acompanha qualquer tamanho de tela.

**Sujeira:** poeira, manchas marrom-claras perto das bordas e arranhões curtos na carcaça e na moldura do monitor, mais pontinhos de poeira e marcas de dedo no vidro, sempre longe do meio da tela. As imagens são SVG geradas por `tools/gen_texturas.py` (semente fixa, sai sempre igual).
**Cuidado:** a sujeira do vidro fica por cima do texto; ela foi feita fraca de propósito. A leitura vem primeiro.

**Sons:** gerados na hora pela Web Audio API (`assets/js/som.js`), sem nenhum arquivo de áudio. Bip curto ao ligar o tubo e dois bips de "pronto"; clique seco nas teclas da moldura e no café; catraca nas chaves giratórias; batida grave na emergência; bip de toque nos botões dentro da tela; ronco baixo do motor do portão. Volume geral em `VOLUME` no `som.js`.
**Emergência e café (pedido do Kleber):** o botão de emergência toca a sirene uma vez só, ao ser apertado (não ao soltar). O alarme de café crítico (10%) toca 3 bips em sequência quando começa e repete no máximo a cada 30 s (`BIP_REPETE` no `ihm.js`) enquanto durar; para ao reabastecer. Isso muda a regra da decisão 19, que dizia que o alarme de café não tocava som: continua sem cobrir a tela nem travar botões. Para testar sem esperar o café descer, use o endereço com `?cafe-rapido` (começa em 15%).
**Sirene (ajuste do Kleber):** soa como alarme de porta de cadeia abrindo: campainha metálica (FM) com zumbido áspero, ligando e desligando 13 vezes por segundo, e a pancada da trava no fim (1,6 s). É bem mais alta que os outros sons (`VOL_SIRENE` no `som.js`) e passa por um limitador para não distorcer.
**Bug corrigido:** na primeira versão, os bips do café não repetiam: a checagem ficava depois do ponto em que o café para de descer em 0%, então ninguém mais a chamava.
**Limite dos navegadores (honesto):** nenhum navegador deixa uma página tocar som antes de o visitante clicar ou apertar uma tecla. Por isso o clique em ENTRAR é o que libera o som. Quem volta na mesma sessão não passa pelo ENTRAR: a partida fica muda e o som começa no primeiro botão apertado. No iPhone, com a chave do silencioso ligada, a Web Audio também fica muda.
**Botão de som:** no rodapé do monitor (grade de alto-falante + LED). Começa ligado; a escolha fica guardada no navegador (`localStorage`, chave `kf-som`, só "0" ou "1").


## 24. Revisão de segurança: cabeçalhos novos e guia de testes (01/12/2026)

**O que mudou:** o `render.yaml` passou a enviar `Strict-Transport-Security` (HSTS, 1 ano, sem `includeSubDomains` nem `preload`), `X-Frame-Options: DENY` e `Cross-Origin-Opener-Policy: same-origin`. A CSP ganhou `object-src 'none'` e `upgrade-insecure-requests`; a `Permissions-Policy` ganhou `payment` e `usb`.
**Por quê:** o código já estava seguro para um site estático; faltavam cabeçalhos que os testadores (securityheaders.com, Mozilla Observatory) cobram e que protegem contra versão sem HTTPS e contra o site dentro de iframe em navegador antigo.
**Sem `includeSubDomains`:** para não obrigar HTTPS em subdomínios futuros (ex.: e-mail da Hostinger).
**O maior risco não é o código:** são as contas (GitHub, Render, Hostinger, Gmail). Cuidados e lista de testes em `docs/seguranca.md`.

## 25. Leitor de tela fala só o título da tela (02/12/2026)

**Problema achado na revisão completa:** a área da tela (`#view`) tinha `aria-live="polite"`, então o leitor de tela lia tudo o que mudava nela. Na tela inicial, o medidor de café muda a cada 2,5 s, e o leitor falava "86 %", "85 %"... sem parar. A cada troca de tela, lia a tela inteira de uma vez.
**O que mudou:** a `#view` perdeu o `aria-live`. Foi criado um aviso invisível (`<p class="sr" id="anuncio" aria-live="polite">`, no `tools/gen_ihm.py`) e a função `anuncia()` do `ihm.js` escreve nele só o título da tela nova (ex.: "TELA 01 · SOBRE"). O café continua mudando na tela, mas em silêncio para o leitor.
**Testado:** no Chromium, em PT e EN: o aviso recebeu só os títulos das telas (inclusive ao voltar para a mesma tela), nenhum número do café em 12 s na tela inicial, e o axe-core (WCAG A e AA) não apontou erro. Ainda falta conferir num leitor de tela de verdade (NVDA ou TalkBack).
**Versão dos arquivos:** `?v=25`.

## 26. Correção sobre buscadores e dados estruturados JSON-LD (02/12/2026)

**Problema achado na revisão completa:** o `index.html` e a decisão 23 diziam que "o conteúdo está todo no HTML, os buscadores leem tudo". Não é verdade. No HTML da IHM estão a moldura, o título escondido (`<h1 class="sr">`) e o `<head>`. O texto das telas (Sobre, Projetos, Em campo etc.) é montado pelo JavaScript a partir de `ihm-pt.js` e `ihm-en.js`. O Google executa JavaScript e costuma ler. Outros robôs (parte do Bing, a prévia do LinkedIn, robôs de IA) podem ver só o título.
**O que já protegia:** a versão simples (`/simples/` e `/en/simples/`) tem todo o conteúdo em HTML e está no `sitemap.xml`.
**O que mudou:**
- Os comentários do `index.html` (via `tools/gen_ihm.py`), do `entrada.js` e a decisão 23 foram corrigidos.
- As duas páginas da IHM ganharam um bloco **JSON-LD** (`schema.org/Person`) no `<head>`: nome, cargo ("Desenvolvedor Web" / "Web Developer", sem nível), endereço oficial, Mogi Mirim/SP, áreas que conhece, idiomas e os perfis do LinkedIn e do GitHub. É gerado pela função `jsonld()` do `tools/gen_ihm.py`, a partir dos mesmos dados das páginas.
**De propósito fora do JSON-LD:** e-mail (robôs de spam), Fatec (ainda não concluída; entrou na decisão 33), foto (a imagem de prévia é um cartão, não uma foto).
**Segurança:** o `<script type="application/ld+json">` é um bloco de dados, que o navegador não executa. Por isso a CSP (`script-src 'self'`) não bloqueia e não precisou mudar. A regra RNF-SEG-01 (nada de código dentro do HTML) continua valendo: este é o único `<script>` dentro do HTML, e ele não é código. O relatório da revisão dizia que seria preciso liberar um hash na CSP. Isso estava errado, e o teste no navegador confirmou: nenhuma violação de CSP.
**Como conferir no ar:** https://search.google.com/test/rich-results com `https://kleberfranzotti.com/`. Ele deve mostrar uma "Person" sem erros.

## 27. Revisão completa: abertura mais rápida, fontes locais e ajustes (02/12/2026)

Itens da revisão completa aprovados pelo Kleber. O relatório com o porquê de cada um ficou fora do repositório.

**Abertura e partida (mais rápido até o conteúdo):**
- O portão mostra **nome e cargo** acima do ENTRAR (retirado depois, na decisão 29). Antes, a primeira tela dizia só "GALPÃO KF · PORTÃO 01", e quem chegava pelo link não sabia de quem era o site.
- A partida ("BIOS") tem 4 linhas em vez de 7: cerca de 0,7 s a menos.
- **Trocar de idioma pela chave não repete a partida:** antes de mudar de página, o `ihm.js` deixa o recado `kf-pula-partida` no `sessionStorage`; a outra página lê, apaga e abre direto na tela inicial. Um F5 depois disso mostra a partida normal.

**Café:** o alarme crítico bipa 3 vezes **uma vez só** (antes repetia a cada 30 s, decisão 23). O alarme visual continua igual. Motivo: quem lê o site com calma por mais de 3 minutos ouvia bips a cada 30 s.

**Faíscas mais leves:** a ponta da solda e a escala das faíscas são medidas só quando a janela muda de tamanho (`medeOrigem()`), não a cada quadro. Antes a medição vinha logo depois de mexer no estilo do arco, o que obrigava o navegador a recalcular o layout várias vezes por quadro. O visual é o mesmo.

**Fontes no próprio site:** Space Grotesk, IBM Plex Sans e IBM Plex Mono (mesmos pesos de antes, subconjunto latin, .woff2, 124 KB no total) em `assets/fonts/`, declaradas em `assets/css/fontes.css`. Origem: pacotes @fontsource 5.1.1. Licença SIL OFL 1.1. A CSP ficou `style-src 'self'; font-src 'self'`: o site não carrega mais nada de fora. O molde da imagem de prévia (`tools/og/cartao.html`) também usa os arquivos locais.

**Acessibilidade (achados do axe-core):** as colunas de teclas têm nomes diferentes ("Telas 0 a 3", "Telas 4 a 7"); os botões dos cantos ficam numa região com nome ("Opções da página"); a área da tela (`#view`) recebe foco pelo Tab (`tabindex="0"`) e rola pelas setas. No celular e no tablet, o trecho "(teclas 0 a 7 no teclado)" da dica não aparece (`@media (hover: none) and (pointer: coarse)`).
**Atalhos 0 a 7, de propósito sem mudança:** a WCAG 2.1.4 pede que atalhos de uma tecla só possam ser desligados. Ficou como está porque o risco é baixo (leitores de tela capturam as teclas antes) e um botão para desligar seria mais um controle no painel. Se um dia aparecer reclamação, a saída é exigir que o foco esteja no painel.

**Linha de alarme:** mensagens mais curtas; no computador cabem numa linha (antes terminavam em "…"). No celular a linha é estreita demais para qualquer mensagem: lá o enfeite "op: kleber" some e a mensagem quebra em até 2 linhas em vez de cortar (testado de 320 a 390 px).
**Portão no celular:** a caixa do ENTRAR agora usa a largura do conteúdo (até a tela menos 16 px de cada lado); antes encolhia para metade da tela e quebrava a placa.

**SEO:** a versão simples tem título próprio ("… · versão simples"); as 4 páginas e o sitemap ganharam `hreflang="x-default"` (a versão em português); o sitemap ganhou `<lastmod>`.

**Limpeza do `ihm.js` (mesmo comportamento):** um nome só para o painel (`painel`, antes `ihm`, `ihmEl` e `ihmPainel`); o chip AUTO e o botão de café buscados uma vez; um único ouvinte de clique na `#view` (antes eram dois).

**Conteúdo em 4 lugares:** novo `tools/conferir_conteudo.py`. Ele confere se 19 fatos (números, links, datas) aparecem nas 4 páginas, se aparecem o mesmo número de vezes em PT e EN e se nenhuma palavra proibida (nível no cargo, "estagiário", "formado", PeepRate, Balcão Digital, www) aparece no texto visível. Só lê; não muda nada. Foi a opção mais simples; gerar as páginas simples a partir dos mesmos textos da IHM ficou para depois, se o conteúdo crescer.

**Ficou de fora:** desligar o endereço `kleber-franzotti.onrender.com` é um ajuste no painel do Render, não no código. Não foi feito.

**Versão dos arquivos:** `?v=25`.

## 28. Sem o aviso de sons no portão (02/12/2026)

**Pedido do Kleber.** Saiu o texto pequeno embaixo do botão ENTRAR ("com sons baixinhos · dá para desligar no painel" / "with quiet sounds · can be turned off on the panel"), com a regra `.portao .dica` do `ihm.css`.
**O que continua igual:** os sons, o botão SOM no rodapé do monitor (que liga e desliga e guarda a escolha) e o fato de nenhum som tocar antes do primeiro clique. O portão agora mostra só a placa, o nome, o cargo e o ENTRAR.
**Versão do CSS:** `ihm.css?v=26` (os outros arquivos continuam em `?v=25`, porque não mudaram).

## 29. Portão sem nome e cargo (02/12/2026)

**Pedido do Kleber.** Saíram do portão o nome ("Kleber Franzotti das Neves") e o cargo ("Desenvolvedor web · full stack" / "Web developer · full stack"), que tinham entrado na decisão 27. O portão volta a mostrar só a placa "GALPÃO KF · PORTÃO 01" e o botão ENTRAR. Também saiu a regra `.portao .quem` do `ihm.css`.
**Ajuste de espaço:** o espaço entre a placa e o botão subiu de 16 px para 26 px, porque o aro do ENTRAR é uma sombra larga e encostava na placa.
**Custo aceito:** quem chega pelo link só vê de quem é o site depois de apertar ENTRAR. O nome continua no título da aba, na prévia do link e na tela inicial.
**Versão do CSS:** `ihm.css?v=27`.

## 30. Doces da Jaci nos projetos e nova frase da tela inicial (16/12/2026)

**Pedido do Kleber.** Entrou o projeto Doces da Jaci (site vitrine e cardápio de uma confeitaria de Mogi Mirim), apresentado como **freela**. A Jaciane, dona da confeitaria, autorizou mostrar o nome e as imagens. O repositório `klebber1/doces-da-jaci` é público, por isso o cartão tem link para o código.
**Fonte dos fatos:** a base de conhecimento do projeto, de 16/12/2026 (versão 1.2.5, Revisão 14). Nenhum preço aparece no texto, porque os preços mudam e a fonte atualizada é o próprio site da confeitaria.
**Onde entrou:** cartão na tela 02 (IHM) e na versão simples, em português e inglês, e a tela 02.2 de detalhes, só na IHM, como a do Spin. O `tools/conferir_conteudo.py` passou a conferir o endereço do site, o link do código e os 21 testes.
**Imagens** (`assets/img/projetos/`, 1200 x 630, sem metadados): `doces-da-jaci-logo.jpg` é a imagem de compartilhamento do site (`public/img/og.jpg` do repositório) e `doces-da-jaci-site.jpg` é o topo da prévia `docs/previas/previa-computador.png`, da versão 1.2.0, que não mostra preço. O topo tem os mesmos textos do HTML da versão 1.2.5. Não usei o folheto, porque ele mostra preços.
**Indicador:** "projetos no ar" passou de 2 para 3 (Spin, Doces da Jaci e este portfólio; a Doca está aprovada, mas não no ar).
**Layout:** os cartões de projeto passaram de 3 para 2 colunas (IHM e versão simples), para os 4 cartões ficarem em 2 x 2, sem um cartão sozinho na última linha.
**Frase da tela inicial:** "Disponível para vaga de desenvolvedor e freela · Mogi Mirim, SP" virou "Desenvolvedor e freelancer · Mogi Mirim, SP". Em inglês, "Available for developer roles and freelance work · Mogi Mirim, Brazil" virou "Developer and freelancer · Mogi Mirim, Brazil".
**Nota de segurança:** o texto citava a nota A+ no MDN HTTP Observatory de 07/12/2026. Rodei o teste de novo em 16/12/2026, já com a CSP `default-src 'none'` no ar: A+, 130/100, 12 de 12 testes aprovados. O texto passou a citar esse resultado (ver também a decisão 31).
**Versão dos arquivos:** `ihm.css`, `ihm-pt.js`, `ihm-en.js` e `style.css` em `?v=28`; os outros continuam como estavam.

## 31. Nota de segurança da Doces da Jaci atualizada (16/12/2026)

**Pedido do Kleber.** Rodei o MDN HTTP Observatory de novo em docesdajaci.com.br em 16/12/2026: A+, 130/100, 12 de 12 testes aprovados. A citação "A+ (07/12/2026)" virou "A+ (130/100) em 16/12/2026", em português e inglês, na IHM e na versão simples.
**Recomendações que sobraram no teste:** HSTS preload, COEP e SRI. São as mesmas que ficaram de fora de propósito no projeto da Doces da Jaci, com o motivo registrado lá.
**Versão dos arquivos:** `ihm-pt.js` e `ihm-en.js` em `?v=29`; os outros continuam como estavam.

## 32. Spin Educação fora do portfólio (16/12/2026)

**Pedido do Kleber.** O site do Spin Educação (spin-educacao.onrender.com) saiu do ar, então saíram do portfólio o cartão do projeto (IHM e versão simples, em português e inglês), a tela 02.1 de detalhes e o indicador "testes no Spin" (159) da tela inicial. Isso substitui as decisões 14 (tela de detalhes do Spin) e a contagem da decisão 30.
**O que continua:** a linha do estágio na ADS, no Histórico, que diz que fiz o site completo da Spin Educação. Ela fala do estágio, não do site no ar, e não tem link.
**Consequências:** a tela de detalhes da Doces da Jaci passou de 02.2 para 02.1. "Projetos no ar" passou de 3 para 2 (Doces da Jaci e este portfólio). A tela inicial ficou com 2 indicadores e o nível de café, em 3 colunas, também no celular. Os cartões de projeto voltaram para 3 colunas. Saiu também a linha "npm test // 159 passing" do código que cai no fundo da versão simples (`main.js`), porque o número era do Spin.
**Proteção:** o `tools/conferir_conteudo.py` deixou de exigir o 159 e o endereço do Spin, e passou a acusar o endereço `spin-educacao.onrender` se ele voltar por engano.
**Versão dos arquivos:** `ihm.css`, `ihm-pt.js`, `ihm-en.js`, `style.css` e `main.js` em `?v=30`; os outros continuam como estavam.

## 33. ADS concluído (24/12/2026)

**Motivo:** concluí Análise e Desenvolvimento de Sistemas na Fatec Mogi Mirim em dezembro de 2026. O site ainda tratava o curso como em andamento.
**O que mudou, em português e inglês, na IHM e na versão simples:** o texto e a ficha da tela Sobre e a linha da Fatec no Histórico, que perdeu o destaque de "atual" (`class="now"`). Só na IHM, também o histórico de versões do Manual, que passou de "Concluindo ADS" para "Conclusão do curso de ADS".
**JSON-LD:** a Fatec estava fora só porque o curso não tinha terminado. Entrou como `alumniOf` (instituição onde a pessoa se formou), na função `jsonld()` do `tools/gen_ihm.py`.
**Proteção:** o `tools/conferir_conteudo.py` deixou de proibir "formado" e "graduated", passou a exigir a data de conclusão nas 4 páginas e acusa os textos de curso em andamento se eles voltarem.
**Versão dos arquivos:** `ihm-pt.js` e `ihm-en.js` em `?v=31`; os outros continuam como estavam.

## 34. APE-708 nos projetos, ainda sem números (25/12/2026)

**Motivo:** incluí o site de captação de leads que fiz como freela para um corretor de imóveis de São Paulo. O site está no ar em https://ape708.com.br, o que comprova o trabalho, mas não o resultado. Por isso o texto diz apenas que as páginas foram feitas **para** captar leads, sem falar em resultado. Os números entram quando houver medição real.
**Autorização:** tenho autorização do corretor e da incorporadora para mostrar capturas de tela. Os nomes dos dois ficam fora do texto e das imagens. O código é privado, por isso não há link para ele.
**Onde entrou:** cartão na tela 02 (IHM) e na versão simples, em português e inglês, e tela 02.2 de detalhes, só na IHM. A Doces da Jaci continua na 02.1.
**Fonte dos fatos:** a base de conhecimento do projeto (16/12/2026) e o site no ar, conferido em 25/12/2026 (versão 0.14.0). A base falava em cinco landing pages; o site tem hoje 9, além da página inicial e da política de privacidade, e é esse o número que uso. Deixei de fora as contagens antigas de requisitos, decisões e imagens.
**Imagens** (`assets/img/projetos/`, 1200 x 630): `ap708-landing.jpg` é a capa de uma landing no computador e `ap708-celular.jpg` reúne três telas no celular. Capturei as duas do site no ar, com o envio ao Google Apps Script bloqueado, para não gravar nem contar nada na planilha. Deixei em branco o topo das landings, sem os logos da incorporadora e do Minha Casa Minha Vida, porque quero mostrar só o meu trabalho profissional. Também tirei das imagens o nome da incorporadora, que vinha escrito abaixo do título, e o selo da Prefeitura sobre a foto. Mantive o nome do empreendimento e a foto do prédio, para a página continuar reconhecível. O site publicado do cliente não mudou.
**Indicador:** "projetos no ar" passou de 2 para 3.
**Layout:** com 4 cartões, os projetos voltaram para 2 colunas (IHM e versão simples).
**Proteção:** o `tools/conferir_conteudo.py` passou a exigir o endereço do site e o número de landing pages nas 4 páginas, e a acusar os nomes do cliente e da incorporadora se aparecerem no texto.
**Versão dos arquivos:** `ihm.css`, `ihm-pt.js`, `ihm-en.js` e `style.css` em `?v=32`.

## 35. Doces da Jaci atualizada para a versão 1.4.2 (28/12/2026)

**Motivo:** o texto tinha parado na versão 1.2.5 e parte dele deixou de ser verdade: o site passou a ter o JavaScript do contador de visitas (a CSP já não tem `script-src 'none'`), os testes passaram de 21 para 35 de unidade e 12 de navegador, o logo mudou e o trabalho continua.
**Conferência:** os fatos vêm da base de conhecimento de 28/12/2026 e do repositório `klebber1/doces-da-jaci` (commit `c5cfdf2`). Rodei os 35 testes de unidade e os 12 de navegador, e todos passaram. A planilha com Apps Script vem da base, porque o script não está no repositório.
**Nota de segurança:** rodei o MDN HTTP Observatory de novo em 28/12/2026, já com o contador no ar: A+, 130/100, 12 de 12.
**Período:** o freela começou em novembro de 2026, e o texto diz "desde novembro de 2026", sem data final.
**Imagens:** `doces-da-jaci-site-v2.jpg` é o topo do site 1.4.2, sem preços; `doces-da-jaci-logo-v2.jpg` é a imagem de compartilhamento. Os nomes mudaram para o cache de 7 dias não mostrar o logo antigo. As duas anteriores saíram do repositório.
**O que ficou de fora:** preços, folheto e banner (mostram valores), números de visitas (o contador começou em 28/12) e o manual da proprietária, que saiu do repositório público. O cartão continua com o nome "Doces da Jaci".
**Versão dos arquivos:** `ihm-pt.js` e `ihm-en.js` em `?v=33`; os outros continuam como estavam.

## 36. Eletricista industrial na tela inicial (28/12/2026)

**Motivo:** a linha abaixo dos indicadores citava só o desenvolvimento e o freela. Acrescentei o meu ofício, eletricista industrial. O cargo (Técnico em Elétrica) já aparece na linha de cima, e a formação (Técnico em Eletrônica) não entra nesta frase.
**Frase:** "Desenvolvedor e freelancer · Mogi Mirim, SP" virou "Desenvolvedor, freelancer e eletricista industrial · Mogi Mirim, SP". Em inglês, "Developer, freelancer and industrial electrician · Mogi Mirim, Brazil".
**Sobrenome no celular:** o fim de "Neves" aparecia cortado em telas de 390 e 430 px. A fonte do sobrenome passou de `min(1em, 12.6cqi)` para `min(1em, 11.2cqi)`, o que o mantém dentro da largura do título. No computador, a regra própria (11.8cqi) não mudou.
**Versão dos arquivos:** `ihm-pt.js` e `ihm-en.js` em `?v=34` e `ihm.css` em `?v=33`; os outros continuam como estavam.
