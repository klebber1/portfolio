# Portfólio · Kleber Franzotti das Neves

Site pessoal de portfólio, feito com HTML, CSS e JavaScript puros, sem framework e sem etapa de build.
A página principal imita uma **IHM industrial** (Interface Homem-Máquina): uma tela de tubo com botões físicos, montada num galpão escuro com faíscas de solda. Cada botão abre uma "tela" com uma parte do portfólio.

- **No ar:** https://kleberfranzotti.com (português) · https://kleberfranzotti.com/en/ (inglês)
- **Versão simples, em lista:** https://kleberfranzotti.com/simples/ e `/en/simples/`, para quem prefere ler sem a IHM ou está sem JavaScript

> **In English:** personal portfolio of Kleber Franzotti das Neves, web developer. Plain HTML/CSS/JS, no build step, hosted as a Render static site at https://kleberfranzotti.com. The home page is an interactive HMI (industrial control screen); a plain list version lives at `/en/simples/`.

## Por que uma IHM

Antes de programar, trabalhei com elétrica, eletrônica e chão de fábrica (painéis, comandos, tornos CNC). Uma IHM é o tipo de tela que eu uso no trabalho para operar máquinas. O site usa essa linguagem para mostrar as duas coisas de uma vez: o desenvolvedor web e a base técnica que vem antes dele.

## O que tem no site

| Tela | Conteúdo |
|---|---|
| 00 · Início | Nome, cargo, indicadores (projetos no ar, testes do Spin, em campo desde 2007, nível de café) e atalhos para as outras telas |
| 01 · Sobre | Quem eu sou, formação e o que procuro (vaga de desenvolvedor e freela) |
| 02 · Projetos | Spin Educação (com tela 02.1 de detalhes), Doces da Jaci (com tela 02.2 de detalhes), Doca segura NR-12 e este portfólio |
| 03 · Em campo | Trabalhos de elétrica com fotos reais: iluminação do galpão e painéis de iluminação externa |
| 04 · Histórico | Linha do tempo profissional e de estudos |
| 05 · Habilidades | Tecnologias web, dados e elétrica |
| 06 · Manual | "Manual de instruções" do operador, com humor |
| 07 · Contato | E-mail, LinkedIn e GitHub |

A versão simples tem o mesmo conteúdo numa página comum, com rolagem. As telas de detalhes do Spin e da Doces da Jaci existem só na IHM.

## Como a IHM funciona

| Comando | O que faz |
|---|---|
| Teclas da moldura (0 a 7) | Trocam de tela |
| Botões dentro da tela | Também navegam; "◂ início" volta para a tela inicial |
| Chave seletora | Troca entre português e inglês |
| Potenciômetro | Tamanho do texto: 90%, 100% ou 115% |
| Botão de emergência | Abre a tela "Precisa de mim agora?", com o contato (toca uma sirene curta) |
| Reabastecer café | O café da tela inicial desce sozinho; em 25% acende o alarme amarelo e em 10% o vermelho (3 bips, uma vez só). O botão enche de novo |
| Botão SOM (rodapé do monitor) | Liga e desliga os sons. A escolha fica guardada no navegador |
| Segurar o relógio 10 s | Abre uma configuração escondida |
| ⊖ afastar / ⊕ aproximar | No computador, mostra o painel de perto ou o galpão inteiro |

**Teclado:** `0` a `7` trocam de tela, `Esc` volta ao início, qualquer tecla pula a animação de partida. Setas, PageUp/PageDown e Home/End rolam a tela.

**Abertura:** na primeira visita da aba aparece um portão só com a placa "GALPÃO KF · PORTÃO 01" e o botão ENTRAR. Depois do clique, o portão abre, o painel vem para a frente e liga (partida curta, de 4 linhas).
- Quem volta na mesma aba vê só a partida.
- Quem troca de idioma pela chave não vê nem a partida.
- Com "reduzir movimento" ligado no sistema, não há abertura nem partida: abre direto na tela inicial.

