/* =====================================================================
   Portfólio Kleber Franzotti das Neves · comportamento da página
   Requisitos: RF-06 (animação do topo), RNF-AP-01 (o conteúdo nunca espera
   a animação), RNF-US-02 (com "reduzir movimento" tudo fica parado),
   RNF-SEG-01 (script em arquivo separado, sem nada inline).
   Sem bibliotecas: JavaScript puro.
   ===================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var EN = root.lang === 'en';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     1. Chuva de código no topo (canvas)
     Colunas de linhas de código descem devagar. Perto do mouse as
     linhas acendem. Com "reduzir movimento", desenha uma vez e para.
     ------------------------------------------------------------------ */
  var CODE = [
    "const dev = { nome: 'Kleber', cargo: 'desenvolvedor' };",
    "app.get('/projetos', listar);",
    "if (!pagamento.ok) throw new Erro('PagBank');",
    "await supabase.from('lojas').select('*');",
    "digitalWrite(SIRENE, HIGH);",
    "servo.write(angulo); // barreira",
    "<h1>Kleber Franzotti das Neves</h1>",
    "git commit -m 'fix: fábrica sem energia'",
    "res.status(200).json(dados);",
    "SELECT * FROM cursos WHERE ativo;",
    "npm test  // 159 passing",
    "// TODO: dormir",
    "fase = MOVENDO;",
    "queda = (2 * L * I * rho) / S;",
    "for (const p of projetos) render(p);",
    "disjuntor.rearmar();"
  ];

  var hero = document.getElementById('topo');
  var cv = document.getElementById('rain');
  var ctx = cv && cv.getContext ? cv.getContext('2d') : null;
  var cols = [], W = 0, H = 0, LH = 22;
  var mouse = { x: -999, y: -999 };
  var rainColor = getComputedStyle(root).getPropertyValue('--rain').trim() || '#ff8a3d';

  function resize() {
    if (!ctx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.max(2, Math.round(W / 330));
    cols = [];
    for (var i = 0; i < n; i++) {
      var lines = [];
      for (var j = 0; j < 14; j++) lines.push(CODE[(i * 5 + j * 3) % CODE.length].slice(0, 36));
      cols.push({ x: i * (W / n) + 8, y: -Math.random() * H, v: 0.25 + Math.random() * 0.45, lines: lines });
    }
    draw(0);
  }

  function draw(dt) {
    ctx.clearRect(0, 0, W, H);
    ctx.font = '13px "IBM Plex Mono", monospace';
    ctx.fillStyle = rainColor;
    cols.forEach(function (c) {
      if (!reduce) { c.y += c.v * dt * 0.06; if (c.y > H) c.y = -c.lines.length * LH; }
      c.lines.forEach(function (t, k) {
        var y = c.y + k * LH;
        if (y < -LH || y > H + LH) return;
        var fade = Math.min(1, Math.max(0, 1 - y / H)) * 0.9;
        var dx = mouse.x - c.x - 60, dy = mouse.y - y;
        var near = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 180);
        ctx.globalAlpha = (0.18 + near * 0.7) * fade + 0.03;
        ctx.fillText(t, c.x, y);
      });
    });
    ctx.globalAlpha = 1;
  }

  /* contador "compilando… N linhas" (ironia leve) */
  var tick = document.querySelector('#ticker b');
  var lines = 0, last = performance.now(), visible = true;

  function loop(now) {
    var dt = Math.min(64, now - last); last = now;
    if (visible) {
      draw(dt);
      lines += dt * 0.02;
      if (tick) tick.textContent = Math.floor(lines).toLocaleString(EN ? 'en-US' : 'pt-BR');
    }
    requestAnimationFrame(loop);
  }

  if (ctx) {
    hero.addEventListener('pointermove', function (e) {
      var r = cv.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    hero.addEventListener('pointerleave', function () { mouse.x = mouse.y = -999; });
    window.addEventListener('resize', resize);
    /* para de animar quando o topo sai da tela (economia de bateria) */
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(hero);
    }
    resize();
    if (!reduce) requestAnimationFrame(loop);
    else if (tick) tick.parentNode.textContent = EN ? 'compiled.' : 'compilado.';
  }

  /* ------------------------------------------------------------------
     2. Nome "compilando": letras embaralhadas viram o nome.
     O nome já está no HTML (leitor de tela e buscadores leem normal);
     a animação dura menos de 2 s (RNF-AP-01).
     ------------------------------------------------------------------ */
  var nome = document.getElementById('nome');
  if (nome && !reduce) {
    var partes = [].map.call(nome.children, function (s) { return s.textContent; });
    var texto = partes.join('');
    var glyph = '{}<>/=;()[]#$01&*';
    var spans = [];
    [].forEach.call(nome.children, function (s, i) {
      s.textContent = '';
      s.setAttribute('aria-hidden', 'true');
      partes[i].split('').forEach(function (ch) {
        var e = document.createElement('span');
        e.className = 'ch'; e.textContent = ch;
        s.appendChild(e); spans.push(e);
      });
    });
    var step = 0;
    var timer = setInterval(function () {
      step++;
      spans.forEach(function (e, i) {
        if (step >= i * 2 + 4) { e.textContent = texto[i]; e.classList.remove('scr'); }
        else { e.textContent = glyph[(Math.random() * glyph.length) | 0]; e.classList.add('scr'); }
      });
      if (step > spans.length * 2 + 4) clearInterval(timer);
    }, 45);
  }

  /* ------------------------------------------------------------------
     3. Menu: destaca a seção que está na tela
     ------------------------------------------------------------------ */
  var links = document.querySelectorAll('.nav ul a');
  if ('IntersectionObserver' in window && links.length) {
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var navObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting && byId[e.target.id]) {
          links.forEach(function (a) { a.classList.remove('on'); });
          byId[e.target.id].classList.add('on');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) navObs.observe(el);
    });
  }

  /* ------------------------------------------------------------------
     4. Fotos: abre em tamanho grande, fecha com Esc, clique ou botão
     ------------------------------------------------------------------ */
  var lb = document.getElementById('lb');
  if (lb) {
    var lbImg = lb.querySelector('img'), lbTxt = lb.querySelector('p'), lbX = lb.querySelector('.x');
    var lastBtn = null;
    function fechar() { lb.hidden = true; document.body.style.overflow = ''; if (lastBtn) lastBtn.focus(); }
    document.querySelectorAll('.gal button').forEach(function (b) {
      b.addEventListener('click', function () {
        var img = b.querySelector('img');
        lastBtn = b;
        lbImg.src = img.src; lbImg.alt = img.alt;
        lbTxt.textContent = b.parentNode.querySelector('figcaption').textContent;
        lb.hidden = false; document.body.style.overflow = 'hidden';
        lbX.focus();
      });
    });
    lbX.addEventListener('click', fechar);
    lb.addEventListener('click', function (e) { if (e.target === lb) fechar(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) fechar(); });
  }

  /* ------------------------------------------------------------------
     5. Botões "copiar" no contato
     ------------------------------------------------------------------ */
  /* se o navegador recusar a cópia, seleciona o texto para o visitante copiar */
  function selecionar(b) {
    var alvo = b.previousElementSibling;
    if (!alvo) return;
    var r = document.createRange(); r.selectNodeContents(alvo);
    var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
  }
  document.querySelectorAll('.copy').forEach(function (b) {
    b.addEventListener('click', function () {
      var txt = b.getAttribute('data-copy');
      var ok = EN ? 'copied' : 'copiado';
      var orig = b.textContent;
      function done() { b.textContent = ok; setTimeout(function () { b.textContent = orig; }, 1500); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(done, function () { selecionar(b); });
      } else {
        selecionar(b);
      }
    });
  });
})();
