# Gera index.html (PT) e en/index.html (EN) da IHM. Rodar na raiz do repositório.
import sys
L = {
 'pt': dict(out='index.html', base='', html_lang='pt-BR', title='Kleber Franzotti das Neves · Desenvolvedor Web',
   desc='Kleber Franzotti das Neves, desenvolvedor web full stack em Mogi Mirim, SP. Sites e sistemas web, do layout ao banco de dados, com base forte em elétrica e eletrônica.',
   ogd='Portfólio em forma de IHM: sites e sistemas web, com base forte em elétrica. Aperte os botões.',
   alt_pt='/', alt_en='/en/', content='ihm-pt.js', h1='Kleber Franzotti das Neves, desenvolvedor web',
   plate='24 VCC · IP65 · resistente a café', foot='KF-CRT 15" · tela sensível ao toque', back='◂ início', screen0='TELA 00 · PRINCIPAL',
   skip='toque ou tecle para pular', idioma='idioma', texto='texto %', falar='falar comigo', emerg='EMERGÊNCIA',
   sel_aria='Idioma: português. Girar para inglês', pot_aria='Tamanho do texto: 100%. Girar para mudar', es_aria='Emergência: falar comigo agora',
   keys_aria='Telas', simple='versão simples (lista)', simple_href='simples/',
   nojs='Esta página é uma IHM interativa e precisa de JavaScript. Veja a <a href="simples/">versão simples</a>.',
   pt_on=' class="on"', en_on='', zoom='⊖ afastar', op='op: kleber', pilots=('OPER','CAFÉ','ALM')),
 'en': dict(out='en/index.html', base='../', html_lang='en', title='Kleber Franzotti das Neves · Web Developer',
   desc='Kleber Franzotti das Neves, full stack web developer in Mogi Mirim, Brazil. Websites and web systems, from layout to database, with a strong background in electrical and electronics work.',
   ogd='A portfolio shaped like an HMI: websites and web systems, with a strong electrical background. Press the buttons.',
   alt_pt='/', alt_en='/en/', content='ihm-en.js', h1='Kleber Franzotti das Neves, web developer',
   plate='24 VDC · IP65 · coffee resistant', foot='KF-CRT 15" · touch screen', back='◂ home', screen0='SCREEN 00 · MAIN',
   skip='tap or press a key to skip', idioma='language', texto='text %', falar='talk to me', emerg='EMERGENCY',
   sel_aria='Language: English. Turn for Portuguese', pot_aria='Text size: 100%. Turn to change', es_aria='Emergency: talk to me now',
   keys_aria='Screens', simple='simple version (list)', simple_href='simples/',
   nojs='This page is an interactive HMI and needs JavaScript. See the <a href="simples/">simple version</a>.',
   pt_on='', en_on=' class="on"', zoom='⊖ zoom out', op='op: kleber', pilots=('RUN','COFFEE','ALM')),
}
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
  <link rel="icon" href="{base}assets/img/favicon.svg" type="image/svg+xml">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{ogd}">
  <meta property="og:type" content="website">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&amp;family=IBM+Plex+Sans:wght@400;500;600&amp;family=IBM+Plex+Mono:wght@400;500&amp;display=swap">
  <link rel="stylesheet" href="{base}assets/css/ihm.css?v=3">
  <script src="{base}assets/js/{content}?v=3" defer></script>
  <script src="{base}assets/js/ihm.js?v=3" defer></script>
</head>
<body>
<div class="scene" aria-hidden="true">
  <div class="photo" id="photo"><div class="pbeacon" id="pbeacon"></div><div class="arc" id="arc"></div><i id="tip"></i></div>
  <div class="shade2"></div>
</div>
<canvas id="sparks" aria-hidden="true"></canvas>

<noscript><div class="nojs">{nojs}</div></noscript>

<main class="ihm" id="ihm">
  <h1 class="sr">{h1}</h1>
  <i class="screw s1"></i><i class="screw s2"></i><i class="screw s3"></i><i class="screw s4"></i>
  <div class="plate"><span class="tag"><i></i>IHM-KF 2026 · KLEBER FRANZOTTI DAS NEVES<i></i></span><span>{plate}</span></div>

  <div class="crt">
    <nav class="sk l" id="skl" aria-label="{keys_aria}"></nav>
    <div class="tube">
      <div class="screen flick" id="screen">
        <div class="sbar"><button class="back" id="back" type="button" hidden>{back}</button><span class="t" id="t">{screen0}</span><span class="chip">AUTO</span><span id="clk">--:--</span></div>
        <div class="view" id="view" aria-live="polite"></div>
        <div class="abar"><span class="alm" id="alm"></span><span>{op}</span></div>
        <div class="boot" id="boot"><span class="skip">{skip}</span></div>
      </div>
    </div>
    <nav class="sk r" id="skr" aria-label="{keys_aria}"></nav>
    <div class="crtfoot"><i class="pw"></i>{foot}</div>
  </div>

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
    <div class="grp">
      <button class="es" id="estop" type="button" aria-label="{es_aria}">
        <svg viewBox="0 0 118 118" aria-hidden="true"><defs><path id="arcpath" d="M59,59 m-48,0 a48,48 0 1,1 96,0"/></defs><text font-family="IBM Plex Mono, monospace" font-size="9" letter-spacing="2" fill="#2a2000"><textPath href="#arcpath" startOffset="50%" text-anchor="middle">{emerg}</textPath></text></svg>
        <span class="ring"></span><span class="mush"></span>
      </button>
      <div class="lbl">{falar}</div>
    </div>
  </div>
</main>

<a class="alt" href="{simple_href}">{simple}</a>
<button class="zoom" id="zoom" type="button" aria-pressed="false">{zoom}</button>
</body>
</html>
'''
for k, d in L.items():
    d = dict(d, lang=k, p0=d['pilots'][0], p1=d['pilots'][1], p2=d['pilots'][2])
    open(d['out'], 'w', encoding='utf-8').write(TPL.format(**d))
    print('ok', d['out'])
