# =====================================================================
# Portfólio Kleber Franzotti das Neves · gerador da IHM
#
# Gera index.html (português) e en/index.html (inglês) a partir de um
# único modelo (TPL), para que as duas versões tenham sempre os mesmos
# botões e a mesma estrutura. Só muda o texto, que vem do dicionário L.
#
# Como usar (na raiz do repositório):
#     python3 tools/gen_ihm.py
#
# Não edite os index.html da IHM à mão: este script sobrescreve os dois.
# O texto de dentro das telas NÃO fica aqui: fica em assets/js/ihm-pt.js
# e assets/js/ihm-en.js. Aqui fica só a moldura (painel, botões, rótulos).
#
# Cache: ao mudar ihm.css ou algum .js, aumente o número em "?v=" nos
# links do TPL (e nas páginas simples), senão o navegador de quem já
# visitou continua usando o arquivo antigo por até 7 dias (render.yaml).
# =====================================================================
import sys
import json

# ---------------------------------------------------------------------
# SITE: endereço oficial do site (domínio próprio, sem www e sem barra
# no fim). Usado no canonical, no og:url, no og:image e no hreflang.
# Esses campos precisam de endereço completo: os robôs do Google, do
# LinkedIn e do WhatsApp não entendem caminho relativo.
# Se o domínio mudar um dia, troque só aqui (e nas páginas simples,
# no robots.txt e no sitemap.xml, que são arquivos feitos à mão).
# ---------------------------------------------------------------------
SITE = 'https://kleberfranzotti.com'