**Endereços de teste:**
- `?abertura` mostra o portão de novo (ex.: `kleberfranzotti.com/?abertura`).
- `?cafe-rapido` começa o café em 15%, para ver o alarme em segundos.

## Tecnologias

- **HTML, CSS e JavaScript puros.** Um portfólio estático não precisa de framework. Sem dependências, não há nada para atualizar nem quebrar.
- **Moldura gerada por script:** a moldura da IHM é montada por `tools/gen_ihm.py` (Python 3), para que as versões PT e EN tenham sempre os mesmos botões. O texto das telas fica em `assets/js/ihm-pt.js` e `assets/js/ihm-en.js`.
- **Sons:** gerados na hora pelo navegador (Web Audio API, `assets/js/som.js`). Não há nenhum arquivo de áudio.
- **Faíscas:** desenhadas num `<canvas>` (`assets/js/ihm.js`, seção 10).
- **Fontes:** Space Grotesk (títulos), IBM Plex Sans (texto) e IBM Plex Mono (detalhes técnicos). São servidas pelo próprio site (`assets/fonts/`, declaradas em `assets/css/fontes.css`), com licença SIL Open Font License 1.1 (textos em `assets/fonts/LICENCA-*.txt`).
- **Imagens:** o fundo do galpão foi gerado por IA (Microsoft Designer no computador, Gemini no celular), com ajustes de recorte. As 11 fotos em `assets/img/trabalhos/` são reais, de serviços que eu fiz.
- **Hospedagem:** Render Static Site (plano grátis), configurado por `render.yaml`. Cada push na `main` publica o site.
- **Dois idiomas** em pastas separadas (`/` e `/en/`), ligados por `hreflang`.

## Segurança e privacidade

O `render.yaml` envia estes cabeçalhos em todas as páginas. Em 02/12/2026 o https://securityheaders.com deu nota **A+**.

- `Content-Security-Policy` sem `'unsafe-inline'`: script, estilo e fonte só podem vir de arquivos do próprio site. Por isso **não existe código nem `style=""` dentro dos HTML**; o que o JavaScript precisa ajustar (posição, largura) é feito pelo CSSOM.
  A única exceção é o bloco `<script type="application/ld+json">` das páginas da IHM. Ele traz dados para buscadores (JSON-LD), não código: o navegador não executa, e a CSP não precisa liberar.
- `connect-src 'none'` e `form-action 'none'`: o site não faz requisições nem envia formulários.
- `frame-ancestors 'none'` e `X-Frame-Options: DENY`: ninguém pode colocar o site dentro de um iframe.
- `Strict-Transport-Security` (HSTS, 1 ano): o navegador só abre o site por `https://`.
- `Cross-Origin-Opener-Policy`, `X-Content-Type-Options`, `Referrer-Policy` e `Permissions-Policy` (câmera, microfone, localização, pagamento e USB desligados).

**Privacidade:** o site não usa cookies, formulário, analytics nem rastreamento, e não carrega nada de outro site (nem fontes). O navegador guarda só duas escolhas, sem dado pessoal:
- se o visitante já passou pelo portão nesta aba (`sessionStorage`);
- se o som está ligado (`localStorage`).

Explicação de cada cabeçalho, cuidados com as contas (GitHub, Render, Hostinger, e-mail) e a lista de testes: [`docs/seguranca.md`](docs/seguranca.md).

## Acessibilidade

- Os controles da IHM são botões de verdade, com `aria-label`, e funcionam pelo teclado. As duas colunas de teclas têm nomes diferentes ("Telas 0 a 3" e "Telas 4 a 7").
- **Leitor de tela:** ao trocar de tela, ele fala só o título da tela nova (aviso invisível `#anuncio`, com `aria-live`). A área da tela em si não tem `aria-live`, para o leitor não ficar falando o nível do café a cada 2,5 s.
- A área da tela recebe foco pelo Tab e rola com as setas, mesmo numa tela sem links.
- Com "reduzir movimento" ligado no sistema, não há abertura, partida nem faíscas (o canvas nem começa).
- Os sons começam ligados, mas nenhum navegador toca som antes do primeiro clique. O botão SOM desliga tudo.
- No celular e no tablet, a dica sobre teclado ("teclas 0 a 7") não aparece.
- Sem JavaScript, a página mostra um aviso com link para a versão simples.

