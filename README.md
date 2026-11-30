# Portfólio · Kleber Franzotti das Neves

Site pessoal em HTML, CSS e JavaScript puros, em português (`/`) e inglês (`/en/`).
A página principal é uma IHM (tela de tubo num galpão). Há também uma versão simples, em lista (`/simples/` e `/en/simples/`).
Requisitos completos no documento "Portfólio Kleber: conteúdo e requisitos".

## Estrutura

```
index.html                IHM em português (gerada por tools/gen_ihm.py)
en/index.html             IHM em inglês (gerada por tools/gen_ihm.py)
simples/index.html        versão simples em português
en/simples/index.html     versão simples em inglês
assets/css/ihm.css        estilos da IHM
assets/css/style.css      estilos da versão simples
assets/js/ihm.js          lógica da IHM (telas, botões, cena e faíscas)
assets/js/ihm-pt.js       textos da IHM em português
assets/js/ihm-en.js       textos da IHM em inglês
assets/js/main.js         versão simples: animação do topo, menu, fotos, copiar
assets/img/fundo/         fundo do galpão (computador e celular, geradas por IA)
assets/img/trabalhos/     fotos de trabalho
render.yaml               configuração do Render (site estático + cabeçalhos de segurança)
```

Para mudar a moldura da IHM (botões, rótulos), edite `tools/gen_ihm.py` e rode `python3 tools/gen_ihm.py` na raiz.
Para mudar o texto das telas, edite `assets/js/ihm-pt.js` e `assets/js/ihm-en.js`.

## Como ver no computador

Abra a pasta no VS Code e use a extensão Live Server, ou rode:

```
npx serve .
```

## Como publicar no Render (uma vez)

1. Crie um repositório no GitHub (ex.: `portfolio`) e envie estes arquivos.
2. No Render: **New → Blueprint**, escolha o repositório. O `render.yaml` cria o site sozinho.
3. Cada push na `main` atualiza o site.

## Como editar

- Textos: direto no `index.html` (PT) e `en/index.html` (EN). Mude os dois.
- Cores: bloco `:root` no começo do `style.css`.
- Fotos novas: coloque em `assets/img/trabalhos/` com no máximo 1000 px no lado maior.
- Nada de `<script>` ou `style=""` dentro do HTML: a política de segurança bloqueia (RNF-SEG-01).
