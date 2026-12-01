/* =====================================================================
   Portfólio Kleber Franzotti das Neves · sons da IHM

   Todos os sons são criados na hora pelo próprio navegador (Web Audio API):
   não há nenhum arquivo de áudio, nem de terceiros. Cada som é um
   oscilador (bip) ou um pedaço de ruído (clique, motor), com volume
   baixo e um envelope curto (sobe rápido e desce rápido), para não
   incomodar ninguém.

   LIMITE DOS NAVEGADORES (importante):
   Chrome, Safari, Firefox e Edge NÃO deixam uma página tocar som antes
   de o visitante clicar, tocar ou apertar uma tecla nela. Por isso:
     - o clique em ENTRAR (abertura) é o que "destrava" o áudio, e a
       partida do painel pode ter os bips;
     - quem volta ao site na mesma sessão não vê a abertura: a partida
       fica muda, e o som começa no primeiro botão que a pessoa apertar.
   No iPhone, com a chave do silencioso ligada, a Web Audio também fica muda.

   O botão SOM (rodapé do monitor) liga e desliga tudo. A escolha fica
   guardada no navegador do visitante (localStorage, chave 'kf-som').
   Começa ligado, mas nada toca sem um clique, como explicado acima.

   Uso pelo ihm.js:  SOM.toca('tecla')  ·  SOM.ligado()  ·  SOM.alterna()
   Requisitos: RNF-SEG-01 (arquivo separado, sem script no HTML),
   RNF-LEG-01 (localStorage guarda só "0" ou "1"; não é cookie nem dado pessoal).
   ===================================================================== */
