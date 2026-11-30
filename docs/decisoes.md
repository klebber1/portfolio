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
**Cuidados:** as condições ideais não citam trabalhar sozinho nem à noite, a pedido do Kleber. No histórico de versões, ADS aparece como "concluindo", porque o curso ainda não terminou.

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
