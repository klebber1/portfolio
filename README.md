# Portfólio · Kleber Franzotti das Neves

Site pessoal de portfólio, feito com HTML, CSS e JavaScript puros, sem framework e sem etapa de build.
A página principal imita uma **IHM industrial** (Interface Homem-Máquina): uma tela de tubo com botões físicos, num galpão escuro com faíscas de solda. Cada botão abre uma "tela" com uma parte do portfólio.

- **No ar:** https://kleberfranzotti.com (português) · https://kleberfranzotti.com/en/ (inglês)
- **Versão simples, em lista:** `/simples/` e `/en/simples/` (para quem prefere ler sem a IHM, ou está sem JavaScript)

> **In English:** personal portfolio of Kleber Franzotti das Neves, web developer. Plain HTML/CSS/JS, no build step, hosted as a Render static site at https://kleberfranzotti.com. The home page is an interactive HMI (industrial control screen); a plain list version lives at `/en/simples/`.

## Por que uma IHM

Antes de programar, trabalhei com elétrica, eletrônica e chão de fábrica (painéis, comandos, tornos CNC). Uma IHM é o tipo de tela que eu uso no trabalho para operar máquinas. O site usa essa linguagem para mostrar as duas coisas de uma vez: o desenvolvedor web e a base técnica que vem antes dele.

## O que a IHM tem

| Comando | O que faz |
|---|---|
| Teclas de tela (0 a 7) | Início, Sobre, Projetos, Em campo, Histórico, Habilidades, Manual, Contato |
| Toque na tela | Os botões dentro da tela também navegam |
| Projetos → "detalhes" | Abre a tela 02.1 com os detalhes do Spin Educação (sem tecla própria; "◂ projetos" volta) |
| Chave seletora | Troca entre português e inglês |
| Potenciômetro | Tamanho do texto: 90%, 100% ou 115% |
| Botão de emergência | Abre direto o contato (toca uma sirene curta) |
| Reabastecer café | O café da tela inicial desce sozinho; em 25% acende o alarme amarelo e em 10% o vermelho (3 bips uma vez só). O botão enche de novo |
| Botão SOM (rodapé do monitor) | Liga e desliga os sons (gerados pelo navegador, sem arquivo de áudio). A escolha fica guardada |
| Segurar o relógio 10 s | Abre a configuração escondida |
| ⊖ afastar / ⊕ aproximar | No computador, mostra o painel de perto ou o galpão inteiro |

Teclado: `0` a `7` trocam de tela, `Esc` volta ao início, qualquer tecla pula a animação de partida. Setas, PageUp/PageDown, Home/End rolam a tela.

**Abertura:** na primeira visita da aba aparece o portão com nome, cargo e o botão ENTRAR; depois o painel vem para a frente e liga (partida curta, 4 linhas). Quem volta na mesma aba vê só a partida. Quem troca de idioma pela chave não vê nem a partida. Com "reduzir movimento" no sistema, nada disso: abre direto na tela inicial.

**Endereços de teste:** `?abertura` mostra o portão de novo (ex.: `kleberfranzotti.com/?abertura`); `?cafe-rapido` começa o café em 15%, para ver o alarme em segundos.

## Tecnologias e decisões

- **HTML, CSS e JavaScript puros.** Um portfólio estático não precisa de framework; sem dependências, não há nada para atualizar nem quebrar. O único passo "gerado" é a moldura da IHM, montada por um script Python (`tools/gen_ihm.py`) para que as versões PT e EN não fiquem diferentes uma da outra.
- **Render Static Site** (plano grátis), configurado por `render.yaml` (Blueprint). Cada push na `main` publica o site.
- **Dois idiomas** em pastas separadas (`/` e `/en/`), com `hreflang` nas páginas.
- **Fontes:** Space Grotesk (títulos), IBM Plex Sans (texto) e IBM Plex Mono (detalhes técnicos), servidas pelo próprio site (`assets/fonts/`, declaradas em `assets/css/fontes.css`). Licença SIL Open Font License 1.1, textos em `assets/fonts/LICENCA-*.txt`.
- **Imagens de fundo geradas por IA** (Microsoft Designer no computador, Gemini no celular), com ajustes de recorte. As fotos de trabalho em `assets/img/trabalhos/` são reais, de serviços que eu fiz.

## Segurança

O `render.yaml` envia estes cabeçalhos em todas as páginas:

- `Content-Security-Policy` sem `'unsafe-inline'`: só roda script, estilo e fonte vindos de arquivos do próprio site. Por isso **não existe `<script>` nem `style=""` dentro dos HTML**; o que o JavaScript precisa ajustar (posição, largura) é feito pelo CSSOM.
  A única exceção é o bloco `<script type="application/ld+json">` das páginas da IHM: são dados para buscadores (JSON-LD, ficha de "Pessoa"), não código. O navegador não executa, e a CSP não precisa liberar.