(function () {
  'use strict';

  var CHAVE = 'kf-som';     /* nome usado no localStorage */
  var VOLUME = 0.32;        /* volume geral (0 a 1). Para deixar tudo mais baixo, diminua só este número. */
  var ctx = null;           /* o "motor" de áudio; só é criado no primeiro clique */
  var mestre = null;        /* controle de volume geral, por onde passam todos os sons */
  var VOL_SIRENE = 0.55;    /* volume da sirene da emergência (bem mais alta que o resto, de propósito) */

  /* Lê a escolha guardada. try/catch porque o localStorage pode estar
     bloqueado (aba anônima, cookies bloqueados): aí vale o padrão, ligado. */
  var ligado = true;
  try { ligado = localStorage.getItem(CHAVE) !== '0'; } catch (e) { /* sem armazenamento: fica ligado */ }

  /* Cria (ou acorda) o motor de áudio. Só funciona de verdade quando é
     chamado dentro de um clique ou tecla do visitante. Devolve false se
     o navegador não tiver Web Audio. */
  function prepara() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    if (!ctx) {
      ctx = new AC();
      mestre = ctx.createGain();
      mestre.gain.value = VOLUME;
      mestre.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  }

  /* Bip: um tom puro (freq em Hz) que dura "dur" segundos, começando
     "quando" segundos a partir de agora. vol = volume relativo (0 a 1). */
  function bip(freq, dur, vol, quando, forma) {
    var t = ctx.currentTime + (quando || 0);
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = forma || 'sine';
    o.frequency.value = freq;
    /* envelope: sobe em 5 ms, segura, desce até quase zero no fim (sem estalo) */
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.005);
    g.gain.setValueAtTime(vol, t + dur * 0.6);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(mestre);
    o.start(t); o.stop(t + dur + 0.02);
  }

  /* Ruído: chiado curto passando por um filtro. Com filtro "bandpass" agudo e
     duração de poucos milissegundos vira um clique mecânico; com "lowpass"
     grave e duração longa vira o ronco do motor do portão. */
  function ruido(dur, vol, filtro, freq, quando, q) {
    var t = ctx.currentTime + (quando || 0);
    var n = Math.max(1, Math.floor(ctx.sampleRate * dur));
    var buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = buf;
    f.type = filtro; f.frequency.value = freq; f.Q.value = q || 1;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(mestre);
    s.start(t); s.stop(t + dur + 0.02);
  }

  /* Catálogo dos sons. Cada nome é usado pelo ihm.js. */
  var SONS = {
    /* tecla física da moldura e botão de café: clique seco de botão de comando */
    tecla: function () { ruido(0.025, 0.9, 'bandpass', 3200, 0, 2.5); ruido(0.03, 0.5, 'bandpass', 1400, 0.035, 3); },
    /* toque na tela (botões dentro da tela): bip curto e agudo, como IHM de verdade */
    toque: function () { bip(2300, 0.045, 0.22, 0, 'square'); },
    /* chave seletora e potenciômetro: estalo de catraca */
    chave: function () { ruido(0.02, 1, 'highpass', 2500, 0); ruido(0.02, 0.6, 'highpass', 2000, 0.05); },
    /* botão de emergência: batida mais grave e mais forte (a sirene é o som "sirene", logo abaixo) */
    cogumelo: function () { ruido(0.07, 1, 'lowpass', 900, 0); bip(110, 0.09, 0.4, 0, 'triangle'); },
    /* Sirene da emergência: alarme de porta de cadeia abrindo (pedido do
       Kleber, 01/12/2026). Metálico, estridente e bem mais alto que os outros
       sons, mas só toca quando o visitante aperta a emergência. Dura 1,6 s:
         - campainha: tom com modulação de frequência (FM) em proporção
           "torta" (1,41), que soa como metal batendo, e não como bip limpo;
         - zumbido: onda quadrada grave e áspera, como a cigarra da porta;
         - as duas camadas ligam e desligam 13 vezes por segundo (tremolo),
           o "trrrrim" de campainha de alarme;
         - no fim, a pancada metálica da trava abrindo.
       Passa por um compressor (limitador) antes da saída, para ficar alto
       sem estourar (distorcer). Não passa pelo VOLUME geral: tem o próprio,
       VOL_SIRENE, logo abaixo do catálogo. */
    sirene: function () {
      var t = ctx.currentTime, DUR = 1.6;
      var lim = ctx.createDynamicsCompressor();          /* limitador: segura os picos */
      lim.threshold.value = -12; lim.ratio.value = 12; lim.attack.value = 0.002; lim.release.value = 0.1;
      var sai = ctx.createGain();
      sai.gain.value = VOL_SIRENE;
      lim.connect(sai); sai.connect(ctx.destination);

      /* envelope geral: entra rápido, segura, sai em 0,15 s */
      var env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t);
      env.gain.exponentialRampToValueAtTime(1, t + 0.02);
      env.gain.setValueAtTime(1, t + DUR - 0.15);
      env.gain.exponentialRampToValueAtTime(0.0001, t + DUR);

      /* tremolo: liga/desliga 13 vezes por segundo */
      var trem = ctx.createGain(), lfo = ctx.createOscillator(), prof = ctx.createGain();
      trem.gain.value = 0.5; lfo.type = 'square'; lfo.frequency.value = 13; prof.gain.value = 0.5;
      lfo.connect(prof); prof.connect(trem.gain);
      trem.connect(env); env.connect(lim);

      /* campainha metálica (FM) */
      var car = ctx.createOscillator(), mod = ctx.createOscillator(), ind = ctx.createGain(), gC = ctx.createGain();
      car.frequency.value = 1480; mod.frequency.value = 1480 * 1.41; ind.gain.value = 900; gC.gain.value = 0.55;
      mod.connect(ind); ind.connect(car.frequency); car.connect(gC); gC.connect(trem);

      /* zumbido áspero (quadrada grave, filtrada para ficar "de cigarra") */
      var bz = ctx.createOscillator(), fb = ctx.createBiquadFilter(), gB = ctx.createGain();
      bz.type = 'square'; bz.frequency.value = 190; fb.type = 'bandpass'; fb.frequency.value = 1600; fb.Q.value = 0.9; gB.gain.value = 0.6;
      bz.connect(fb); fb.connect(gB); gB.connect(trem);

      [lfo, car, mod, bz].forEach(function (o) { o.start(t); o.stop(t + DUR + 0.05); });

      /* pancada da trava no fim: chiado grave curto + um "dóin" metálico */
      var tk = ctx.createOscillator(), tm = ctx.createOscillator(), ti = ctx.createGain(), tg = ctx.createGain();
      tk.frequency.value = 340; tm.frequency.value = 340 * 2.76; ti.gain.value = 500;
      tg.gain.setValueAtTime(0.0001, t + DUR);
      tg.gain.exponentialRampToValueAtTime(0.7, t + DUR + 0.005);
      tg.gain.exponentialRampToValueAtTime(0.0001, t + DUR + 0.35);
      tm.connect(ti); ti.connect(tk.frequency); tk.connect(tg); tg.connect(lim);
      tk.start(t + DUR); tm.start(t + DUR); tk.stop(t + DUR + 0.4); tm.stop(t + DUR + 0.4);
      ruido(0.12, 1.2, 'lowpass', 600, DUR);
    },
    /* café crítico: três bips curtos em sequência (pip-pip-pip) */
    alarme: function () { bip(1760, 0.08, 0.15, 0, 'square'); bip(1760, 0.08, 0.15, 0.17, 'square'); bip(1760, 0.08, 0.15, 0.34, 'square'); },
    /* ENTRAR: clique de botão iluminado */
    entrar: function () { ruido(0.03, 1, 'bandpass', 2600, 0, 2); bip(660, 0.06, 0.12, 0.02, 'sine'); },
    /* portão: ronco do motor (1 s) e a pancada da trava no fim */
    portao: function () { ruido(1.0, 0.55, 'lowpass', 260, 0.05, 0.8); ruido(0.12, 0.8, 'lowpass', 500, 0.0); ruido(0.12, 0.6, 'lowpass', 400, 1.0); },
    /* painel encaixando na frente do visitante */
    encaixe: function () { ruido(0.05, 0.9, 'lowpass', 700, 0); ruido(0.03, 0.6, 'bandpass', 2200, 0.06, 2); },
    /* tubo ligando: estalo grave + um bip de partida (o "POST" dos computadores antigos) */
    liga: function () { ruido(0.06, 0.6, 'lowpass', 300, 0); bip(1000, 0.09, 0.16, 0.25); },
    /* partida terminou: dois bips subindo, "pronto" */
    pronto: function () { bip(880, 0.07, 0.14, 0); bip(1320, 0.09, 0.14, 0.1); }
  };

  /* Todo toque ou tecla do visitante destrava (ou acorda) o áudio.
     "capture: true" faz isto rodar antes dos botões, para o primeiro
     clique já sair com som. ultimoGesto guarda quando foi o último. */
  var ultimoGesto = -1e9;
  ['pointerdown', 'keydown'].forEach(function (ev) {
    document.addEventListener(ev, function () {
      ultimoGesto = performance.now();
      if (ligado) prepara();
    }, { capture: true, passive: true });
  });

  /* Toca um som do catálogo, se o som estiver ligado e o navegador deixar.
     O motor de áudio só é usado se estiver rodando, ou se acabou de ser
     acordado por um clique (até 1,5 s atrás: o "resume" leva alguns ms).
     Sem isso, um som pedido antes de qualquer clique ficaria na fila e
     tocaria atrasado, fora de hora, no primeiro clique. */
  function toca(nome) {
    if (!ligado || !SONS[nome] || !ctx) return;
    var acordando = ctx.state === 'suspended' && performance.now() - ultimoGesto < 1500;
    if (ctx.state !== 'running' && !acordando) return;
    try { SONS[nome](); } catch (e) { /* som é enfeite: um erro aqui nunca pode travar a IHM */ }
  }

  /* Liga/desliga e guarda a escolha. Devolve o novo estado. */
  function alterna() {
    ligado = !ligado;
    try { localStorage.setItem(CHAVE, ligado ? '1' : '0'); } catch (e) { /* sem armazenamento: vale só nesta visita */ }
    if (ligado) { prepara(); toca('tecla'); }   /* um clique de confirmação ao ligar */
    return ligado;
  }

  window.SOM = {
    toca: toca,
    alterna: alterna,
    ligado: function () { return ligado; },
    destrava: prepara                        /* chamar dentro de um clique para liberar o áudio */
  };
})();
