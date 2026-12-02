/* =====================================================================
   Portfólio Kleber Franzotti das Neves · lógica da IHM (PT e EN)

   O que este arquivo faz, na ordem em que aparece:
     1. Prepara o básico (textos do idioma, atalhos, "reduzir movimento").
     2. Monta a tela inicial (Início), que tem o medidor de café.
     3. Cria as teclas da moldura (0 a 7) e a troca de telas.
     4. Liga os controles do painel: toque na tela, voltar, emergência,
        chave de idioma, potenciômetro de texto e teclado.
     5. Relógio da barra de status e o café que vai acabando.
     6. Configuração escondida: segurar o relógio por 10 s.
     7. Abertura (portão com ENTRAR), chegada do painel e partida do sistema.
     4c. (dentro do 4) Sons dos botões e botão de som (sons em som.js).
     8. Cena de fundo: posiciona a foto do galpão.
     9. Tamanho do painel no computador (de perto ou de longe).
    10. Faíscas da solda, desenhadas num <canvas>.

   De onde vêm os textos: ihm-pt.js ou ihm-en.js (carregado antes deste)
   cria o objeto window.IHM com três partes:
     T   = textos soltos (títulos, alarmes, rótulos)
     NAV = lista das telas: [id, rótulo curto, rótulo longo opcional]
     S   = telas: S[id] = [título da barra, função que devolve o HTML]

   Requisitos: RF-01 (telas Início, Sobre, Projetos, Em campo, Histórico,
   Habilidades, Manual, Contato), RF-03 (troca PT | EN pela chave de idioma),
   RF-06 (IHM em tela de tubo), RNF-SEG-01 (sem script dentro do HTML;
   nenhum style="" em HTML gerado: larguras e posições são aplicadas pelo
   CSSOM, que a política de segurança permite), RNF-ACE (com "reduzir
   movimento" ligado no sistema, não há abertura, giro, partida nem faíscas).
   ===================================================================== */