# ---------------------------------------------------------------------
# L: os textos de cada idioma. Cada chave vira um {nome} no modelo TPL.
# ---------------------------------------------------------------------
L = {
 'pt': dict(
    # --- Arquivo de saída e caminhos ---
    # out = arquivo gerado; base = caminho até a raiz ('' ou '../');
    # content = arquivo de textos das telas; alt_* = endereços completos das duas versões (hreflang)
    out='index.html',
    base='',
    html_lang='pt-BR',
    content='ihm-pt.js',
    alt_pt=SITE + '/',
    alt_en=SITE + '/en/',
    simple_href='simples/',
    # --- Cabeçalho da página (aba, buscadores, compartilhamento) ---
    # title = título da aba; desc = descrição para buscadores; ogd = descrição ao compartilhar o link;
    # h1 = título escondido, lido por leitor de tela e buscadores
    title='Kleber Franzotti das Neves · Desenvolvedor Web',
    desc='Kleber Franzotti das Neves, desenvolvedor web full stack em Mogi Mirim, SP. Sites e sistemas web, do layout ao banco de dados, com base forte em elétrica e eletrônica.',
    ogd='Portfólio em forma de IHM: sites e sistemas web, com base forte em elétrica. Aperte os botões.',
    # --- Prévia do link (Open Graph / X) ---
    # url = endereço completo desta página; og_locale = idioma da prévia; og_alt = o outro idioma;
    # og_img = imagem 1200x630 gerada por tools/og/gerar.js; og_img_alt = descrição da imagem
    url=SITE + '/',
    og_locale='pt_BR', og_alt='en_US',
    og_img=SITE + '/assets/img/og/og-pt.jpg?v=2',
    og_img_alt='Cartão em forma de tela de IHM com o nome Kleber Franzotti das Neves, desenvolvedor web full stack',
    h1='Kleber Franzotti das Neves, desenvolvedor web',
    # cargo = cargo nos dados estruturados (JSON-LD) para buscadores. Regra: sem nível (nunca "júnior")
    cargo='Desenvolvedor Web',
    sabe=['Desenvolvimento web', 'HTML', 'CSS', 'JavaScript', 'Node.js', 'Express', 'Elétrica industrial', 'Eletrônica'],
    # --- Textos da moldura da IHM ---
    # plate = especificações na plaqueta; foot = rodapé do monitor; screen0 = título antes da partida;
    # skip = aviso para pular a partida; op = operador na linha de alarme; nojs = aviso sem JavaScript
    plate='24 VCC · IP65 · resistente a café',
    foot='KF-CRT 15" · tela sensível ao toque',
    # refill = plaquinha do botão de café na coluna de comando; refill_aria = o que o leitor de tela fala
    refill='reabastecer café',
    refill_aria='Reabastecer café',
    back='◂ início',
    screen0='TELA 00 · PRINCIPAL',
    skip='toque ou tecle para pular',
    # --- Abertura (tela escura com ENTRAR e o portão; só na 1ª visita da sessão) ---
    # entrar = texto do botão; placa = plaquinha acima do botão;
    # (o aviso "com sons baixinhos" embaixo do botão foi retirado a pedido do Kleber, 02/12/2026, decisão 28)
    # portao_aria = nome da abertura para o leitor de tela
    entrar='ENTRAR',
    placa='GALPÃO KF · PORTÃO 01',
    # quem_* = nome e cargo no portão: quem chega pelo link já sabe de quem é o site (revisão 02/12/2026)
    quem_nome='Kleber Franzotti das Neves', quem_cargo='Desenvolvedor web · full stack',
    portao_aria='Entrada do site',
    # som = plaquinha do botão de som no rodapé do monitor; som_aria = leitor de tela
    som='som',
    som_aria='Som do painel: ligado. Apertar para desligar',
    op='op: kleber',
    zoom='⊖ afastar',
    simple='versão simples',
    nojs='Esta página é uma IHM interativa e precisa de JavaScript. Veja a <a href="simples/">versão simples</a>.',
    # --- Controles da coluna de comando ---
    # rótulos das plaquinhas; *_aria = o que o leitor de tela fala em cada controle;
    # pt_on/en_on = qual lado da escala da chave começa aceso; pilots = rótulos das 3 lâmpadas (verde, amarela, vermelha)
    idioma='idioma',
    texto='texto %',
    falar='falar comigo',
    emerg='EMERGÊNCIA',
    sel_aria='Idioma: português. Girar para inglês',
    pot_aria='Tamanho do texto: 100%. Girar para mudar',
    es_aria='Emergência: falar comigo agora',
    # keys_l/keys_r = nome de cada coluna de teclas para o leitor de tela (nomes diferentes: o axe cobra)
    keys_l='Telas 0 a 3', keys_r='Telas 4 a 7',
    # cantos_aria = nome da região dos botões dos cantos; view_aria = nome da área da tela (rolável pelo teclado)
    cantos_aria='Opções da página', view_aria='Conteúdo da tela',
    pt_on=' class="on"',
    en_on='',
    pilots=('OPER', 'CAFÉ', 'ALM'),
 ),
 'en': dict(
    # --- Arquivo de saída e caminhos ---
    # out = arquivo gerado; base = caminho até a raiz ('' ou '../');
    # content = arquivo de textos das telas; alt_* = endereços completos das duas versões (hreflang)
    out='en/index.html',
    base='../',
    html_lang='en',
    content='ihm-en.js',
    alt_pt=SITE + '/',
    alt_en=SITE + '/en/',
    simple_href='simples/',
    # --- Cabeçalho da página (aba, buscadores, compartilhamento) ---
    # title = título da aba; desc = descrição para buscadores; ogd = descrição ao compartilhar o link;
    # h1 = título escondido, lido por leitor de tela e buscadores
    title='Kleber Franzotti das Neves · Web Developer',
    desc='Kleber Franzotti das Neves, full stack web developer in Mogi Mirim, Brazil. Websites and web systems, from layout to database, with a strong background in electrical and electronics work.',
    ogd='A portfolio shaped like an HMI: websites and web systems, with a strong electrical background. Press the buttons.',
    url=SITE + '/en/',
    og_locale='en_US', og_alt='pt_BR',
    og_img=SITE + '/assets/img/og/og-en.jpg?v=2',
    og_img_alt='HMI-style screen card with the name Kleber Franzotti das Neves, full stack web developer',
    h1='Kleber Franzotti das Neves, web developer',
    cargo='Web Developer',
    sabe=['Web development', 'HTML', 'CSS', 'JavaScript', 'Node.js', 'Express', 'Industrial electrical work', 'Electronics'],
    # --- Textos da moldura da IHM ---
    # plate = especificações na plaqueta; foot = rodapé do monitor; screen0 = título antes da partida;
    # skip = aviso para pular a partida; op = operador na linha de alarme; nojs = aviso sem JavaScript
    plate='24 VDC · IP65 · coffee resistant',
    foot='KF-CRT 15" · touch screen',
    refill='refill coffee',
    refill_aria='Refill coffee',
    back='◂ home',
    screen0='SCREEN 00 · MAIN',
    skip='tap or press a key to skip',
    entrar='ENTER',
    placa='KF PLANT · GATE 01',
    quem_nome='Kleber Franzotti das Neves', quem_cargo='Web developer · full stack',
    portao_aria='Site entrance',
    som='sound',
    som_aria='Panel sound: on. Press to turn off',
    op='op: kleber',
    zoom='⊖ zoom out',
    simple='simple version',
    nojs='This page is an interactive HMI and needs JavaScript. See the <a href="simples/">simple version</a>.',
    # --- Controles da coluna de comando ---
    # rótulos das plaquinhas; *_aria = o que o leitor de tela fala em cada controle;
    # pt_on/en_on = qual lado da escala da chave começa aceso; pilots = rótulos das 3 lâmpadas (verde, amarela, vermelha)
    idioma='language',
    texto='text %',
    falar='talk to me',
    emerg='EMERGENCY',
    sel_aria='Language: English. Turn for Portuguese',
    pot_aria='Text size: 100%. Turn to change',
    es_aria='Emergency: talk to me now',
    keys_l='Screens 0 to 3', keys_r='Screens 4 to 7',
    cantos_aria='Page options', view_aria='Screen content',
    pt_on='',
    en_on=' class="on"',
    pilots=('RUN', 'COFFEE', 'ALM'),
 ),
}