**Testado:**
- 11 larguras de tela, de 320 px a 2560 px, sem rolagem lateral (30/11/2026).
- axe-core (teste automático, WCAG 2.1 A e AA) sem erros nas 4 páginas, no computador e no celular (02/12/2026).
- **Ainda não testado** com leitor de tela de verdade (NVDA, TalkBack).

## Buscadores (SEO)

O texto das telas da IHM vem do JavaScript, não do HTML. O Google executa JavaScript e costuma ler, mas outros robôs (prévia do LinkedIn, parte do Bing, robôs de IA) podem não ler. Por isso:

- **Versão simples:** tem todo o conteúdo em HTML e está no `sitemap.xml`.
- **JSON-LD:** as páginas da IHM trazem no `<head>` uma ficha de "Pessoa" (schema.org): nome, cargo, cidade, áreas que conhece e perfis do LinkedIn e do GitHub. Ela é gerada pela função `jsonld()` do `tools/gen_ihm.py`. Ficam de fora, de propósito, o e-mail, a formação ainda não concluída e foto.
- **Outros cuidados:** `canonical` em todas as páginas, `hreflang` (pt-BR, en e x-default), `sitemap.xml` com `<lastmod>`, `robots.txt` e prévia de link (Open Graph) com imagem 1200 × 630.

## Estrutura

```
index.html                  IHM em português (gerada por tools/gen_ihm.py)
en/index.html               IHM em inglês (gerada por tools/gen_ihm.py)
simples/index.html          versão simples em português
en/simples/index.html       versão simples em inglês

assets/css/ihm.css          estilos da IHM
assets/css/style.css        estilos da versão simples
assets/css/fontes.css       declara as 3 fontes
assets/fonts/               fontes .woff2 e as licenças (SIL OFL 1.1)

assets/js/entrada.js        decide, antes de a página aparecer, se mostra a abertura (portão)
assets/js/ihm.js            lógica da IHM: telas, botões, café, abertura, partida, cena e faíscas
assets/js/som.js            sons da IHM (Web Audio) e botão de som
assets/js/ihm-pt.js         textos das telas em português
assets/js/ihm-en.js         textos das telas em inglês
assets/js/main.js           versão simples: animação do topo, menu, fotos, copiar e-mail

assets/img/fundo/           fundo do galpão (computador e celular)
assets/img/trabalhos/       fotos de trabalho
assets/img/og/              imagens de prévia do link (1200 x 630)
assets/img/*.svg            favicon, engrenagem do portão e texturas de sujeira

tools/gen_ihm.py            gera os dois index.html da IHM (inclui o JSON-LD)
tools/conferir_conteudo.py  confere se números, links e regras batem nas 4 páginas
tools/gen_texturas.py       gera as texturas SVG (sujeira da chapa e do vidro, engrenagem)
tools/og/cartao.html        molde da imagem de prévia do link (não é página do site)
tools/og/gerar.js           fotografa o molde e gera as imagens de assets/img/og/

docs/decisoes.md            registro das decisões do projeto, numeradas e com data
docs/seguranca.md           cabeçalhos, cuidados com contas e lista de testes de segurança

render.yaml                 configuração do Render e cabeçalhos de segurança
robots.txt                  libera o site para os buscadores e aponta o sitemap
sitemap.xml                 as 4 páginas, com idiomas e data da última mudança
```

## Como rodar no computador

Basta um servidor estático. Na raiz do repositório:

```
npx serve .
```

Ou abra a pasta no VS Code e use a extensão Live Server.
Abrir o `index.html` direto pelo explorador de arquivos também funciona, mas sem os cabeçalhos de segurança, que só o Render envia.

## Como editar