- `connect-src 'none'` e `form-action 'none'`: o site não faz requisições nem envia formulários.
- `frame-ancestors 'none'`: ninguém pode colocar o site dentro de um iframe.
- `Strict-Transport-Security` (HSTS, 1 ano): o navegador só abre o site por `https://`.
- `X-Frame-Options: DENY` (versão antiga do `frame-ancestors`) e `Cross-Origin-Opener-Policy: same-origin`.
- `X-Content-Type-Options`, `Referrer-Policy` e `Permissions-Policy` (câmera, microfone, localização, pagamento e USB desligados).

Explicação de cada item, cuidados com contas, domínio e e-mail, e a lista de testes: [`docs/seguranca.md`](docs/seguranca.md).

Privacidade: o site não usa cookies, formulário, analytics nem rastreamento, e não carrega nada de outro site (nem fontes). O navegador guarda só duas escolhas, sem dado pessoal: se o visitante já passou pelo portão nesta aba (`sessionStorage`) e se o som está ligado (`localStorage`).

## Acessibilidade

- Quem tem "reduzir movimento" ligado no sistema não vê a animação de partida nem as faíscas (o canvas das faíscas nem começa).
- Os controles da IHM são botões de verdade, com `aria-label`, e funcionam pelo teclado. As duas colunas de teclas têm nomes diferentes ("Telas 0 a 3" e "Telas 4 a 7").
- A área da tela recebe foco pelo Tab e rola com as setas, mesmo numa tela sem links.
- Os sons começam ligados, mas nenhum navegador toca som antes do primeiro clique. O botão SOM desliga tudo, e a escolha fica guardada. O alarme do café bipa uma vez só.
- No celular e no tablet, a dica sobre teclado ("teclas 0 a 7") não aparece.
- Leitor de tela: ao trocar de tela, ele fala só o título da tela nova (aviso invisível `#anuncio`, com `aria-live`). A área da tela em si não tem `aria-live`, para o leitor não ficar falando o nível do café a cada 2,5 s.
- Sem JavaScript, a página mostra um aviso com link para a versão simples.
- A versão simples (`/simples/`) tem todo o conteúdo em texto corrido.

**Buscadores:** o texto das telas da IHM vem do JavaScript (`ihm-pt.js`, `ihm-en.js`), não do HTML. O Google executa JavaScript e costuma ler; outros robôs podem não ler. Por isso a versão simples (todo o conteúdo em HTML, no `sitemap.xml`) e o JSON-LD no `<head>` da IHM (gerado por `tools/gen_ihm.py`).

Testado em 11 larguras de tela, de 320 px a 2560 px, sem rolagem lateral. Em 02/12/2026 o axe-core (teste automático de acessibilidade, WCAG 2.1 A e AA) não achou erros nas 4 páginas, no computador e no celular. Ainda não foi testado com leitor de tela de verdade (NVDA, TalkBack). Não há testes automatizados no repositório; o único verificador é `tools/conferir_conteudo.py` (ver "Como editar").

## Estrutura

```
index.html                IHM em português (gerada por tools/gen_ihm.py)
en/index.html             IHM em inglês (gerada por tools/gen_ihm.py)
simples/index.html        versão simples em português
en/simples/index.html     versão simples em inglês
assets/css/ihm.css        estilos da IHM
assets/css/style.css      estilos da versão simples
assets/css/fontes.css     declara as 3 fontes (arquivos em assets/fonts/)
assets/fonts/             fontes .woff2 e as licenças (SIL OFL 1.1)
assets/js/entrada.js      decide, antes de a página aparecer, se mostra a abertura (portão)
assets/js/ihm.js          lógica da IHM: telas, botões, abertura, partida, cena e faíscas
assets/js/som.js          sons da IHM (Web Audio, sem arquivos de áudio) e botão de som
assets/js/ihm-pt.js       textos das telas em português
assets/js/ihm-en.js       textos das telas em inglês
assets/js/main.js         versão simples: animação do topo, menu, fotos, copiar e-mail
assets/img/fundo/         fundo do galpão (computador e celular)
assets/img/trabalhos/     fotos de trabalho
tools/gen_ihm.py          gera os dois index.html da IHM (inclui o JSON-LD do <head>)
tools/conferir_conteudo.py confere se números, links e regras batem nas 4 páginas
tools/gen_texturas.py     gera as texturas SVG (sujeira da chapa e do vidro, engrenagem do portão)
tools/og/cartao.html      molde da imagem de prévia do link (não é página do site)
tools/og/gerar.js         fotografa o molde e gera assets/img/og/og-pt.jpg e og-en.jpg
assets/img/og/            imagens de prévia do link (1200 x 630)
render.yaml               configuração do Render e cabeçalhos de segurança
robots.txt                avisa aos buscadores que podem ler o site e onde está o sitemap
sitemap.xml               lista das 4 páginas (PT, EN e as versões simples) para os buscadores
docs/decisoes.md          registro das decisões do projeto
```

