# Portfólio · Kleber Franzotti

Site pessoal em HTML, CSS e JavaScript puros, em português (`/`) e inglês (`/en/`).
Requisitos completos no documento "Portfólio Kleber: conteúdo e requisitos".

## Estrutura

```
index.html            página em português
en/index.html         página em inglês
assets/css/style.css  todos os estilos (cores no bloco :root)
assets/js/main.js     animação do topo, menu, fotos, botões de copiar
assets/img/           favicon e fotos de trabalho (já otimizadas)
render.yaml           configuração do Render (site estático + cabeçalhos de segurança)
```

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