# ---------------------------------------------------------------------
# TPL: o modelo da página. {nome} é trocado pelo texto do idioma.
# Por causa do .format(), chaves de verdade no HTML teriam de ser
# escritas dobradas ({{ }}); hoje o modelo não usa nenhuma.
# Regra de segurança (CSP): nada de <script> com código nem style=""
# aqui dentro. Os scripts entram só como arquivos (src=...).
# ---------------------------------------------------------------------
TPL = '''<!doctype html>
<!--
  Portfólio Kleber Franzotti das Neves · página principal ({lang}): IHM de tela de tubo num galpão.
  O texto das telas fica em assets/js/{content}; a lógica em assets/js/ihm.js.
  Versão sem animação, em lista: {simple_href}
  Requisitos: RF-01, RF-03 (troca PT | EN), RF-05 (contato com um clique), RF-06 (conceito visual),
  RN-01 (cargo: desenvolvedor, sem nível), RNF-SEG-01 (nenhum script ou estilo dentro deste arquivo),
  RNF-LEG-01 (sem formulário e sem cookies). Gerado por tools/gen_ihm.py.
-->
<html lang="{html_lang}" data-base="{base}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>{title}</title>
  <meta name="description" content="{desc}">
  <meta name="theme-color" content="#050606">
  <link rel="alternate" hreflang="pt-BR" href="{alt_pt}">
  <link rel="alternate" hreflang="en" href="{alt_en}">
  <!-- x-default: versão para quem não fala nenhum dos dois idiomas (fica a em português) -->
  <link rel="alternate" hreflang="x-default" href="{alt_pt}">
  <link rel="icon" href="{base}assets/img/favicon.svg" type="image/svg+xml">
  <link rel="canonical" href="{url}">
  <!-- Prévia do link ao compartilhar (WhatsApp, LinkedIn, Facebook, X).
       Os endereços precisam ser completos (com https://): os robôs desses sites
       não entendem caminho relativo. A imagem é gerada por tools/og/gerar.js. -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Kleber Franzotti das Neves">
  <meta property="og:url" content="{url}">
  <meta property="og:locale" content="{og_locale}">
  <meta property="og:locale:alternate" content="{og_alt}">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{ogd}">
  <meta property="og:image" content="{og_img}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="{og_img_alt}">
  <meta name="twitter:card" content="summary_large_image">
  <!-- Dados estruturados (JSON-LD, padrão schema.org): dizem aos buscadores, em formato
       que eles entendem direto, quem é a pessoa do site. Foi pedido porque o texto das telas
       da IHM fica no JavaScript, e nem todo robô executa JavaScript (ver docs/decisoes.md, 26).
       Isto NÃO é código: o navegador não executa um <script type="application/ld+json">,
       por isso a CSP (script-src 'self') não bloqueia e não precisou mudar.
       Gerado pela função jsonld() do tools/gen_ihm.py. -->
  <script type="application/ld+json">{jsonld}</script>
  <!-- fontes servidas pelo próprio site (assets/fonts/), nada vem do Google -->
  <link rel="stylesheet" href="{base}assets/css/fontes.css?v=25">
  <link rel="stylesheet" href="{base}assets/css/ihm.css?v=26">
  <!-- entrada.js roda antes de desenhar a página (sem defer): decide se mostra a abertura -->
  <script src="{base}assets/js/entrada.js?v=25"></script>
  <script src="{base}assets/js/{content}?v=25" defer></script>
  <script src="{base}assets/js/som.js?v=25" defer></script>
  <script src="{base}assets/js/ihm.js?v=25" defer></script>
</head>
<body>
<!-- Cena do galpão (fundo). A foto, o giroflex (pbeacon), o arco da solda e o ponto da solda (tip)
     são posicionados pelo ihm.js. aria-hidden: é só decoração. -->
<div class="scene" aria-hidden="true">
  <div class="photo" id="photo"><div class="pbeacon" id="pbeacon"></div><div class="arc" id="arc"></div><i id="tip"></i></div>
  <div class="shade2"></div>
</div>
<!-- Suporte de ferro onde o painel está apoiado, virado de lado, antes de vir para a frente
     (só na abertura). Posição calculada pelo ihm.js (seção 7). -->
<div class="suporte" id="suporte" aria-hidden="true"><i class="chapa"></i><i class="coluna"></i><i class="base"></i></div>
<!-- Faíscas da solda, desenhadas pelo ihm.js -->
<canvas id="sparks" aria-hidden="true"></canvas>

<!-- Sem JavaScript a IHM não funciona: mostra aviso com link para a versão simples -->
<noscript><div class="nojs">{nojs}</div></noscript>

<!-- ===================== O painel (IHM) ===================== -->
<main class="ihm" id="ihm">
  <h1 class="sr">{h1}</h1>
  <!-- parafusos dos cantos e plaqueta de identificação -->
  <i class="screw s1"></i><i class="screw s2"></i><i class="screw s3"></i><i class="screw s4"></i>
  <div class="plate"><span class="tag"><i></i>IHM-KF 2026 · KLEBER FRANZOTTI DAS NEVES<i></i></span><span>{plate}</span></div>


  <!-- Monitor de tubo: teclas à esquerda (0 a 3, criadas pelo ihm.js), tela, teclas à direita (4 a 7) -->
  <div class="crt">
    <nav class="sk l" id="skl" aria-label="{keys_l}"></nav>
    <div class="tube">
      <div class="screen flick" id="screen">
        <!-- barra de status: voltar | título da tela | AUTO | relógio (segurar 10 s abre a configuração) -->
        <div class="sbar"><button class="back" id="back" type="button" hidden>{back}</button><span class="t" id="t">{screen0}</span><span class="chip">AUTO</span><span id="clk">--:--</span></div>
        <!-- conteúdo da tela, trocado pelo ihm.js. NÃO tem aria-live de propósito: o medidor de café
             muda a cada 2,5 s e o leitor de tela falaria o número sem parar (revisão de 02/12/2026). -->
        <!-- tabindex="0": quem usa só teclado consegue focar a área e rolar com as setas,
             mesmo numa tela sem link dentro (o axe cobrava isso) -->
        <div class="view" id="view" tabindex="0" role="region" aria-label="{view_aria}"></div>
        <!-- aviso invisível só para leitor de tela: ao trocar de tela, o ihm.js escreve aqui
             apenas o título da tela nova (ex.: "TELA 01 · SOBRE"), e o leitor fala só isso -->
        <p class="sr" id="anuncio" aria-live="polite"></p>
        <!-- linha de alarme -->
        <div class="abar"><span class="alm" id="alm"></span><span>{op}</span></div>
        <!-- animação de partida (cobre a tela até terminar) -->
        <div class="boot" id="boot"><span class="skip">{skip}</span></div>
      </div>
    </div>
    <nav class="sk r" id="skr" aria-label="{keys_r}"></nav>
    <!-- rodapé do monitor: lâmpada de energia, modelo e botão de som (grade do alto-falante + LED) -->
    <div class="crtfoot"><i class="pw"></i>{foot}<button class="som" id="som" type="button" aria-pressed="true" aria-label="{som_aria}"><i class="grade"></i><i class="led"></i>{som}</button></div>
  </div>

  <!-- Coluna de comando: lâmpadas piloto, chave de idioma, potenciômetro de texto, café, emergência -->
  <div class="side">
    <div class="grp pl">
      <div class="pilots" aria-hidden="true">
        <div class="pilot g"><i></i><small>{p0}</small></div>
        <div class="pilot y" id="py"><i></i><small>{p1}</small></div>
        <div class="pilot r" id="pr"><i></i><small>{p2}</small></div>
      </div>
    </div>
    <div class="grp">
      <div class="scale"><span{pt_on} id="pt">PT</span><span{en_on} id="en">EN</span></div>
      <button class="dial sel" id="sel" type="button" aria-label="{sel_aria}"><span class="kn"></span></button>
      <div class="lbl">{idioma}</div>
    </div>
    <div class="grp">
      <div class="scale"><span id="z0">90</span><span class="on" id="z1">100</span><span id="z2">115</span></div>
      <button class="dial pot" id="pot" type="button" aria-label="{pot_aria}"><span class="kn"></span></button>
      <div class="lbl">{texto}</div>
    </div>
    <!-- botão iluminado de reabastecer café: a lente acende amarela e pisca
         quando o café está baixo (ver paintCafe() no ihm.js) -->
    <div class="grp cf">
      <button class="refill" id="refill" type="button" aria-label="{refill_aria}"><span class="rb"></span></button>
      <div class="lbl">{refill}</div>
    </div>
    <div class="grp">
      <button class="es" id="estop" type="button" aria-label="{es_aria}">
        <!-- texto "EMERGÊNCIA" em arco na base amarela -->
        <svg viewBox="0 0 118 118" aria-hidden="true"><defs><path id="arcpath" d="M59,59 m-48,0 a48,48 0 1,1 96,0"/></defs><text font-family="IBM Plex Mono, monospace" font-size="9" letter-spacing="2" fill="#2a2000"><textPath href="#arcpath" startOffset="50%" text-anchor="middle">{emerg}</textPath></text></svg>
        <span class="ring"></span><span class="mush"></span>
      </button>
      <div class="lbl">{falar}</div>
    </div>
  </div>
</main>

<!-- botões fixos nos cantos: versão simples (esquerda) e afastar/aproximar (direita, só no computador) -->
<!-- role="region": todo conteúdo da página fica dentro de uma região com nome (leitor de tela) -->
<div role="region" aria-label="{cantos_aria}">
  <a class="alt" href="{simple_href}">{simple}</a>
  <button class="zoom" id="zoom" type="button" aria-pressed="false">{zoom}</button>
</div>

<!-- ===================== Abertura =====================
     Tela escura com o botão ENTRAR piscando. Ao apertar, acendem as luzes,
     as engrenagens giram e o portão de ferro abre (ihm.js, seção 7).
     Só aparece com a classe "entrada" na tag <html> (posta por entrada.js),
     ou seja: só na primeira visita da sessão e nunca com "reduzir movimento".
     A moldura da IHM está acima, no HTML. O texto das telas, não: ele vem de
     assets/js/ihm-pt.js / ihm-en.js. O Google executa JavaScript e costuma ler,
     mas nem todo robô executa. Por isso existem o JSON-LD no <head> e a versão
     simples (/simples/), que tem todo o conteúdo em HTML e está no sitemap. -->
<div class="portao" id="portao" role="dialog" aria-modal="true" aria-label="{portao_aria}">
  <div class="folha e"><i class="eng"></i></div>
  <div class="folha d"><i class="eng"></i></div>
  <div class="escuro"></div>
  <div class="caixa">
    <span class="placa">{placa}</span>
    <!-- nome e cargo: a primeira coisa que o visitante lê, antes de apertar ENTRAR -->
    <p class="quem"><strong>{quem_nome}</strong><span>{quem_cargo}</span></p>
    <button class="entrar" id="entrar" type="button"><span>{entrar}</span></button>
  </div>
  <a class="psimples" href="{simple_href}">{simple}</a>
</div>
</body>
</html>
'''