## Como rodar no computador

Não precisa instalar nada além de um servidor estático. Na raiz do repositório:

```
npx serve .
```

ou abra a pasta no VS Code e use a extensão Live Server.
Abrir o `index.html` direto pelo explorador de arquivos também funciona, mas sem os cabeçalhos de segurança, que só o Render envia.

## Como editar

- **Texto das telas da IHM:** `assets/js/ihm-pt.js` e `assets/js/ihm-en.js`. Mude os dois.
- **Antes de cada commit que mexe em texto:** rode `python3 tools/conferir_conteudo.py`. O mesmo conteúdo está em 4 arquivos (IHM e simples, PT e EN); o script avisa se um número, link ou regra (ex.: nunca "júnior" no cargo) ficou diferente em algum deles. Ele só lê, não muda nada.
- **Moldura da IHM** (botões, rótulos, títulos da página): edite `tools/gen_ihm.py` e rode `python3 tools/gen_ihm.py` na raiz. Não edite os `index.html` da IHM à mão, porque o script sobrescreve.
- **Versão simples:** direto em `simples/index.html` e `en/simples/index.html`.
- **Fotos novas:** em `assets/img/trabalhos/`, com no máximo 1000 px no lado maior.
- **Prévia do link** (o cartão que aparece ao colar o link no WhatsApp, LinkedIn etc.): título e descrição ficam em `tools/gen_ihm.py` (`title`, `ogd`) e no `<head>` das páginas simples. A imagem vem de `tools/og/cartao.html`; para gerar de novo, rode `node tools/og/gerar.js` (precisa do pacote `playwright`) e aumente o `?v=` do `og:image`. LinkedIn e WhatsApp guardam a prévia antiga por um tempo; no LinkedIn dá para forçar pelo Post Inspector (https://www.linkedin.com/post-inspector/).
- **Cache:** o Render guarda os arquivos de `/assets/` no navegador por 7 dias. Ao mudar qualquer CSS ou JS, aumente o número em `?v=N` nos links (em `tools/gen_ihm.py` e nas duas páginas simples), senão quem já visitou continua vendo a versão antiga.
- **sitemap.xml:** ao publicar mudança de conteúdo, atualize a data em `<lastmod>` das páginas que mudaram.

## Como publicar

O site já está ligado ao Render: cada push na `main` publica sozinho.

**Domínio:** `kleberfranzotti.com` (registrado na Hostinger). O DNS da Hostinger aponta para o Render: registro `A` de `@` para `216.24.57.1` e `CNAME` de `www` para `kleber-franzotti.onrender.com`. O endereço oficial é **sem www**; o `www` só redireciona para ele. Se o domínio mudar, troque `SITE` em `tools/gen_ihm.py` (e rode o script), o `<head>` das duas páginas simples, o `robots.txt`, o `sitemap.xml` e o `tools/og/cartao.html` (depois rode `node tools/og/gerar.js`).
Para montar do zero em outra conta: no Render, **New → Blueprint**, escolha este repositório e o `render.yaml` cria o site.

## Limitações conhecidas

- No celular, a imagem vertical do fundo tem o braço do robô cortado na própria borda da imagem. Só uma nova imagem resolve.
- Só o Spin tem tela de detalhes. O código dele não é público (é da empresa), então a tela mostra o site no ar e os fatos, sem link de código.
- A tela de detalhes do Spin existe só na IHM; a versão simples mostra o Spin num cartão resumido.
- Os atalhos `0` a `7` funcionam sem Ctrl/Alt e não podem ser desligados. A WCAG (critério 2.1.4) pede que possam. O risco é baixo, porque os leitores de tela costumam capturar as teclas antes; ficou assim de propósito (decisão 27).
- O endereço antigo `kleber-franzotti.onrender.com` continua abrindo o site. O `canonical` avisa os buscadores de que o oficial é `kleberfranzotti.com`.

## Contato

- LinkedIn: https://www.linkedin.com/in/kleber-franzotti-das-neves-122060149
- GitHub: https://github.com/klebber1
- E-mail: está no site, na tela Contato.
teste