| O que mudar | Onde |
|---|---|
| Texto das telas da IHM | `assets/js/ihm-pt.js` **e** `assets/js/ihm-en.js` (mude os dois) |
| Moldura da IHM (botões, rótulos, título da página, portão, JSON-LD) | `tools/gen_ihm.py`, depois rode `python3 tools/gen_ihm.py`. Não edite os `index.html` da IHM à mão: o script sobrescreve |
| Versão simples | Direto em `simples/index.html` e `en/simples/index.html` |
| Fotos novas | `assets/img/trabalhos/`, com no máximo 1000 px no lado maior e sem dados de GPS (ver `docs/seguranca.md`) |
| Prévia do link (WhatsApp, LinkedIn) | Título e descrição em `tools/gen_ihm.py` (`title`, `ogd`) e no `<head>` das páginas simples. Imagem: `tools/og/cartao.html`, depois `node tools/og/gerar.js` (precisa do pacote `playwright`) e aumente o `?v=` do `og:image`. O LinkedIn guarda a prévia antiga por um tempo; dá para forçar pelo Post Inspector (https://www.linkedin.com/post-inspector/) |

**Antes de cada commit:**
1. Mexeu em texto? Rode `python3 tools/conferir_conteudo.py`. O mesmo conteúdo está em 4 arquivos (IHM e simples, PT e EN). O script avisa se um número, link ou regra (ex.: nunca "júnior" no cargo) ficou diferente em algum deles. Ele só lê, não muda nada.
2. Mexeu em CSS ou JS? Aumente o `?v=N` do arquivo nos links (em `tools/gen_ihm.py` e nas duas páginas simples) e rode o `gen_ihm.py`. O Render guarda os arquivos de `/assets/` no navegador por 7 dias; sem isso, quem já visitou continua vendo a versão antiga.
3. Mudou conteúdo? Atualize a data em `<lastmod>` no `sitemap.xml`.
4. Decisão nova? Registre em `docs/decisoes.md`.

## Como publicar

O site está ligado ao Render: cada push na `main` publica sozinho.

**Domínio:** `kleberfranzotti.com`, registrado na Hostinger. O DNS aponta para o Render: registro `A` de `@` para `216.24.57.1` e `CNAME` de `www` para `kleber-franzotti.onrender.com`. O endereço oficial é **sem www**; o `www` redireciona para ele.
Se o domínio mudar: troque `SITE` em `tools/gen_ihm.py` (e rode o script), o `<head>` das duas páginas simples, o `robots.txt`, o `sitemap.xml` e o `tools/og/cartao.html` (depois rode `node tools/og/gerar.js`).

**Montar do zero em outra conta:** no Render, **New → Blueprint**, escolha este repositório, e o `render.yaml` cria o site.

**Depois de publicar, confira:**
- https://securityheaders.com com `https://kleberfranzotti.com` (deve dar A+);
- https://search.google.com/test/rich-results com o mesmo endereço (deve mostrar uma "Person" sem erros);
- o site aberto com o F12, aba Console, sem erro de "Content Security Policy".

## Limitações conhecidas

- No celular, a imagem vertical do fundo tem o braço do robô cortado na própria borda da imagem. Só uma imagem nova resolve.
- O código do Spin não é público (é da empresa), então a tela do Spin mostra o site no ar e os fatos, sem link de código.
- As telas de detalhes do Spin e da Doces da Jaci existem só na IHM; a versão simples mostra os dois em cartões resumidos.
- Os atalhos `0` a `7` funcionam sem Ctrl/Alt e não podem ser desligados. A WCAG (critério 2.1.4) pede que possam. O risco é baixo, porque os leitores de tela costumam capturar as teclas antes; ficou assim de propósito (decisão 27).
- O endereço antigo `kleber-franzotti.onrender.com` continua abrindo o site. O `canonical` avisa os buscadores de que o oficial é `kleberfranzotti.com`.
- Não há testes automatizados do site no repositório. O único verificador é o `tools/conferir_conteudo.py`, que confere o texto.

## Contato

- LinkedIn: https://www.linkedin.com/in/kleber-franzotti-das-neves-122060149
- GitHub: https://github.com/klebber1
- E-mail: está no site, na tela Contato.