(function () {
  'use strict';

  /* =================================================================
     1. Básico
     ================================================================= */

  /* Sem o arquivo de textos não há o que mostrar: para aqui.
     (O HTML já tem um aviso <noscript> e o link para a versão simples.) */
  var C = window.IHM;
  if (!C) return;
  var T = C.T, S = C.S, NAV = C.NAV;

  /* Caminho até a raiz do site: '' em português, '../' em inglês (/en/).
     Vem do atributo data-base da tag <html>, escrito pelo gen_ihm.py. */
  var BASE = document.documentElement.getAttribute('data-base') || '';

  /* true quando o visitante pediu ao sistema para reduzir movimento */
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Sons (assets/js/som.js). Se o arquivo não carregar, um "SOM" mudo
     ocupa o lugar e a IHM funciona igual, só que em silêncio. */
  var SOM = window.SOM || { toca: function () {}, alterna: function () { return false; }, ligado: function () { return false; }, destrava: function () {} };

  /* atalho: $('id') em vez de document.getElementById('id') */
  var $ = function (id) { return document.getElementById(id); };

  /* Estado geral da IHM */
  var cur = 'home';      /* id da tela que está aparecendo agora */
  var cafe = 87;         /* nível de café em %: só uma brincadeira */
  /* Modo de teste: ?cafe-rapido no endereço começa o café em 15% (pedido
     do Kleber), para ver e ouvir o alarme crítico em ~12 s, sem esperar 3 minutos. */
  if (/[?&]cafe-rapido\b/.test(location.search)) cafe = 15;
  var CAFE_BAIXO = 25;   /* abaixo disto: alarme amarelo (ALM 03), lâmpada CAFÉ acesa */
  var CAFE_CRIT = 10;    /* deste valor para baixo: alarme vermelho (ALM 04), medidor vermelho, ALM piscando.
                            Para mudar o ponto do alarme (ex.: 5%), troque só este número. */
  var gamer = false;     /* true enquanto o modo escondido (item 6) está ligado */
  var booted = false;    /* true depois que a animação de partida termina */

  /* =================================================================
     2. Tela inicial
     Fica aqui, e não em ihm-pt.js/ihm-en.js, porque precisa do nível
     de café, que muda o tempo todo.
     ================================================================= */

  /* Medidor de café. Só mostra o nível: quem reabastece é o botão
     "reabastecer café" na coluna de comando (#refill, criado no gen_ihm.py).
     .ta = selo "ALM 04" dentro do próprio medidor, que só aparece no nível crítico.
     Ele existe porque, no celular, a linha de alarme e as lâmpadas ficam abaixo
     da tela inicial: sem o selo, quem olha o medidor não vê alarme nenhum. */
  function cafeTile() {
    return '<div class="tile' + (cafe < CAFE_BAIXO ? ' low' : '') + (cafe <= CAFE_CRIT ? ' empty' : '') + '" id="tcafe">' +
      '<small>' + T.cafe + '</small>' +
      '<strong>' + cafe + '<em>%</em></strong>' +
      '<span class="ta">ALM 04</span>' +              /* selo de alarme; só aparece com a classe .empty */
      '<span class="m"><i></i></span>' +             /* barra; a largura é ajustada em paintCafe() */
      '</div>';
  }

  /* Botões de toque dentro da tela, um para cada tela menos o Início.
     O número mostrado é o mesmo da tecla da moldura (1 a 7). */
  function touch() {
    return '<div class="touch">' + NAV.slice(1).map(function (n, i) {
      return '<button type="button" data-s="' + n[0] + '"><b>' + (i + 1) + '</b>' + (n[2] || n[1]) + '</button>';
    }).join('') + '</div>';
  }

  S.home = [T.homeTitle, function () {
    return '<p class="k">' + T.homeKick + '</p>' +
      '<h1>Kleber<br><span>Franzotti das Neves</span></h1>' +   /* sobrenome num <span> para não quebrar no meio */
      '<p class="role">' + T.role + '</p>' +
      '<div class="tiles">' +
        T.tiles.map(function (x) { return '<div class="tile"><small>' + x[0] + '</small><strong>' + x[1] + '</strong></div>'; }).join('') +
        cafeTile() +
      '</div>' +
      touch() +
      '<p class="avail">' + T.avail + '</p>' +
      '<p class="hintk">' + T.homeHint + '</p>';
  }];

  /* =================================================================
     3. Teclas da moldura e troca de telas
     ================================================================= */

  /* Elementos fixos da IHM (todos existem no HTML gerado por gen_ihm.py) */
  var view = $('view');      /* área de conteúdo da tela */
  var t = $('t');            /* título na barra de status */
  var back = $('back');      /* botão "◂ início" na barra de status */
  var alm = $('alm');        /* linha de alarme, embaixo da tela */
  var py = $('py');          /* lâmpada piloto amarela (café baixo) */
  var pr = $('pr');          /* lâmpada piloto vermelha (emergência; pisca com o café vazio) */
  var estop = $('estop');    /* botão de emergência */
  var painel = $('ihm');     /* o painel inteiro (<main>); antes tinha 3 nomes: ihm, ihmEl e ihmPainel */
  var refill = $('refill');  /* botão "reabastecer café" (antes era buscado de novo a cada 2,5 s) */
  var chip = document.querySelector('.sbar .chip');   /* chip AUTO/MANUAL da barra de status */
  var anuncio = $('anuncio'); /* aviso invisível para leitor de tela (aria-live), ver anuncia() */

  /* Leitor de tela: avisa SÓ o título da tela nova (ex.: "TELA 01 · SOBRE").
     Antes, a área inteira da tela (#view) tinha aria-live: a cada troca o leitor
     lia a tela toda de uma vez, e na tela inicial falava o nível do café a cada
     2,5 s ("86 %", "85 %"...). Agora a #view não avisa nada sozinha; quem quiser
     o conteúdo navega por ele normalmente (setas, Tab, títulos).
     Esvazia e escreve no quadro seguinte: se o texto fosse igual ao anterior
     (voltar para a mesma tela), sem esvaziar o leitor não falaria de novo. */
  function anuncia(txt) {
    if (!anuncio) return;                                /* HTML antigo sem o aviso: não faz nada */
    anuncio.textContent = '';
    requestAnimationFrame(function () { anuncio.textContent = txt; });
  }

  /* Cria uma tecla para cada tela: 0 a 3 à esquerda do tubo, 4 a 7 à direita */
  var keys = [];
  NAV.forEach(function (n, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'pb';
    b.setAttribute('data-s', n[0]);
    b.setAttribute('aria-label', n[2] || n[1]);
    b.innerHTML = '<span class="col"><span class="cap">' + i + '</span></span><span class="lb">' + n[1] + '</span>';
    (i < 4 ? $('skl') : $('skr')).appendChild(b);
    keys.push(b);
  });

  /* Mostra a tela k. Todo o resto (teclas acesas, lâmpadas, alarme)
     é atualizado a partir daqui, para nunca ficar fora de sincronia. */
  function show(k) {
    if (!S[k]) return;                                   /* tela que não existe: ignora */
    if (k !== 'gamer' && k !== 'cfg' && gamer) setGamer(false);   /* sair do modo escondido ao ir para outra tela */
    cur = k;
    t.textContent = S[k][0];
    view.innerHTML = S[k][1](BASE) +                     /* BASE serve para os links de imagem nas telas */
      '<div class="more" aria-hidden="true" data-t="' + (T.more || '▼') + '"></div>';   /* aviso "tem mais embaixo" (ver moreCheck) */
    view.scrollTop = 0;

    /* Reinicia a animação de troca de tela: tira a classe, força o
       navegador a recalcular (offsetWidth) e põe de novo. */
    if (!reduce) { view.classList.remove('swap'); void view.offsetWidth; view.classList.add('swap'); }

    keys.forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-s') === k); });
    back.hidden = k === 'home';
    pr.classList.toggle('on', k === 'estop');            /* lâmpada vermelha acesa na emergência */
    estop.classList.toggle('latched', k === 'estop');    /* botão fica "travado" afundado */
    paintCafe();
    setAlm();
    anuncia(S[k][0]);                                    /* leitor de tela fala só o título da tela */
  }

  /* Escolhe a mensagem da linha de alarme. A ordem é a prioridade:
     emergência > modo escondido > café crítico (<= CAFE_CRIT) > café baixo > tudo certo.
     Café crítico usa a classe "crit": linha toda em vermelho e rótulo piscando (ver ihm.css).
     Não bloqueia nenhum botão. O som do café crítico fica em bipaCafe() (seção 5). */
  function setAlm() {
    if (cur === 'estop') { alm.className = 'alm'; alm.innerHTML = T.almStop; return; }
    if (gamer) { alm.className = 'alm'; alm.innerHTML = T.egg.alm; return; }
    if (cafe <= CAFE_CRIT) { alm.className = 'alm crit'; alm.innerHTML = T.almCafe0; }
    else if (cafe < CAFE_BAIXO) { alm.className = 'alm'; alm.innerHTML = T.almCafe; }
    else { alm.className = 'alm ok'; alm.innerHTML = T.almOk; }
  }

  /* Usado pelo teclado: afunda a tecla por 120 ms, para o visitante ver
     qual botão do painel corresponde à tecla que apertou. */
  function press(b, k) {
    SOM.toca('tecla');
    b.classList.add('down');
    setTimeout(function () { b.classList.remove('down'); }, 120);
    show(k);
  }
  keys.forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-s')); }); });

  /* =================================================================
     4. Controles do painel
     ================================================================= */

  /* Toque na tela. Um único "ouvinte" na área de conteúdo serve para
     todos os botões que aparecem lá dentro, mesmo os criados depois. */
  view.addEventListener('click', function (e) {
    if (e.target.closest('#unegg')) { exitGamer(); return; }             /* "voltar à operação" do modo jogador (seção 6) */
    var b = e.target.closest('[data-s]');
    if (b) show(b.getAttribute('data-s'));                               /* botão que leva a outra tela */
  });

  /* Botão "reabastecer café" na coluna de comando: enche o café para 100%,
     apaga as lâmpadas de café e limpa o alarme (baixo ou vazio). */
  refill.addEventListener('click', function () { cafe = 100; paintCafe(); setAlm(); bipaCafe(); });
  back.addEventListener('click', function () { show('home'); });

  /* Emergência: aperta para abrir a tela de contato urgente, aperta de novo para voltar */
  estop.addEventListener('click', function () {
    var abrindo = cur !== 'estop';
    show(abrindo ? 'estop' : 'home');
    if (abrindo) SOM.toca('sirene');                     /* um toque curto de sirene, só ao apertar (não ao soltar) */
  });

  /* Chave seletora de idioma: gira, avisa no alarme e abre a outra versão.
     A espera de 450 ms é só para dar tempo de ver a chave girar. */
  var sel = $('sel');
  sel.addEventListener('click', function () {
    sel.style.setProperty('--a', T.lang === 'pt' ? '40deg' : '-40deg');   /* --a = ângulo do manípulo, usado no CSS */
    $('pt').classList.toggle('on', T.lang !== 'pt');
    $('en').classList.toggle('on', T.lang === 'pt');
    alm.className = 'alm';
    alm.innerHTML = T.almLang;
    /* Recado para a página do outro idioma: "pule a partida". Quem troca de
       idioma já viu o painel ligar; repetir os ~2 s de BIOS só atrasava.
       sessionStorage some ao fechar a aba; try/catch porque pode estar bloqueado. */
    try { sessionStorage.setItem('kf-pula-partida', '1'); } catch (e) { /* sem armazenamento: a partida aparece, sem problema */ }
    setTimeout(function () { location.href = T.otherLang; }, reduce ? 0 : 450);
  });
  sel.style.setProperty('--a', T.lang === 'pt' ? '-40deg' : '40deg');     /* posição inicial: idioma atual */

  /* Potenciômetro: cada clique passa para o próximo tamanho de texto.
     Cada posição: [classe CSS na tela, ângulo do manípulo, valor falado ao leitor de tela] */
  var pot = $('pot');
  var Z = [['z-s', '-120deg', '90%'], ['', '0deg', '100%'], ['z-l', '120deg', '115%']];
  var zi = 1;                                            /* começa em 100% */
  pot.style.setProperty('--a', '0deg');
  pot.addEventListener('click', function () {
    zi = (zi + 1) % 3;                                   /* 90 → 100 → 115 → 90 ... */
    view.classList.remove('z-s', 'z-l');
    if (Z[zi][0]) view.classList.add(Z[zi][0]);
    pot.style.setProperty('--a', Z[zi][1]);
    pot.setAttribute('aria-label', T.potAria.replace('%s', Z[zi][2]));
    for (var j = 0; j < 3; j++) $('z' + j).classList.toggle('on', j === zi);   /* acende o número da escala */
  });

  /* Teclado: 0 a 7 trocam de tela, Esc volta ao início.
     Durante a animação de partida, qualquer tecla pula a animação. */
  var order = NAV.map(function (n) { return n[0]; });
  document.addEventListener('keydown', function (e) {
    if (etapa === 'portao' || etapa === 'abrindo') return;   /* no portão, só o botão ENTRAR (Enter/espaço) vale */
    if (!booted) { pular(); return; }
    if (e.target.closest && e.target.closest('input, textarea')) return;   /* não atrapalhar quem estiver digitando */
    var n = '01234567'.indexOf(e.key);
    if (n >= 0 && !e.ctrlKey && !e.metaKey && !e.altKey) { press(keys[n], order[n]); }   /* Ctrl+1 etc. ficam com o navegador */
    else if (e.key === 'Escape') { press(keys[0], 'home'); }
  });

  /* Sons dos botões: um único "ouvinte" no documento escolhe o som pelo
     tipo de botão. Teclas físicas e café = clique seco; chaves giratórias =
     catraca; emergência = batida grave; botões DENTRO da tela = bip de toque.
     (O próprio botão de som toca o seu clique em SOM.alterna().) */
  document.addEventListener('click', function (e) {
    var el = e.target;
    if (!el.closest || !booted) return;
    if (el.closest('.sk .pb, #refill')) SOM.toca('tecla');
    else if (el.closest('.dial')) SOM.toca('chave');
    else if (el.closest('#estop')) SOM.toca('cogumelo');
    else if (el.closest('#view button, #view [data-s], #view a, #back')) SOM.toca('toque');
  });

  /* Botão de som (rodapé do monitor): liga/desliga e guarda a escolha.
     Desligado: o LED apaga (classe .off no CSS) e o leitor de tela avisa. */
  var somBtn = $('som');
  function pintaSom() {
    var on = SOM.ligado();
    somBtn.classList.toggle('off', !on);
    somBtn.setAttribute('aria-pressed', String(on));
    somBtn.setAttribute('aria-label', on ? T.somOn : T.somOff);
  }
  if (somBtn) {
    somBtn.addEventListener('click', function () { SOM.alterna(); pintaSom(); });
    pintaSom();
  }

  /* =================================================================
     4b. Rolagem do conteúdo da tela
     No computador a página não rola (body com overflow: hidden): quem rola
     é só a área de conteúdo (#view). Assim dá para pôr mais texto numa tela
     sem a IHM crescer. No celular a tela cresce e a página rola normal,
     então nada disto atrapalha (a #view nunca fica maior que o conteúdo).
     ================================================================= */

  /* Tem conteúdo escondido? (sobra de 4 px para arredondamento do zoom) */
  function overflows() { return view.scrollHeight - view.clientHeight > 4; }

  /* Mostra o aviso "▼ role para ver mais" só quando ainda há conteúdo
     abaixo. A classe "more-on" na #view acende o aviso (ver ihm.css). */
  function moreCheck() {
    var left = view.scrollHeight - view.clientHeight - view.scrollTop;   /* pixels que faltam rolar */
    view.classList.toggle('more-on', overflows() && left > 8);
  }
  view.addEventListener('scroll', moreCheck, { passive: true });
  window.addEventListener('resize', moreCheck);
  /* Depois de cada troca de tela: espera o navegador desenhar e as fotos carregarem */
  new MutationObserver(function () {
    requestAnimationFrame(moreCheck);
    view.querySelectorAll('img').forEach(function (im) { im.addEventListener('load', moreCheck, { once: true }); });
  }).observe(view, { childList: true });

  /* Roda do mouse em qualquer lugar da IHM (moldura, teclas, fundo) também
     rola a tela. Em cima da própria #view o navegador já rola sozinho. */
  document.addEventListener('wheel', function (e) {
    if (!overflows() || view.contains(e.target)) return;
    view.scrollTop += e.deltaY;
  }, { passive: true });

  /* Teclado: setas, PageUp/PageDown, Home/End rolam a tela.
     (As teclas 0 a 7 e Esc continuam trocando de tela, no bloco acima.) */
  var STEP = { ArrowDown: 60, ArrowUp: -60, PageDown: 0.85, PageUp: -0.85 };
  document.addEventListener('keydown', function (e) {
    if (!booted || !overflows() || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest && e.target.closest('input, textarea, #view')) return;   /* dentro da #view o navegador já cuida */
    var d = STEP[e.key];
    if (e.key === 'Home') view.scrollTop = 0;
    else if (e.key === 'End') view.scrollTop = view.scrollHeight;
    else if (d) view.scrollTop += Math.abs(d) < 1 ? d * view.clientHeight : d;   /* Page = 85% da altura da tela */
    else return;
    e.preventDefault();
  });

  /* =================================================================
     5. Relógio e café
     ================================================================= */

  /* Relógio da barra de status, no formato do idioma (pt-BR ou en-US).
     Atualiza a cada 10 s: só mostra horas e minutos. */
  function clk() { $('clk').textContent = new Date().toLocaleTimeString(T.locale, { hour: '2-digit', minute: '2-digit' }); }
  clk();
  setInterval(clk, 10000);

  /* Atualiza tudo o que mostra o café: lâmpadas e medidor (se a tela inicial estiver aberta).
     Abaixo de CAFE_BAIXO: lâmpada amarela acesa. Em CAFE_CRIT ou menos: a lâmpada vermelha (ALM) também pisca,
     a não ser que a emergência esteja acionada (aí ela fica acesa fixa, como antes). */
  function paintCafe() {
    py.classList.toggle('on', cafe < CAFE_BAIXO);
    pr.classList.toggle('blink', cafe <= CAFE_CRIT && cur !== 'estop');
    refill.classList.toggle('low', cafe < CAFE_BAIXO);   /* lente do botão de café acende amarela */
    var tc = $('tcafe');
    if (tc) {
      tc.querySelector('strong').innerHTML = cafe + '<em>%</em>';
      tc.querySelector('.m i').style.width = cafe + '%';
      tc.classList.toggle('low', cafe < CAFE_BAIXO);
      tc.classList.toggle('empty', cafe <= CAFE_CRIT);  /* número e barra em vermelho */
    }
  }

  /* O café baixa 1% a cada 2,5 s até zerar (de 87% até 10% leva uns 3 minutos).
     Ao passar de 25% para 24%, aparece o alarme "café baixo"; em 10%, o alarme
     crítico. A linha de alarme é recalculada a cada passo, para nunca ficar
     com a mensagem errada. É uma piada, não um dado real. */
  setInterval(function () {
    bipaCafe();                                          /* confere o alarme sonoro (bipa uma vez só ao entrar no crítico) */
    if (cafe <= 0) return;
    cafe -= 1;
    paintCafe();
    setAlm();
  }, 2500);

  /* Alarme sonoro do café crítico: 3 bips (pip-pip-pip) UMA vez só, quando
     o café chega ao alarme vermelho (CAFE_CRIT). Não repete: o alarme continua
     visível (linha vermelha, lâmpada ALM piscando, selo no medidor), mas em
     silêncio, para não incomodar quem está lendo o site com calma.
     (Até 02/12/2026 repetia a cada 30 s; mudou na revisão completa, decisão 27.)
     Ao reabastecer, a trava solta e o próximo alarme bipa de novo.
     Respeita o botão SOM e, como todo som, só toca se o visitante já clicou na página. */
  var bipou = false;           /* true depois que este alarme já bipou */
  function bipaCafe() {
    if (cafe > CAFE_CRIT) { bipou = false; return; }           /* fora do alarme: solta a trava para o próximo */
    if (bipou) return;                                         /* já bipou neste alarme: fica quieto */
    bipou = true;
    SOM.toca('alarme');
  }

  /* =================================================================
     6. Configuração escondida
     Como em IHM de CLP, segurar um ponto da tela por 10 s abre a
     configuração de técnico. Aqui o ponto é o relógio.
     Uma barra fina mostra o progresso, mas só depois de 1 s, para
     não chamar atenção de quem só tocou de passagem.
     ================================================================= */

  /* Links dos perfis de jogo (abrem em nova aba).
     steam = perfil do Kleber na Steam, pelo número da conta (Steam ID 64),
             que não muda mesmo se ele trocar o nome de perfil.
     discord = convite permanente ("nunca expira") para o servidor do Kleber
               no Discord. Se trocar, crie o convite novo também como
               "nunca expira": o padrão do Discord vence em 7 dias.
     Vazio = o botão aparece desligado, com "link em breve". */
  var GAMER = {
    steam: 'https://steamcommunity.com/profiles/76561198368001851',
    discord: 'https://discord.gg/v83Qt6ZhgR'
  };

  var E = T.egg;            /* textos desta parte, em ihm-pt.js / ihm-en.js */
  var HOLD = 10000;         /* tempo que precisa segurar, em ms */
  var holdT = 0;            /* momento em que começou a segurar (0 = não está segurando) */
  var holdRaf = 0;          /* id do requestAnimationFrame, para poder cancelar */
  var ck = $('clk');

  /* Barra de progresso, criada aqui para não aparecer no HTML.
     Fica embaixo da barra de status (o "avô" do relógio é a tela). */
  var hb = document.createElement('div');
  hb.className = 'holdbar';
  hb.innerHTML = '<i></i>';
  ck.parentNode.parentNode.appendChild(hb);

  /* Soltou ou cancelou: zera tudo */
  function holdStop() {
    holdT = 0;
    cancelAnimationFrame(holdRaf);
    hb.classList.remove('on');
    hb.firstChild.style.width = '0%';
  }

  /* Roda a cada quadro enquanto o dedo/mouse está no relógio */
  function holdTick() {
    var p = (performance.now() - holdT) / HOLD;          /* 0 a 1 */
    if (p > .1) hb.classList.add('on');                  /* passou de 1 s: mostra a barra */
    hb.firstChild.style.width = Math.min(p, 1) * 100 + '%';
    if (p >= 1) { holdStop(); openCfg(); return; }
    holdRaf = requestAnimationFrame(holdTick);
  }

  /* Área de segurar: o chip AUTO e o relógio juntos (alvo maior, mais fácil com o mouse).
     pointerdown serve para mouse, toque e caneta. Com mouse, só o botão esquerdo conta. */
  [ck, chip].forEach(function (el) {
    if (!el) return;
    el.classList.add('hold');
    el.addEventListener('pointerdown', function (e) {
      if (!booted || gamer || holdT || (e.pointerType === 'mouse' && e.button !== 0)) return;
      e.preventDefault();                                 /* não começa seleção de texto */
      holdT = performance.now();
      holdRaf = requestAnimationFrame(holdTick);
    });
    /* No celular, segurar abre o menu de contexto; aqui isso é bloqueado */
    el.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    el.addEventListener('dragstart', function (e) { e.preventDefault(); });
  });
  /* Soltar em qualquer lugar da página (ou trocar de janela) cancela.
     Ouvir no documento, e não no relógio, faz o mouse poder escorregar um pouco sem perder a contagem. */
  ['pointerup', 'pointercancel', 'blur'].forEach(function (ev) {
    (ev === 'blur' ? window : document).addEventListener(ev, function () { if (holdT) holdStop(); });
  });

  /* Liga/desliga o modo jogador: painel magenta (classe .gamer no CSS) e chip AUTO → MANUAL */
  function setGamer(on) {
    gamer = on;
    painel.classList.toggle('gamer', on);
    if (chip) chip.textContent = on ? 'MANUAL' : 'AUTO';
  }

  /* Botão de perfil: link de verdade se houver endereço, senão um rótulo desligado */
  function gameLink(name, url) {
    return url
      ? '<a class="btnl" href="' + url + '" target="_blank" rel="noopener">' + name + ' ↗</a>'
      : '<span class="btnl off">' + name + ' · ' + E.soon + '</span>';
  }

  /* Tela de configuração: linhas de texto; a última recebe a "senha" digitada sozinha */
  S.cfg = [E.cfgTitle, function () {
    var lastI = E.lines.length - 1;
    return '<div class="cfg">' +
      E.lines.map(function (l, i) {
        return '<p class="ln' + (i === lastI ? ' pw' : '') + '">&gt; ' + l + (i === lastI ? ' <b id="pw"></b>' : '') + '</p>';
      }).join('') +
      '<p class="ln okl" id="cfgok" hidden>' + E.ok + '</p>' +
      '</div>';
  }];

  /* Tela do modo jogador */
  S.gamer = [E.gameTitle, function () {
    return '<p class="k">' + E.kick + '</p>' +
      '<h1><span>' + E.nick + '</span></h1>' +
      '<p class="gml">' + gameLink('Steam', GAMER.steam) + gameLink('Discord', GAMER.discord) + '</p>' +
      '<p><button type="button" class="btnl" id="unegg">' + E.back + '</button></p>';
  }];

  /* Abre a configuração e "digita" 8 asteriscos (160 ms cada).
     Depois mostra "acesso liberado" e, 0,9 s depois, entra no modo jogador.
     Se o visitante trocar de tela no meio, tudo para. */
  function openCfg() {
    show('cfg');
    var pw = $('pw'), n = 0;
    var tm = setInterval(function () {
      if (!pw || cur !== 'cfg') { clearInterval(tm); return; }
      pw.textContent += '*';
      if (++n < 8) return;
      clearInterval(tm);
      $('cfgok').hidden = false;
      setTimeout(function () {
        if (cur !== 'cfg') return;
        setGamer(true);
        show('gamer');
      }, reduce ? 0 : 900);
    }, reduce ? 0 : 160);
  }

  /* "voltar à operação" (qualquer tecla da moldura também sai, via show()).
     O clique no botão #unegg é tratado pelo ouvinte único da #view (seção 4). */
  function exitGamer() { setGamer(false); show('home'); }

  /* =================================================================
     7. Abertura e partida do sistema
     A sequência completa, só na primeira visita da sessão:
       a) ABERTURA: tela escura com o botão ENTRAR piscando (HTML #portao).
          O clique acende as luzes, gira as engrenagens e abre o portão.
          Esse clique também destrava o som (os navegadores exigem um clique).
       b) CHEGADA: com o portão aberto, o painel está parado de lado,
          apoiado num suporte de ferro, e gira vindo para a frente do
          visitante (1,3 s). Da batida no ENTRAR até o painel parar: ~2,6 s.
       c) PARTIDA: o tubo liga e mostra as linhas de "BIOS" (já existia).
     Quem volta na mesma sessão pula a) e b) e vê só a partida.
     Com "reduzir movimento" não há nada disso: abre direto na tela inicial.
     Pular: durante a chegada, qualquer toque ou tecla vai direto para a
     tela inicial; durante a partida, também (como antes).
     ================================================================= */
  var boot = $('boot');
  var html = document.documentElement;
  var portao = $('portao'), suporte = $('suporte');
  var entrada = html.classList.contains('entrada');    /* posta por entrada.js */
  var etapa = 'parado';     /* 'portao' → 'abrindo' → 'chegando' → 'partida' → 'pronto' */
  var timers = [];          /* tempos agendados da abertura, para cancelar se o visitante pular */
  function depois(ms, fn) { timers.push(setTimeout(fn, ms)); }

  /* ---- c) Partida (linhas de BIOS) ---- */
  function endBoot() {
    if (booted) return;                                  /* pode ser chamado mais de uma vez; só vale a primeira */
    booted = true;
    etapa = 'pronto';
    boot.hidden = true;
    show('home');
    SOM.toca('pronto');
  }
  function startBoot() {
    if (reduce) { endBoot(); return; }
    etapa = 'partida';
    boot.classList.add('on');
    SOM.toca('liga');
    var i = 0;
    setTimeout(function () {                             /* 450 ms de tela "aquecendo" antes do texto */
      var tm = setInterval(function () {
        if (booted) { clearInterval(tm); return; }       /* pularam: para de escrever */
        var s = document.createElement('div');
        s.textContent = '> ' + T.boot[i++];
        boot.insertBefore(s, boot.lastElementChild);     /* antes do aviso "toque para pular", que fica por último */
        if (i >= T.boot.length) { clearInterval(tm); setTimeout(endBoot, 450); }
      }, 220);
    }, 450);
  }
  boot.addEventListener('click', endBoot);

  /* ---- b) Chegada do painel ----
     O CSS tem duas classes no painel (#ihm):
       .longe    = pose inicial, parado de lado e menor, sem animação;
       .chegando = animação "chega" (ihm.css), da pose inicial até a frente.
     O suporte de ferro vai embaixo do painel em pose inicial. Para achar o
     "pé" do painel já girado, há um ponto invisível (.pe) no meio da borda
     de baixo dele: getBoundingClientRect() desse ponto devolve onde ele
     aparece na tela, com giro e perspectiva já aplicados. */
  var pe = document.createElement('i');
  pe.className = 'pe';
  painel.appendChild(pe);
  function poeSuporte() {
    var r = painel.getBoundingClientRect();           /* retângulo do painel girado */
    var p = pe.getBoundingClientRect();                  /* pé do painel */
    var larg = Math.max(60, r.width * .6);               /* chapa de apoio um pouco mais estreita que o painel */
    var topo = Math.min(p.top, innerHeight - 90) - 4;    /* 4 px para dentro: o painel "senta" na chapa */
    suporte.style.left = (p.left - larg / 2) + 'px';
    suporte.style.top = topo + 'px';
    suporte.style.width = larg + 'px';
    suporte.style.height = (innerHeight - topo - 12) + 'px';   /* até 12 px do fim da tela */
    suporte.classList.add('ativo');
  }
  function chegar() {
    etapa = 'chegando';
    painel.classList.remove('longe');
    painel.classList.add('chegando');
    suporte.classList.add('solta');                      /* o suporte some enquanto o painel sai dele */
    /* garantia: se o navegador não avisar o fim da animação (aba em segundo
       plano, por exemplo), segue assim mesmo depois de 1,8 s */
    depois(1800, chegou);
  }
  function chegou() {
    if (etapa !== 'chegando') return;
    painel.classList.remove('chegando');
    suporte.hidden = true;
    SOM.toca('encaixe');
    startBoot();
  }
  /* fim da animação: "chega" no computador, "chegaCel" no celular */
  painel.addEventListener('animationend', function (e) {
    if (e.target === painel && (e.animationName === 'chega' || e.animationName === 'chegaCel')) chegou();
  });

  /* ---- a) Abertura ---- */
  function fimPortao() {
    portao.hidden = true;
    html.classList.remove('entrada');                    /* devolve a rolagem da página (celular) */
    painel.inert = false;
  }
  function abrir() {
    if (etapa !== 'portao') return;
    etapa = 'abrindo';
    try { sessionStorage.setItem('kf-entrou', '1'); } catch (e) { /* sem armazenamento: a abertura volta na próxima visita */ }
    SOM.destrava();                                      /* este clique libera o áudio */
    SOM.toca('entrar');
    portao.classList.add('luz');                         /* acende as luzes, some o ENTRAR, giram as engrenagens */
    depois(350, function () { portao.classList.add('abre'); SOM.toca('portao'); });   /* folhas do portão correm para os lados */
    depois(1150, fimPortao);                             /* portão aberto: o painel aparece parado de lado no suporte */
    depois(1300, chegar);                                /* ...e vem para a frente (1,3 s) */
  }

  /* Pular a chegada (ou a partida): vai direto para a tela inicial */
  function pular() {
    if (etapa === 'chegando') {
      etapa = 'pulado';
      timers.forEach(clearTimeout);
      painel.classList.remove('chegando', 'longe');
      suporte.hidden = true;
      fimPortao();
      endBoot();
    } else if (etapa === 'partida') {
      endBoot();
    }
  }
  /* toque em qualquer lugar durante a chegada pula; "capture" para pegar antes dos botões */
  document.addEventListener('pointerdown', function (e) {
    if (etapa === 'chegando') { e.preventDefault(); pular(); }
  }, true);

  /* Começa tudo. Chamada no fim da seção 9, depois que o tamanho do
     painel (--s) foi calculado, porque o suporte depende dele. */
  function iniciar() {
    if (entrada && portao) {
      etapa = 'portao';
      painel.inert = true;                            /* enquanto o portão está fechado, o Tab não entra no painel */
      painel.classList.add('longe');
      poeSuporte();
      $('entrar').addEventListener('click', abrir);
      $('entrar').focus();                               /* Enter ou espaço também abrem */
    } else {
      if (portao) portao.hidden = true;
      if (suporte) suporte.hidden = true;
      /* Veio da chave de idioma? Então pula a partida e abre direto na tela inicial.
         O recado é apagado na hora: um F5 depois disso mostra a partida normal. */
      var pula = false;
      try { pula = sessionStorage.getItem('kf-pula-partida') === '1'; sessionStorage.removeItem('kf-pula-partida'); } catch (e) { /* sem armazenamento */ }
      if (pula) endBoot(); else startBoot();
    }
  }

  /* =================================================================
     8. Cena de fundo: foto do galpão
     Computador: imagem quadrada. Celular/tablet (até 900 px): vertical.
     tip = ponta da solda e bea = giroflex, em % da imagem. É dali que
     saem as faíscas e a luz giratória, então, se a imagem mudar, esses
     números precisam ser medidos de novo.
     ================================================================= */
  var IM = {
    pc:  { src: BASE + 'assets/img/fundo/galpao-pc.jpg',  w: 1024, h: 1024, py: .5, tip: [14.6, 51.5], bea: [94.5, 39.6] },
    cel: { src: BASE + 'assets/img/fundo/galpao-cel.jpg', w: 768,  h: 1376, py: .5, tip: [18.2, 60.2], bea: [90.9, 31.5] }
  };
  var ph = $('photo'), tip = $('tip'), bea = $('pbeacon'), curSrc = '';

  function cover() {
    var W = innerWidth, H = innerHeight;
    var pc = W > 900;
    var m = pc ? IM.pc : IM.cel;

    /* Escala da imagem.
       Computador: cobre a tela toda (pode cortar em cima/embaixo ou dos lados).
       Celular: ocupa a largura inteira, nada cortado dos lados (o robô aparece todo). */
    var s = pc ? Math.max(W / m.w, H / m.h) : W / m.w;
    var w = m.w * s, h = m.h * s;

    /* Só troca a imagem quando muda de computador para celular ou vice-versa */
    if (curSrc !== m.src) { ph.style.backgroundImage = 'url("' + m.src + '")'; curSrc = m.src; }

    ph.style.width = w + 'px';
    ph.style.height = h + 'px';
    ph.style.left = (W - w) / 2 + 'px';                  /* centralizada na horizontal */
    /* Se a imagem é mais baixa que a tela, fica no topo (o CSS faz o degradê
       para o preto embaixo). Se é mais alta, fica centralizada (py = 0,5). */
    ph.style.top = (h < H ? 0 : (H - h) * m.py) + 'px';

    tip.style.left = m.tip[0] + '%'; tip.style.top = m.tip[1] + '%';
    bea.style.left = m.bea[0] + '%'; bea.style.top = m.bea[1] + '%';
  }

  /* =================================================================
     9. Tamanho do painel no computador
     Começa "de perto" (painel grande). O botão ⊖/⊕ alterna para
     "de longe", que mostra mais do galpão. O painel foi desenhado
     com 1100 × 780 px; --s é a escala aplicada no CSS (transform).
     No celular o CSS cuida do tamanho sozinho.
     ================================================================= */
  var zb = $('zoom'), near = true;
  var PW = 1100, PH = 780;                                       /* tamanho do painel desenhado (igual ao ihm.css) */
  function fit() {
    var W = innerWidth, H = innerHeight;
    if (W <= 900) { painel.style.removeProperty('--s'); return; }
    var far = Math.min(W * .6 / PW, H * .66 / PH);               /* até 60% da largura e 66% da altura */
    /* "De perto" tem duas formas de caber, e vale a que deixar o painel maior:
       a) quase a altura toda (sobra 18 px em cima e embaixo), desde que os
          botões dos cantos (versão simples, afastar) caibam AO LADO do painel;
       b) painel um pouco menor, com uma faixa livre embaixo para os botões. */
    var corner = Math.max(document.querySelector('.alt').offsetWidth, zb.offsetWidth) + 18 + 12;   /* botão + margem + folga */
    var full = Math.min((H - 36) / PH, (W - 2 * corner) / PW);
    var band = Math.min(W * .92 / PW, (H - 110) / PH);
    var close = Math.max(full, band);
    painel.style.setProperty('--s', (near ? close : far).toFixed(3));
    painel.style.setProperty('--y', (near ? (full >= band ? 0 : -20) : 40) + 'px');   /* ajuste vertical fino */
  }
  zb.addEventListener('click', function () {
    near = !near;
    zb.setAttribute('aria-pressed', String(!near));
    zb.textContent = near ? T.zoomOut : T.zoomIn;
    fit();
  });
  zb.textContent = T.zoomOut;

  function layout() { cover(); fit(); }
  addEventListener('resize', function () { layout(); if (etapa === 'portao') poeSuporte(); });
  layout();
  iniciar();                                             /* seção 7: abertura ou partida */

  /* =================================================================
     10. Faíscas da solda
     Um sistema de partículas simples num <canvas> que cobre a tela.
     Cada faísca nasce na ponta da solda, voa, cai pela gravidade,
     quica no chão até 2 vezes e vai esfriando (branco → vermelho).
     Só existe essa fonte: a solda do robô. (Até a v15 havia também uma
     "cascata" saindo de trás do painel; foi retirada a pedido do Kleber
     em 30/11/2026, porque distraía e não tinha origem na cena.)
     Com "reduzir movimento", nada disso roda.
     ================================================================= */
  if (reduce) return;

  var cv = $('sparks'), cx = cv.getContext('2d'), arc = $('arc');
  var W, H;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);   /* nitidez em tela retina, limitada a 2x para poupar o processador */
  var P = [];                                            /* faíscas vivas */
  var last = 0;                                          /* horário do quadro anterior */
  var weldOn = false;                                    /* true enquanto o "soldador" está soldando */

  /* Ponto de onde saem as faíscas (centro do marcador #tip, em px da tela)
     e escala das faíscas. Guardados aqui e medidos só quando a janela muda.
     Antes, origin() media a cada faísca nova e a cada quadro, logo depois de
     mexer no estilo do #arc: isso obrigava o navegador a recalcular o layout
     da página várias vezes por quadro (pesado no celular). A foto do fundo é
     fixa (position: fixed) e só muda no resize, então medir lá basta.
     Revisão de 02/12/2026, item 7. */
  var orig = [0, 0], escala = 1, altFoto = 0;   /* altFoto = altura da foto em px (para o "chão" das faíscas) */
  function medeOrigem() {
    var r = tip.getBoundingClientRect(), rb = ph.getBoundingClientRect();
    orig = [r.left + r.width / 2, r.top + r.height / 2];
    altFoto = ph.offsetHeight;
    escala = Math.max(.7, Math.min(1.6, altFoto / 1100));             /* faíscas maiores em tela maior */
    /* brilho do arco no mesmo ponto (só escreve; a leitura já foi feita acima) */
    arc.style.left = (r.left - rb.left + r.width / 2) + 'px';
    arc.style.top = (r.top - rb.top + r.height / 2) + 'px';
  }

  /* Ajusta o canvas ao tamanho da janela e mede de novo a ponta da solda.
     Este ouvinte de resize é registrado depois do layout() (seção 9), então
     a foto já está no lugar novo quando medeOrigem() roda. */
  function size() {
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    medeOrigem();
  }
  size();
  addEventListener('resize', size);

  /* Cria n faíscas. Sem x/y: nascem na solda. Com x/y: é um respingo
     de uma faísca que quicou. k = escala (faíscas maiores em tela maior). */
  function spawn(n, x, y, k) {
    var o = x === undefined ? orig : [x, y];
    var sc = k || escala;
    for (var i = 0; i < n; i++) {
      /* direção: para cima e um pouco para a direita, espalhando ±1,5 rad */
      var a = -Math.PI / 2 + .35 + (Math.random() - .5) * 3.0;
      /* velocidade: random × random deixa a maioria lenta e poucas bem rápidas */
      var s = (1.5 + Math.random() * Math.random() * 9) * sc;
      P.push({
        x: o[0], y: o[1],
        vx: Math.cos(a) * s, vy: Math.sin(a) * s - .5,
        life: 1,                                         /* 1 = acabou de nascer, 0 = apagou */
        /* quanto de vida perde por quadro. Mais lento que antes (era .011 a .035)
           para a faísca durar o bastante para chegar ao chão, que ficou mais baixo */
        d: .006 + Math.random() * .016,
        b: 0,                                            /* quantas vezes já quicou */
        w: .7 + Math.random() * .9,                      /* espessura */
        sc: sc
      });
    }
  }

  /* Cor pela "temperatura" (vida que resta): branco → amarelo → laranja → vermelho escuro */
  function col(l, a) {
    var r = 255, g, b;
    if (l > .7) { g = 235 + (l - .7) * 66; b = 150 + (l - .7) * 300; }
    else if (l > .35) { g = 150 + (l - .35) * 243; b = 40 + (l - .35) * 314; }
    else { r = 140 + l * 330; g = 40 + l * 314; b = 10; }
    return 'rgba(' + (r | 0) + ',' + (g | 0) + ',' + (b | 0) + ',' + a + ')';
  }

  /* Um quadro da animação (cerca de 60 por segundo) */
  function frame(ts) {
    /* dt = quantos "quadros de 60 Hz" se passaram; deixa a velocidade igual
       em tela de 60 Hz ou 144 Hz. Limitado a 3 para não dar salto ao voltar de outra aba. */
    var dt = Math.min((ts - last) / 16.7, 3) || 1;
    last = ts;

    cx.clearRect(0, 0, W, H);
    cx.globalCompositeOperation = 'lighter';             /* faíscas sobrepostas somam brilho */
    cx.lineCap = 'round';

    if (weldOn) spawn(4 + (Math.random() * 5 | 0));      /* 4 a 8 faíscas novas por quadro */

    /* "Chão" onde as faíscas da solda quicam: bem abaixo da solda (o dobro
       da queda de antes, que era 10% da altura da foto), perto do pé da
       janela, na altura do botão "versão simples". Nunca fora da tela. */
    var floor = Math.min(H - 22, orig[1] + altFoto * .22);           /* nenhuma medida da página dentro do quadro */

    /* Percorre de trás para frente para poder remover sem pular nenhuma */
    for (var i = P.length - 1; i >= 0; i--) {
      var p = P[i];
      p.vx *= Math.pow(.985, dt);                        /* resistência do ar */
      p.vy += .2 * p.sc * dt;                            /* gravidade */
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= p.d * dt;

      /* bateu no chão: quica perdendo força; no 1º quique às vezes solta 2 respingos */
      if (p.y > floor && p.b < 2) {
        p.y = floor; p.vy *= -.3; p.vx *= .55; p.b++;
        if (p.b === 1 && p.life > .4 && Math.random() < .35) spawn(2, p.x, p.y - 1, p.sc * .5);
      }

      /* apagou ou saiu da tela: remove */
      if (p.life <= 0 || p.y > H || p.x < -20 || p.x > W + 20) { P.splice(i, 1); continue; }

      /* Desenha como um risco na direção do movimento (rastro), mais longo quanto mais rápida */
      var sp = Math.hypot(p.vx, p.vy) || 1;
      var L = Math.min(12 * p.sc, sp * 2.2);
      var ux = p.vx / sp * L, uy = p.vy / sp * L;
      var al = Math.min(1, p.life * 1.4);
      /* primeiro um risco largo e fraco (brilho), depois um fino e forte (núcleo) */
      cx.strokeStyle = col(p.life, al * .22); cx.lineWidth = 3.4 * p.w;
      cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x - ux, p.y - uy); cx.stroke();
      cx.strokeStyle = col(p.life, al); cx.lineWidth = 1.1 * p.w;
      cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x - ux, p.y - uy); cx.stroke();
    }
    requestAnimationFrame(frame);
  }

  /* Ciclo da solda: solda por 0,7 a 2,5 s (arco piscando), para por 0,7 a 2,9 s, repete */
  function weld() {
    weldOn = true;
    arc.style.opacity = 1;
    var fl = setInterval(function () { arc.style.opacity = .55 + Math.random() * .45; }, 50);   /* arco tremulando */
    setTimeout(function () {
      weldOn = false;
      clearInterval(fl);
      arc.style.opacity = 0;
      setTimeout(weld, 700 + Math.random() * 2200);
    }, 700 + Math.random() * 1800);
  }

  requestAnimationFrame(frame);
  setTimeout(weld, 1200);                                /* primeira solda 1,2 s depois de abrir */
})();