# ---------------------------------------------------------------------
# JSON-LD: ficha da pessoa (schema.org/Person) para os buscadores.
# Só fatos que já estão no site. De propósito ficam FORA: e-mail (evita
# robô de spam), formação na Fatec (ainda não concluída), qualquer nível
# de cargo e foto (a imagem de prévia é um cartão, não uma foto sua). sameAs = perfis oficiais da mesma pessoa em outros sites.
# json.dumps garante aspas e acentos certos; "</" é trocado por "<\/" para
# um texto nunca conseguir fechar a tag <script> antes da hora.
# ---------------------------------------------------------------------
def jsonld(d):
    pessoa = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': SITE + '/#kleber',          # mesmo id nas duas línguas: é a mesma pessoa
        'name': 'Kleber Franzotti das Neves',
        'jobTitle': d['cargo'],
        'url': d['url'],
        'address': {'@type': 'PostalAddress', 'addressLocality': 'Mogi Mirim',
                    'addressRegion': 'SP', 'addressCountry': 'BR'},
        'knowsAbout': d['sabe'],
        'knowsLanguage': ['pt-BR', 'en'],
        'sameAs': ['https://www.linkedin.com/in/kleber-franzotti-das-neves-122060149',
                   'https://github.com/klebber1'],
    }
    return json.dumps(pessoa, ensure_ascii=False).replace('</', '<\\/')

# ---------------------------------------------------------------------
# Gera os dois arquivos
# ---------------------------------------------------------------------
for k, d in L.items():
    # lang = 'pt' ou 'en' (usado no comentário do topo da página);
    # p0, p1, p2 = rótulos das três lâmpadas piloto, separados para o modelo
    d = dict(d, lang=k, p0=d['pilots'][0], p1=d['pilots'][1], p2=d['pilots'][2])
    d['jsonld'] = jsonld(d)                                  # ficha JSON-LD deste idioma
    open(d['out'], 'w', encoding='utf-8').write(TPL.format(**d))
    print('ok', d['out'])
