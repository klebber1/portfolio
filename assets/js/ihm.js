/*
  Portfólio Kleber Franzotti das Neves · lógica da IHM (PT e EN)
  O texto de cada idioma fica em ihm-pt.js / ihm-en.js (window.IHM).
  Requisitos: RF-01 (telas Início, Sobre, Projetos, Em campo, Histórico,
  Habilidades, Manual, Contato), RF-03 (troca PT | EN pela chave de idioma),
  RF-06 (IHM em tela de tubo), RNF-SEG-01 (sem script dentro do HTML;
  nenhum style="" em HTML gerado: larguras são aplicadas pelo CSSOM),
  RNF-ACE (prefers-reduced-motion desliga animações e faíscas).
*/
(function () {
  'use strict';
  var C = window.IHM;
  if (!C) return;
  var T = C.T, S = C.S, NAV = C.NAV;
  var BASE = document.documentElement.getAttribute('data-base') || '';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- tela inicial (montada aqui porque mostra o nível de café) ---------- */
  var cafe = 87;
  function cafeTile() {
    return '<button type="button" class="tile' + (cafe < 25 ? ' low' : '') + '" id="tcafe" data-cafe="1" aria-label="' + T.cafeAria + '"><small>' + T.cafe + '</small><strong>' + cafe + '<em>%</em></strong><span class="m"><i></i></span><span class="hint">' + T.cafeHint + '</span></button>';
  }
  function touch() {
    return '<div class="touch">' + NAV.slice(1).map(function (n, i) { return '<button type="button" data-s="' + n[0] + '"><b>' + (i + 1) + '</b>' + (n[2] || n[1]) + '</button>'; }).join('') + '</div>';
  }
  S.home = [T.homeTitle, function () {
    return '<p class="k">' + T.homeKick + '</p><h1>Kleber<br><span>Franzotti das Neves</span></h1><p class="role">' + T.role + '</p>' +
      '<div class="tiles">' + T.tiles.map(function (x) { return '<div class="tile"><small>' + x[0] + '</small><strong>' + x[1] + '</strong></div>'; }).join('') + cafeTile() + '</div>' +
      touch() + '<p class="avail">' + T.avail + '</p><p class="hintk">' + T.homeHint + '</p>';
  }];

  /* ---------- teclas da moldura ---------- */
  var view = $('view'), t = $('t'), back = $('back'), alm = $('alm'), py = $('py'), pr = $('pr'), estop = $('estop');
  var keys = [];
  NAV.forEach(function (n, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'pb'; b.setAttribute('data-s', n[0]); b.setAttribute('aria-label', n[2] || n[1]);
    b.innerHTML = '<span class="col"><span class="cap">' + i + '</span></span><span class="lb">' + n[1] + '</span>';
    (i < 4 ? $('skl') : $('skr')).appendChild(b); keys.push(b);
  });

  var cur = 'home';
  function show(k) {
    if (!S[k]) return;
    if (k !== 'gamer' && k !== 'cfg' && typeof gamer !== 'undefined' && gamer) setGamer(false);
    cur = k;
    t.textContent = S[k][0];
    view.innerHTML = S[k][1](BASE);
    view.scrollTop = 0;
    if (!reduce) { view.classList.remove('swap'); void view.offsetWidth; view.classList.add('swap'); }
    keys.forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-s') === k); });
    back.hidden = k === 'home';
    pr.classList.toggle('on', k === 'estop');
    estop.classList.toggle('latched', k === 'estop');
    paintCafe(); setAlm();
  }
  function setAlm() {
    if (cur === 'estop') { alm.className = 'alm'; alm.innerHTML = T.almStop; return; }
    if (typeof gamer !== 'undefined' && gamer) { alm.className = 'alm'; alm.innerHTML = T.egg.alm; return; }
    if (cafe < 25) { alm.className = 'alm'; alm.innerHTML = T.almCafe; }
    else { alm.className = 'alm ok'; alm.innerHTML = T.almOk; }
  }
  function press(b, k) { b.classList.add('down'); setTimeout(function () { b.classList.remove('down'); }, 120); show(k); }
  keys.forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-s')); }); });

  /* toque na tela */
  view.addEventListener('click', function (e) {
    var b = e.target.closest('[data-s]'); if (b) { show(b.getAttribute('data-s')); return; }
    if (e.target.closest('[data-cafe]')) { cafe = 100; paintCafe(); setAlm(); }
  });
  back.addEventListener('click', function () { show('home'); });
  estop.addEventListener('click', function () { show(cur === 'estop' ? 'home' : 'estop'); });

  /* chave de idioma: gira e abre a outra versão */
  var sel = $('sel');
  sel.addEventListener('click', function () {
    sel.style.setProperty('--a', T.lang === 'pt' ? '40deg' : '-40deg');
    $('pt').classList.toggle('on', T.lang !== 'pt'); $('en').classList.toggle('on', T.lang === 'pt');
    alm.className = 'alm'; alm.innerHTML = T.almLang;
    setTimeout(function () { location.href = T.otherLang; }, reduce ? 0 : 450);
  });
  sel.style.setProperty('--a', T.lang === 'pt' ? '-40deg' : '40deg');

  /* potenciômetro: tamanho do texto */
  var pot = $('pot'), Z = [['z-s', '-120deg', '90%'], ['', '0deg', '100%'], ['z-l', '120deg', '115%']], zi = 1;
  pot.style.setProperty('--a', '0deg');
  pot.addEventListener('click', function () {
    zi = (zi + 1) % 3; view.classList.remove('z-s', 'z-l'); if (Z[zi][0]) view.classList.add(Z[zi][0]);
    pot.style.setProperty('--a', Z[zi][1]); pot.setAttribute('aria-label', T.potAria.replace('%s', Z[zi][2]));
    for (var j = 0; j < 3; j++) $('z' + j).classList.toggle('on', j === zi);
  });

  var order = NAV.map(function (n) { return n[0]; });
  document.addEventListener('keydown', function (e) {
    if (!booted) { endBoot(); return; }
    if (e.target.closest && e.target.closest('input, textarea')) return;
    var n = '01234567'.indexOf(e.key);
    if (n >= 0 && !e.ctrlKey && !e.metaKey && !e.altKey) { press(keys[n], order[n]); }
    else if (e.key === 'Escape') { press(keys[0], 'home'); }
  });

  /* relógio e café */
  function clk() { $('clk').textContent = new Date().toLocaleTimeString(T.locale, { hour: '2-digit', minute: '2-digit' }); }
  clk(); setInterval(clk, 10000);
  function paintCafe() {
    py.classList.toggle('on', cafe < 25);
    var tc = $('tcafe');
    if (tc) { tc.querySelector('strong').innerHTML = cafe + '<em>%</em>'; tc.querySelector('.m i').style.width = cafe + '%'; tc.classList.toggle('low', cafe < 25); }
  }
  setInterval(function () { if (cafe <= 18) return; cafe -= 1; paintCafe(); if (cafe === 24) setAlm(); }, 2500);

  /* ---------- easter egg: segurar o relógio por 10 s abre a configuração (como IHM de CLP) ----------
     Links dos perfis de jogo: preencher aqui quando o Kleber passar (vazio = "link em breve"). */
  var GAMER = { steam: '', discord: '' };
  var E = T.egg, HOLD = 10000, gamer = false, holdT = 0, holdRaf = 0;
  var ck = $('clk'), hb = document.createElement('div'), ihmEl = $('ihm');
  hb.className = 'holdbar'; hb.innerHTML = '<i></i>'; ck.parentNode.parentNode.appendChild(hb);
  function holdStop() { holdT = 0; cancelAnimationFrame(holdRaf); hb.classList.remove('on'); hb.firstChild.style.width = '0%'; }
  function holdTick() {
    var p = (performance.now() - holdT) / HOLD;
    if (p > .1) hb.classList.add('on');               /* só aparece depois de 1 s, para não chamar atenção */
    hb.firstChild.style.width = Math.min(p, 1) * 100 + '%';
    if (p >= 1) { holdStop(); openCfg(); return; }
    holdRaf = requestAnimationFrame(holdTick);
  }
  /* área de segurar: o chip AUTO e o relógio (alvo maior, mais fácil com o mouse) */
  var hz = document.querySelector('.sbar .chip');
  [ck, hz].forEach(function (el) {
    if (!el) return;
    el.classList.add('hold');
    el.addEventListener('pointerdown', function (e) {
      if (!booted || gamer || holdT || (e.pointerType === 'mouse' && e.button !== 0)) return;
      e.preventDefault(); holdT = performance.now(); holdRaf = requestAnimationFrame(holdTick);
    });
    el.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    el.addEventListener('dragstart', function (e) { e.preventDefault(); });
  });
  /* soltar em qualquer lugar cancela (no documento, para não depender de captura do ponteiro) */
  ['pointerup', 'pointercancel', 'blur'].forEach(function (ev) { (ev === 'blur' ? window : document).addEventListener(ev, function () { if (holdT) holdStop(); }); });

  /* modo jogador: painel magenta e o chip AUTO vira MANUAL */
  var chip = document.querySelector('.sbar .chip');
  function setGamer(on) { gamer = on; ihmEl.classList.toggle('gamer', on); if (chip) chip.textContent = on ? 'MANUAL' : 'AUTO'; }
  function gameLink(name, url) {
    return url ? '<a class="btnl" href="' + url + '" target="_blank" rel="noopener">' + name + ' ↗</a>'
      : '<span class="btnl off">' + name + ' · ' + E.soon + '</span>';
  }
  S.cfg = [E.cfgTitle, function () {
    return '<div class="cfg">' + E.lines.map(function (l, i) { return '<p class="ln' + (i === E.lines.length - 1 ? ' pw' : '') + '">&gt; ' + l + (i === E.lines.length - 1 ? ' <b id="pw"></b>' : '') + '</p>'; }).join('') +
      '<p class="ln okl" id="cfgok" hidden>' + E.ok + '</p></div>';
  }];
  S.gamer = [E.gameTitle, function () {
    return '<p class="k">' + E.kick + '</p><h1><span>' + E.nick + '</span></h1>' +
      '<p class="gml">' + gameLink('Steam', GAMER.steam) + gameLink('Discord', GAMER.discord) + '</p>' +
      '<p><button type="button" class="btnl" id="unegg">' + E.back + '</button></p>';
  }];
  function openCfg() {
    show('cfg');
    var pw = $('pw'), n = 0, tm = setInterval(function () {
      if (!pw || cur !== 'cfg') { clearInterval(tm); return; }
      pw.textContent += '*'; if (++n < 8) return;
      clearInterval(tm); $('cfgok').hidden = false;
      setTimeout(function () { if (cur !== 'cfg') return; setGamer(true); show('gamer'); }, reduce ? 0 : 900);
    }, reduce ? 0 : 160);
  }
  function exitGamer() { setGamer(false); show('home'); }
  view.addEventListener('click', function (e) { if (e.target.closest('#unegg')) exitGamer(); });

  /* partida do sistema (liga o tubo) */
  var boot = $('boot'), booted = false;
  function endBoot() { if (booted) return; booted = true; boot.hidden = true; show('home'); }
  if (reduce) { endBoot(); }
  else {
    boot.classList.add('on');
    var i = 0;
    setTimeout(function () {
      var tm = setInterval(function () {
        var s = document.createElement('div'); s.textContent = '> ' + T.boot[i++]; boot.insertBefore(s, boot.lastElementChild);
        if (i >= T.boot.length) { clearInterval(tm); setTimeout(endBoot, 450); }
      }, 220);
    }, 450);
    boot.addEventListener('click', endBoot);
  }

  /* ---------- cena: imagem de fundo (computador: quadrada; celular: vertical) ---------- */
  var IM = {
    pc: { src: BASE + 'assets/img/fundo/galpao-pc.jpg', w: 1024, h: 1024, py: .5, tip: [14.6, 51.5], bea: [94.5, 39.6] },
    cel: { src: BASE + 'assets/img/fundo/galpao-cel.jpg', w: 768, h: 1376, py: .5, tip: [18.2, 60.2], bea: [90.9, 31.5] }
  };
  var ph = $('photo'), tip = $('tip'), bea = $('pbeacon'), curSrc = '';
  function cover() {
    /* computador: cobre a tela. celular/tablet: largura inteira (nada cortado dos lados, o robô aparece todo);
       se sobrar espaço embaixo, a foto fica no topo e some num degradê para o preto */
    var W = innerWidth, H = innerHeight, pc = W > 900, m = pc ? IM.pc : IM.cel, s = pc ? Math.max(W / m.w, H / m.h) : W / m.w, w = m.w * s, h = m.h * s;
    if (curSrc !== m.src) { ph.style.backgroundImage = 'url("' + m.src + '")'; curSrc = m.src; }
    ph.style.width = w + 'px'; ph.style.height = h + 'px'; ph.style.left = (W - w) / 2 + 'px'; ph.style.top = (h < H ? 0 : (H - h) * m.py) + 'px';
    tip.style.left = m.tip[0] + '%'; tip.style.top = m.tip[1] + '%'; bea.style.left = m.bea[0] + '%'; bea.style.top = m.bea[1] + '%';
  }

  /* ---------- escala do painel no computador: começa de perto ---------- */
  var ihm = $('ihm'), zb = $('zoom'), near = true;
  function fit() {
    var W = innerWidth, H = innerHeight;
    if (W <= 900) { ihm.style.removeProperty('--s'); return; }
    var far = Math.min(W * .6 / 1100, H * .66 / 760), close = Math.min(W * .92 / 1100, (H - 110) / 760);
    ihm.style.setProperty('--s', (near ? close : far).toFixed(3));
    ihm.style.setProperty('--y', (near ? -20 : 40) + 'px');
  }
  zb.addEventListener('click', function () {
    near = !near; zb.setAttribute('aria-pressed', String(!near)); zb.textContent = near ? T.zoomOut : T.zoomIn; fit();
  });
  zb.textContent = T.zoomOut;
  function layout() { cover(); fit(); }
  addEventListener('resize', layout); layout();

  /* ---------- faíscas da solda ---------- */
  if (reduce) return;
  var cv = $('sparks'), cx = cv.getContext('2d'), arc = $('arc');
  var W, H, dpr = Math.min(window.devicePixelRatio || 1, 2), P = [], last = 0, weldOn = false;
  function size() { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  size(); addEventListener('resize', size);
  function origin() {
    var r = tip.getBoundingClientRect(), rb = ph.getBoundingClientRect();
    arc.style.left = (r.left - rb.left + r.width / 2) + 'px'; arc.style.top = (r.top - rb.top + r.height / 2) + 'px';
    return [r.left + r.width / 2, r.top + r.height / 2];
  }
  function spawn(n, x, y, k) {
    var o = x === undefined ? origin() : [x, y], sc = k || Math.max(.7, Math.min(1.6, ph.offsetHeight / 1100));
    for (var i = 0; i < n; i++) {
      var a = -Math.PI / 2 + .35 + (Math.random() - .5) * 3.0, s = (1.5 + Math.random() * Math.random() * 9) * sc;
      P.push({ x: o[0], y: o[1], vx: Math.cos(a) * s, vy: Math.sin(a) * s - .5, life: 1, d: .011 + Math.random() * .024, b: 0, w: .7 + Math.random() * .9, sc: sc });
    }
  }
  /* cor pela temperatura: branco, amarelo, laranja, vermelho escuro */
  function col(l, a) {
    var r = 255, g, b;
    if (l > .7) { g = 235 + (l - .7) * 66; b = 150 + (l - .7) * 300; }
    else if (l > .35) { g = 150 + (l - .35) * 243; b = 40 + (l - .35) * 314; }
    else { r = 140 + l * 330; g = 40 + l * 314; b = 10; }
    return 'rgba(' + (r | 0) + ',' + (g | 0) + ',' + (b | 0) + ',' + a + ')';
  }
  function frame(ts) {
    var dt = Math.min((ts - last) / 16.7, 3) || 1; last = ts;
    cx.clearRect(0, 0, W, H);
    cx.globalCompositeOperation = 'lighter'; cx.lineCap = 'round';
    if (weldOn) spawn(4 + (Math.random() * 5 | 0));
    var floor = Math.min(H * .97, origin()[1] + ph.offsetHeight * .1);
    for (var i = P.length - 1; i >= 0; i--) {
      var p = P[i];
      p.vx *= Math.pow(.985, dt); p.vy += .2 * p.sc * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= p.d * dt;
      if (p.y > floor && p.b < 2) {
        p.y = floor; p.vy *= -.3; p.vx *= .55; p.b++;
        if (p.b === 1 && p.life > .4 && Math.random() < .35) spawn(2, p.x, p.y - 1, p.sc * .5);
      }
      if (p.life <= 0 || p.y > H || p.x < -20 || p.x > W + 20) { P.splice(i, 1); continue; }
      var sp = Math.hypot(p.vx, p.vy) || 1, L = Math.min(12 * p.sc, sp * 2.2), ux = p.vx / sp * L, uy = p.vy / sp * L, al = Math.min(1, p.life * 1.4);
      cx.strokeStyle = col(p.life, al * .22); cx.lineWidth = 3.4 * p.w;
      cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x - ux, p.y - uy); cx.stroke();
      cx.strokeStyle = col(p.life, al); cx.lineWidth = 1.1 * p.w;
      cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x - ux, p.y - uy); cx.stroke();
    }
    requestAnimationFrame(frame);
  }
  /* ciclo da solda: cordão, pausa, repete */
  function weld() {
    weldOn = true; arc.style.opacity = 1;
    var fl = setInterval(function () { arc.style.opacity = .55 + Math.random() * .45; }, 50);
    setTimeout(function () { weldOn = false; clearInterval(fl); arc.style.opacity = 0; setTimeout(weld, 700 + Math.random() * 2200); }, 700 + Math.random() * 1800);
  }
  requestAnimationFrame(frame); setTimeout(weld, 1200);
})();
