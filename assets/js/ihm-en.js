/*
  Portfólio Kleber Franzotti das Neves · textos da IHM em inglês.
  Mesma estrutura de ihm-pt.js: ao mudar um texto lá, mude aqui também.
  Lidos por assets/js/ihm.js. Regras de conteúdo: cargo "developer" sem
  nível (RN-01), nada de "intern", ADS concluído em dezembro de 2026.
*/
/* Tudo fica num único objeto global, window.IHM, que o ihm.js lê ao carregar. */
window.IHM = {
  /* ---------- T: textos soltos usados pelo ihm.js ----------
     lang/locale = idioma da página e formato do relógio; otherLang = endereço da outra versão.
     tiles = indicadores da tela inicial [rótulo, valor].
     alm* = mensagens da linha de alarme; o <b> fica colorido (amarelo ou verde).
     egg = textos da configuração escondida (segurar o relógio 10 s).
     boot = linhas da animação de partida, na ordem em que aparecem. */
  T: {
    lang: 'en', locale: 'en-GB', otherLang: '../',
    homeTitle: 'SCREEN 00 · MAIN', homeKick: 'system running',
    role: 'WEB DEVELOPER · FULL STACK · ELECTRICAL TECHNICIAN',
    /* O indicador "tests on Spin" (159) saiu em 16/12/2026 (decisão 32). 2 indicadores + o café = 3 colunas. */
    tiles: [['live projects', '3'], ['in the field since', '2007']],
    cafe: 'coffee level',
    /* avail: mesma frase da versão em português. Em 28/12/2026 acrescentei
       "industrial electrician" (meu ofício)
       (antes: "Developer and freelancer · Mogi Mirim, Brazil"). */
    avail: 'Developer, freelancer and industrial electrician · Mogi Mirim, Brazil',
    /* homeHint: the <span class="kbd"> part talks about a keyboard and is hidden on phones/tablets (ihm.css) */
    homeHint: 'Tap the screen or use the bezel buttons<span class="kbd"> (keys 0 to 7 on a keyboard)</span>.',
    more: '▼ scroll for more',
    /* Alarm messages kept short: one line on a computer, next to "op: kleber"; up to 2 lines on a phone (ihm.css) */
    almStop: '<b>ALM 01</b> · emergency stop · operator on the way',
    almCafe: '<b>ALM 03</b> · coffee low · press REFILL COFFEE',
    almCafe0: '<b>ALM 04</b> · coffee critical · operator in power-saving mode',
    almOk: '<b>OK</b> · no alarms · urgent requests: none',
    almLang: '<b>INFO</b> · versão em português: carregando…',
    egg: {
      cfgTitle: 'SCREEN 99 · SETUP', gameTitle: 'SCREEN 99 · PLAYER MODE',
      lines: ['technician access requested', 'operator: kleber', 'technician password:'],
      ok: 'ACCESS GRANTED · player mode on',
      kick: 'player mode · user', nick: 'PSYCOPATA',
      soon: 'link coming soon', back: '← back to operation',
      alm: '<b>MAINT</b> · player mode · productivity: under review',
      holdAria: 'Clock'
    },
    potAria: 'Text size: %s. Turn to change',
    /* somOn/somOff = o que o leitor de tela fala no botão de som (rodapé do monitor) */
    somOn: 'Panel sound: on. Press to turn off', somOff: 'Panel sound: off. Press to turn on',
    zoomIn: '⊕ zoom in', zoomOut: '⊖ zoom out',
    boot: [
      /* 4 lines (were 7): boot is ~0.7 s shorter (review of 02/12/2026) */
      'HMI-KF BIOS v2026.11',
      'warming up the tube ............ OK',
      'loading drivers: electrical, web, coffee ... OK',
      'starting main screen'
    ]
  },

  /* ---------- NAV: as 8 telas, na ordem das teclas 0 a 7 ----------
     [id da tela, rótulo curto da tecla, rótulo longo (opcional, usado no toque e no leitor de tela)] */
  NAV: [
    ['home', 'Home'],
    ['sobre', 'About'],
    ['projetos', 'Projects'],
    ['campo', 'Field'],
    ['exp', 'History'],
    ['hab', 'Skills'],
    ['manual', 'Manual'],
    ['contato', 'Contact']
  ],

  /* ---------- S: conteúdo de cada tela ----------
     S[id] = [título da barra de status, função que devolve o HTML da tela].
     B = caminho até a raiz do site ('' ou '../'), para os endereços das imagens.
     A tela Início (home) é montada no ihm.js, porque mostra o nível de café.
     Nada de style="" aqui: a política de segurança bloqueia. Use classes do ihm.css. */
  S: {
    /* Tela 01 (About): quem é o Kleber, com ficha de dados ao lado */
    sobre: ['SCREEN 01 · ABOUT', function (B) {
      return (
        '<p class="k">from wires to code</p>' +
        '<h2>Who runs this machine</h2>' +
        '<div class="cols">' +
          '<div>' +
            '<p>I have worked in electrical maintenance, telecom networks, CNC machining and production lines. Today I am an <strong>Electrical Technician</strong> and, in parallel, a <strong>web developer</strong>, with a degree in Systems Analysis and Development from Fatec Mogi Mirim.</p>' +
            '<p>From electrical work I brought the habit of documenting, testing before switching on and leaving no loose ends. In code, that means server-side validation, automated tests and documentation another person can read.</p>' +
            '<p>I am looking for a developer position and freelance projects: websites, systems and payment pages for small businesses.</p>' +
          '</div>' +
          '<dl class="kv">' +
            '<dt>focus</dt><dd>Full stack web</dd>' +
            '<dt>education</dt><dd>Systems Analysis and Development, Fatec Mogi Mirim (Dec 2026) · Electronics Technician, ETEC (2010)</dd>' +
            '<dt>current</dt><dd>Electrical Technician, Multibioenergia</dd>' +
            '<dt>languages</dt><dd>Portuguese · basic English</dd>' +
          '</dl>' +
        '</div>'
      );
    }],

    /* Tela 02 (Projects): cartões de projeto. "details" da Doces da Jaci abre a tela jaci (abaixo).
       "live projects" (T.tiles) conta os cartões com bolinha verde: Doces da Jaci, APE-708 e este portfólio = 3.
       O Spin Educação saiu em 16/12/2026, porque o site saiu do ar (decisão 32). */
    projetos: ['SCREEN 02 · PROJECTS', function (B) {
      return (
        '<p class="k">things that are already running (or almost)</p>' +
        '<h2>Projects</h2>' +
        '<div class="cards">' +
          /* Doces da Jaci: freela. Sem preço no texto (mesma regra do ihm-pt.js) */
          '<div class="card">' +
            '<span class="st on">live · freelance</span>' +
            '<h3>Doces da Jaci</h3>' +
            '<p>Visual identity and showcase website for a bakery in Mogi Mirim, with orders via WhatsApp. Menu kept in a data file, cookie-free visit counter, 35 unit tests before every release and 12 browser tests.</p>' +
            '<span class="stk">HTML · CSS · Node.js · Playwright · Render</span>' +
            '<button class="lk" type="button" data-s="jaci">details →</button>' +
            '<a href="https://docesdajaci.com.br" target="_blank" rel="noopener">live site ↗</a>' +
            '<a href="https://github.com/klebber1/doces-da-jaci" target="_blank" rel="noopener">code ↗</a>' +
          '</div>' +
          /* APE-708: freela (25/12/2026). Autorização do corretor e da incorporadora para mostrar as telas;
             os nomes deles ficam fora do texto. Sem número de leads: só entram quando existirem (decisão 34) */
          '<div class="card">' +
            '<span class="st on">live · freelance</span>' +
            '<h3>APE-708</h3>' +
            '<p>A home page and 9 landing pages for apartments, with a form that saves each contact to a Google Sheet. Built to capture leads from ads.</p>' +
            '<span class="stk">HTML · CSS · JavaScript · Apps Script · Render</span>' +
            '<button class="lk" type="button" data-s="ape">details →</button>' +
            '<a href="https://ape708.com.br" target="_blank" rel="noopener">live site ↗</a>' +
          '</div>' +
          '<div class="card">' +
            '<span class="st wip">approved · Multibioenergia</span>' +
            '<h3>NR-12 safe loading dock</h3>' +
            '<p>Barrier, traffic light and siren for truck loading. Prototype on Arduino (C++), final version on a PLC.</p>' +
            '<span class="stk">C++ · Arduino · PLC · NR-12</span>' +
            '<a href="https://github.com/klebber1/Dock_project" target="_blank" rel="noopener">prototype code ↗</a>' +
          '</div>' +
          '<div class="card">' +
            '<span class="st on">you are here</span>' +
            '<h3>This portfolio</h3>' +
            '<p>Handmade in plain HTML, CSS and JavaScript. No PLCs were harmed in the making of this HMI.</p>' +
            '<span class="stk">HTML · CSS · JavaScript</span>' +
          '</div>' +
        '</div>'
      );
    }],

    /* Tela 02.1 (Doces da Jaci): detalhes do projeto. Sem tecla própria: abre pelo botão
       "details" do cartão em Projects e volta por "◂ projects".
       Mesmo conteúdo da versão em português (ihm-pt.js): mude os dois juntos.
       As imagens e a origem delas estão descritas no comentário da tela jaci do ihm-pt.js. */
    jaci: ['SCREEN 02.1 · DOCES DA JACI PROJECT', function (B) {
      return (
        '<button class="lk" type="button" data-s="projetos">◂ projects</button>' +
        '<p class="k">real project · freelance · live</p>' +
        '<h2>Doces da Jaci</h2>' +
        '<p>Visual identity and website for a home bakery in Mogi Mirim, Brazil. The bakery only took orders through WhatsApp and had no web presence. The site shows the products by category, with photo and description, and each button opens WhatsApp with the order already written. There is no cart, sign-up or payment: orders stay on the channel the bakery already used.</p>' +
        '<div class="pics web">' +
          '<img src="' + B + 'assets/img/projetos/doces-da-jaci-site-v2.jpg" alt="Top of the Doces da Jaci website on a computer: Bolos e Doces da Jaci logo, the tagline and two cakes" width="1200" height="630" loading="lazy">' +
          '<img src="' + B + 'assets/img/projetos/doces-da-jaci-logo-v2.jpg" alt="Bolos e Doces da Jaci badge logo, with a chef hat, strawberries and a cake" width="1200" height="630" loading="lazy">' +
        '</div>' +
        '<dl class="kv kv2">' +
          '<dt>period</dt><dd>since November 2026 · ongoing maintenance</dd>' +
          '<dt>version</dt><dd>1.4.2 · 26 documented revisions</dd>' +
          '<dt>my role</dt><dd>visual identity, print pieces, code, testing, security, privacy, deployment and documentation (on my own)</dd>' +
          '<dt>page</dt><dd>handwritten HTML and CSS; the only JavaScript in the browser is the visit counter</dd>' +
          '<dt>content</dt><dd>menu in a JSON file; a Node.js script with no dependencies builds the site</dd>' +
          '<dt>tests</dt><dd>35 unit tests before every release and 12 browser tests (Playwright and axe-core)</dd>' +
          '<dt>hosting</dt><dd>Render · own domain with HTTPS</dd>' +
          '<dt>documents</dt><dd>Volere template: requirements, 8 diagrams and test plan</dd>' +
        '</dl>' +
        '<ul class="chk">' +
          '<li><b>Visual identity:</b> I redrew the logo as a vector (SVG) and created the horizontal version, an A5 flyer, a WhatsApp status banner, a leaflet and, later, the new "Bolos e Doces da Jaci" logo.</li>' +
          '<li><b>No framework:</b> I compared it with Next.js. A showcase page needs no framework, server or database. With no dependencies in the site there is nothing to update, and the security policy can be strict.</li>' +
          '<li><b>Content apart from code:</b> to change a price or a product I edit only the data file; the site is built on release.</li>' +
          '<li><b>Security:</b> CSP with default-src \'none\', which only allows files from the site itself and the visit count request, 1-year HSTS and other headers, no cookies or forms. A+ (130/100) on the MDN HTTP Observatory on Dec 28, 2026.</li>' +
          '<li><b>Privacy (LGPD, Brazilian data law):</b> counts visits and WhatsApp button clicks (GoatCounter) without cookies, with the script served by the site itself and a privacy notice.</li>' +
          '<li><b>Business tracking:</b> a Google Sheets control sheet, with an Apps Script that updates the site visits and clicks.</li>' +
          '<li><b>Tests on release:</b> if a test fails, the new version is not published and the previous one stays live. One of the tests checks the WhatsApp number on every link.</li>' +
          '<li><b>Accessibility:</b> WCAG 2.2 AA contrast on all text, visible focus and animations turned off with "reduce motion".</li>' +
        '</ul>' +
        '<a class="btnl" href="https://docesdajaci.com.br" target="_blank" rel="noopener">see the live site ↗</a>' +
        '<a class="btnl" href="https://github.com/klebber1/doces-da-jaci" target="_blank" rel="noopener">code on GitHub ↗</a>'
      );
    }],

    /* Tela 02.2: detalhes do APE-708. Abre pelo botão "detalhes" do cartão na tela Projetos.
       Fontes: base de conhecimento do projeto (16/12/2026) e o site no ar, conferido em 25/12/2026
       (versão 0.14.0: página inicial, 9 landing pages e política de privacidade).
       Imagens (.pics.web no ihm.css), as duas em 1200 x 630, capturadas do site no ar.
       Nada de número de leads ou conversão enquanto não houver medição real (decisão 34). */
    ape: ['SCREEN 02.2 · APE-708 PROJECT', function (B) {
      return (
        '<button class="lk" type="button" data-s="projetos">◂ projects</button>' +
        '<p class="k">real project · freelance · live</p>' +
        '<h2>APE-708</h2>' +
        '<p>A website for a real estate broker in São Paulo, built to turn ad clicks into contacts. It has a home page, 9 landing pages (one per development) and a privacy policy. The broker had no address of their own to send ad visitors to, and there was no budget for a server, a database or paid tools. The website is in Portuguese.</p>' +
        '<div class="pics web">' +
          '<img src="' + B + 'assets/img/projetos/ap708-landing.jpg" alt="A development landing page on a computer: headline on the left and contact form on the right" width="1200" height="630" loading="lazy">' +
          '<img src="' + B + 'assets/img/projetos/ap708-celular.jpg" alt="Three phone screens: list of developments, a landing page cover and the contact form" width="1200" height="630" loading="lazy">' +
        '</div>' +
        '<dl class="kv kv2">' +
          '<dt>period</dt><dd>since November 2026</dd>' +
          '<dt>my role</dt><dd>requirements, design, code, security, deployment and documentation (solo)</dd>' +
          '<dt>pages</dt><dd>plain HTML, CSS and JavaScript, no framework</dd>' +
          '<dt>contacts</dt><dd>Google Apps Script writing to a Google Sheet</dd>' +
          '<dt>hosting</dt><dd>Render static site · own domain with HTTPS</dd>' +
          '<dt>docs</dt><dd>requirements specification following the Volere template</dd>' +
        '</dl>' +
        '<ul class="chk">' +
          '<li><b>Form above the fold:</b> name, WhatsApp, optional email and consent under the Brazilian data protection law (LGPD). Each landing page also has WhatsApp buttons with a ready-made message.</li>' +
          '<li><b>Validation on both ends:</b> data is checked on the page and again on the server, with protection against bots, repeated submissions and malicious spreadsheet formulas.</li>' +
          '<li><b>Security:</b> Content-Security-Policy without \'unsafe-inline\', 1-year HSTS and other headers, reviewed against OWASP guidance.</li>' +
          '<li><b>LGPD:</b> minimal data (no tax ID, income or documents), unchecked consent box and a published privacy policy.</li>' +
        '</ul>' +
        '<a class="btnl" href="https://ape708.com.br" target="_blank" rel="noopener">visit the live site ↗</a>'
      );
    }],

    /* Tela 03 (Field): o caso do painel de iluminação, com gráfico de barras (classes w100/w9/w7 no ihm.css) */
    campo: ['SCREEN 03 · FIELD WORK', function (B) {
      return (
        '<p class="k">before code, lots of wire · in progress</p>' +
        '<h2>Warehouse lighting</h2>' +
        '<div class="cols">' +
          '<div>' +
            '<p>The panel was fed by a 6 mm² cable from 250 m away. Voltage drop was over 10%. Replacing it with 70 mm² on the same route would cost over R$ 80,000.</p>' +
            '<p>My proposal: move the panel. A new 96 m feed in 35 mm², for R$ 20,000 to 30,000.</p>' +
            '<div class="bars" role="img" aria-label="Relative cable resistance: before 41.7; R$ 80,000 option 3.6; chosen solution 2.7">' +
              '<div class="bar bad"><span>before · 6&nbsp;mm²</span><span class="tr"><i class="w100"></i></span><span>41.7</span>' +
              '</div>' +
              '<div class="bar"><span>R$ 80k · 70&nbsp;mm²</span><span class="tr"><i class="w9"></i></span><span>3.6</span>' +
              '</div>' +
              '<div class="bar me"><span>chosen · 35&nbsp;mm²</span><span class="tr"><i class="w7"></i></span><span>2.7</span>' +
              '</div>' +
            '</div>' +
            '<p class="nota">L ÷ S: length divided by cross-section. Lower is better.</p>' +
          '</div>' +
          '<div class="pics">' +
            '<img src="' + B + 'assets/img/trabalhos/painel-iluminacao-porta.jpg" alt="Panel door with 10 selector switches">' +
            '<img src="' + B + 'assets/img/trabalhos/painel-montagem.jpg" alt="Inside of a panel with breakers and contactors">' +
          '</div>' +
        '</div>' +
        /* Segundo trabalho da tela: OUTRO painel, o da iluminação externa do almoxarifado
           (não é o painel do galpão acima). .sep = linha separando os dois trabalhos */
        '<p class="k sep">another panel · storeroom</p>' +
        '<h2>Outdoor lighting</h2>' +
        '<div class="cols">' +
          '<div>' +
            '<p>I built the automation panel for the storeroom outdoor lighting and coordinated its installation. A 3-position selector switch sets the mode: manual, off, or automatic, controlled by a photocell.</p>' +
            '<p>One pilot light per mode: amber for manual, green for automatic. In off, both stay dark.</p>' +
          '</div>' +
          '<div class="pics one">' +
            '<img src="' + B + 'assets/img/trabalhos/painel-externa-interno.jpg" alt="Open panel: tied door wiring, two-pole breaker, contactor and terminal blocks on DIN rail">' +
          '</div>' +
        '</div>' +
        /* Os 3 estados da chave seletora, lado a lado. A bolinha (.lt) repete a cor do sinaleiro aceso */
        '<div class="est">' +
          '<figure><img src="' + B + 'assets/img/trabalhos/painel-externa-manual.jpg" alt="Switch on MANUAL, amber pilot light on"><figcaption><i class="lt am"></i>manual</figcaption></figure>' +
          '<figure><img src="' + B + 'assets/img/trabalhos/painel-externa-desligado.jpg" alt="Switch on OFF, no pilot light on"><figcaption><i class="lt"></i>off</figcaption></figure>' +
          '<figure><img src="' + B + 'assets/img/trabalhos/painel-externa-automatico.jpg" alt="Switch on AUTOMATIC, green pilot light on"><figcaption><i class="lt vd"></i>automatic</figcaption></figure>' +
        '</div>' +
        /* Terceiro trabalho da tela: painel da iluminação externa da OFICINA (2 circuitos).
           Mesmo funcionamento do painel do almoxarifado; instalado, mas ainda sem a fiação */
        '<p class="k sep">another panel · workshop · installed, awaiting wiring</p>' +
        '<h2>Workshop outdoor lighting</h2>' +
        '<p>I also built the workshop panel and coordinated its installation. It works the same as the storeroom one (manual, off, or automatic by photocell), but with 2 circuits: the side and the front outdoor lighting of the workshop. Each circuit has its own selector switch and its own amber and green pilot lights.</p>' +
        '<p>Already installed on site. The field wiring still has to be pulled before it goes into operation.</p>' +
        /* .duo: foto em pé + foto deitada com a mesma altura, embaixo do texto (ver ihm.css) */
        '<div class="pics duo">' +
          '<img src="' + B + 'assets/img/trabalhos/painel-oficina-frente.jpg" alt="Front of the workshop panel: two selector switches and two pairs of amber and green pilot lights">' +
          '<img src="' + B + 'assets/img/trabalhos/painel-oficina-interno.jpg" alt="Workshop panel open: breakers and two contactors on DIN rail, door with tied wiring">' +
        '</div>'
      );
    }],

    /* Tela 04 (History): histórico profissional, do mais recente para o mais antigo. class="now" = atual */
    exp: ['SCREEN 04 · EVENT HISTORY', function (B) {
      return (
        '<p class="k">operation history</p>' +
        '<h2>Where I have been</h2>' +
        '<table class="hist">' +
          '<thead>' +
            '<tr><th>Period</th><th>Event</th></tr>' +
          '</thead>' +
          '<tbody>' +
            '<tr class="now"><td>Dec 2025 → now</td><td><b>Electrical Technician · Multibioenergia</b>. Acting as lead for electrical maintenance.</td></tr>' +
            '<tr><td>Dec 2024 → Dec 2025</td><td><b>Junior Electrician · Multibioenergia</b>. The company\'s only electrician for a long time.</td></tr>' +
            '<tr><td>2022 → Dec 2026</td><td><b>Systems Analysis and Development · Fatec Mogi Mirim</b>. Internship: the full Spin Educação website.</td></tr>' +
            '<tr><td>Feb 2021 → Oct 2024</td><td><b>CNC Lathe Operator · Eaton</b>. Metrology with Renishaw, Zeiss and profile projector.</td></tr>' +
            '<tr><td>Jan 2019 → Feb 2021</td><td><b>Production Assistant · Mars</b></td></tr>' +
            '<tr><td>May 2017 → Jan 2019</td><td><b>Self-employed Electrician</b>. Residential and commercial.</td></tr>' +
            '<tr><td>Apr 2013 → May 2017</td><td><b>Network Technician · NET (now Claro)</b></td></tr>' +
            '<tr><td>Nov 2007 → Jun 2011</td><td><b>Electrical Assistant · Dominantte</b></td></tr>' +
          '</tbody>' +
        '</table>'
      );
    }],

    /* Tela 05 (Skills): habilidades como mapa de E/S de CLP (DI = entrada digital, DO = saída digital) */
    hab: ['SCREEN 05 · SKILLS (I/O)', function () {
      /* l() monta uma lista de "entradas" numeradas 01, 02... todas ligadas (ON) */
      function l(a) {
        return a.map(function (x, i) {
          return '<li><span>' + (i < 9 ? '0' : '') + (i + 1) + ' ' + x + '</span><b>ON</b></li>';
        }).join('');
      }
      return (
        '<p class="k">input and output map</p>' +
        '<h2>Toolbox</h2>' +
        '<div class="io">' +
          '<div><h3>DI · web</h3><ul>' + l(['JavaScript', 'TypeScript', 'HTML', 'CSS', 'Node.js', 'Express', 'Next.js', 'React', 'PHP']) + '</ul></div>' +
          '<div><h3>DI · data and languages</h3><ul>' + l(['PostgreSQL', 'Supabase', 'Firestore', 'MySQL', 'C', 'C++', 'Git']) + '</ul></div>' +
          '<div><h3>DO · electrical</h3><ul>' + l(['Control panels', 'Industrial install.', 'PLC · NR-12', 'Metrology', 'NR-10 with SEP', 'NR-35', 'MEWP']) + '</ul></div>' +
        '</div>'
      );
    }],

    /* Tela 06 (Manual): "manual de instruções" do Kleber, em tom de brincadeira */
    manual: ['SCREEN 06 · MANUAL', function (B) {
      return (
        '<p class="k">read before switching on</p>' +
        '<h2>User manual</h2>' +
        '<div class="man">' +
          '<div><b>Operating mode</b><span>Understands the problem, makes a plan and gets started.</span></div>' +
          '<div><b>Communication</b><span>In person is the preferred channel. Last-minute changes are not supported by the manufacturer.</span></div>' +
          '<div><b>Stuck?</b><span>Switches tasks or plays a game. Sometimes the solution comes back with it.</span></div>' +
          '<div><b>Warranty</b><span>Agreed deadline, everything documented, questions answered.*</span></div>' +
          '<div><b>Ideal operating conditions</b><span>Performs best with focus and few interruptions. Soundtrack required.</span></div>' +
          '<div><b>Factory strength</b><span>If it broke and it has wires, they call me.</span></div>' +
        '</div>' +
        '<p class="nota mt">* valid for the original scope.</p>' +
        /* Limitações: a frase de fábrica vem logo depois da curiosidade, de propósito (uma contradiz a outra) */
        '<h3 class="mh">Known limitations</h3>' +
        '<ul class="lim">' +
          '<li>When switched on in the morning, runs in power-saving mode: little conversation until the first coffee.</li>' +
          '<li>Knowing that it works is not enough: needs to know how it works, even when nobody asked.</li>' +
        '</ul>' +
        '<p class="frase"><small>factory motto</small>“If it works, don’t touch it.”</p>' +
        /* Histórico de versões: marcos pessoais, do mais recente para o mais antigo (mesma tabela da tela 04) */
        '<h3 class="mh">Version history</h3>' +
        '<table class="hist">' +
          '<tbody>' +
            '<tr class="now"><td>Dec 2026</td><td>Completed the degree in Systems Analysis and Development at Fatec Mogi Mirim.</td></tr>' +
            '<tr><td>Feb 2025</td><td>Son was born.</td></tr>' +
            '<tr><td>Jan 24, 2024</td><td>Civil marriage.</td></tr>' +
            '<tr><td>2012</td><td>Moved from São Paulo to Mogi Mirim.</td></tr>' +
          '</tbody>' +
        '</table>'
      );
    }],

    /* Tela 07 (Contact): contato. Sem formulário: só links (RNF-LEG-01) */
    contato: ['SCREEN 07 · CONTACT', function (B) {
      return (
        '<p class="k">communication channel</p>' +
        '<h2>Got a project?<br>I\'ve got coffee.</h2>' +
        '<p>For freelance work or a developer role. Reach me by email or on LinkedIn.</p>' +
        '<a class="btnl" href="https://www.linkedin.com/in/kleber-franzotti-das-neves-122060149" target="_blank" rel="noopener">LinkedIn ↗</a>' +
        '<a class="btnl" href="https://github.com/klebber1" target="_blank" rel="noopener">GitHub ↗</a>' +
        '<a class="btnl" href="mailto:kleberfronsnows@gmail.com">kleberfronsnows@gmail.com</a>'
      );
    }],

    /* Tela do botão de emergência: contato direto. Não tem tecla própria */
    estop: ['ALARM · EMERGENCY STOP', function (B) {
      return (
        '<div class="estop-msg">' +
          '<p class="k">emergency stop pressed</p>' +
          '<h2>Need me right now?</h2>' +
          '<p>No problem: handling after-hours emergencies is already routine at the plant. Reach me directly:</p>' +
          '<a class="btnl" href="mailto:kleberfronsnows@gmail.com">kleberfronsnows@gmail.com</a>' +
          '<a class="btnl" href="https://www.linkedin.com/in/kleber-franzotti-das-neves-122060149" target="_blank" rel="noopener">LinkedIn ↗</a>' +
          '<p class="nota mt">To reset, press the emergency button again or any screen button.</p>' +
        '</div>'
      );
    }]
  }
};
