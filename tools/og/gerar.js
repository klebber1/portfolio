/*
  Portfólio Kleber Franzotti das Neves · gera as imagens de prévia do link (Open Graph)

  Fotografa tools/og/cartao.html em 1200 x 630 (tamanho recomendado por
  Facebook, LinkedIn, WhatsApp e X) e salva em assets/img/og/:
    og-pt.jpg  (página em português)
    og-en.jpg  (página em inglês)

  Como usar (na raiz do repositório; precisa do Node e do pacote playwright):
      node tools/og/gerar.js

  Só precisa rodar de novo se mudar o cartao.html (nome, cargo, cores).
  Ao trocar a imagem, aumente o "?v=" do og:image no gen_ihm.py e nas
  páginas simples: LinkedIn e WhatsApp guardam a prévia antiga por dias.
*/
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const raiz = path.resolve(__dirname, '..', '..');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const lang of ['pt', 'en']) {
    await page.goto('file://' + path.join(__dirname, 'cartao.html') + '?lang=' + lang);
    await page.evaluate(() => document.fonts.ready);           // espera as fontes do Google carregarem
    await page.screenshot({
      path: path.join(raiz, 'assets', 'img', 'og', 'og-' + lang + '.jpg'),
      type: 'jpeg', quality: 86
    });
    console.log('ok', 'assets/img/og/og-' + lang + '.jpg');
  }
  await browser.close();
})();
