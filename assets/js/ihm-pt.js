/*
  Portfólio Kleber Franzotti das Neves · textos da IHM em português.
  Lidos por assets/js/ihm.js. Regras de conteúdo: cargo "desenvolvedor" sem
  nível (RN-01), nada de "estagiário", ADS concluído em dezembro de 2026.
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
    lang: 'pt', locale: 'pt-BR', otherLang: 'en/',
    homeTitle: 'TELA 00 · PRINCIPAL', homeKick: 'sistema em operação',
    role: 'DESENVOLVEDOR WEB · FULL STACK · TÉCNICO EM ELÉTRICA',
    /* O indicador "testes no Spin" (159) saiu em 16/12/2026, a pedido do Kleber (decisão 32).
       Com 2 indicadores + o café, o .tiles do ihm.css tem 3 colunas. */
    tiles: [['projetos no ar', '3'], ['em campo desde', '2007']],
    cafe: 'nível de café',
    /* avail = linha logo abaixo dos indicadores. Em 28/12/2026 acrescentei
       "eletricista industrial" (meu ofício) às atividades
       (antes: "Desenvolvedor e freelancer · Mogi Mirim, SP").
       O "·" separa as atividades da cidade. */
    avail: 'Desenvolvedor, freelancer e eletricista industrial · Mogi Mirim, SP',
    /* homeHint: o trecho em <span class="kbd"> fala de teclado e some em celular/tablet (ihm.css, .hintk .kbd) */
    homeHint: 'Toque na tela ou use os botões da moldura<span class="kbd"> (teclas 0 a 7 no teclado)</span>.',
    more: '▼ role para ver mais',
    /* Mensagens de alarme curtas de propósito: no computador cabem numa linha, junto de
       "op: kleber" (antes terminavam cortadas em "…"). No celular quebram em até 2 linhas (ihm.css). */
    almStop: '<b>ALM 01</b> · emergência acionada · operador a caminho',
    almCafe: '<b>ALM 03</b> · café baixo · aperte REABASTECER CAFÉ',
    almCafe0: '<b>ALM 04</b> · café crítico · operador em modo economia',
    almOk: '<b>OK</b> · sem alarmes · urgências: nenhuma',
    almLang: '<b>INFO</b> · English version: carregando…',
    egg: {
      cfgTitle: 'TELA 99 · CONFIGURAÇÃO', gameTitle: 'TELA 99 · MODO JOGADOR',
      lines: ['acesso técnico solicitado', 'operador: kleber', 'senha de técnico:'],
      ok: 'ACESSO LIBERADO · modo jogador ativo',
      kick: 'modo jogador · usuário', nick: 'PSYCOPATA',
      soon: 'link em breve', back: '← voltar à operação',
      alm: '<b>MANUT</b> · modo jogador · produtividade: em análise',
      holdAria: 'Relógio'
    },
    potAria: 'Tamanho do texto: %s. Girar para mudar',
    /* somOn/somOff = o que o leitor de tela fala no botão de som (rodapé do monitor) */
    somOn: 'Som do painel: ligado. Apertar para desligar', somOff: 'Som do painel: desligado. Apertar para ligar',
    zoomIn: '⊕ aproximar', zoomOut: '⊖ afastar',
    boot: [
      /* 4 linhas (eram 7): a partida ficou ~0,7 s mais curta (revisão de 02/12/2026) */
      'IHM-KF BIOS v2026.11',
      'aquecendo o tubo ............... OK',
      'carregando drivers: elétrica, web, café ... OK',
      'iniciando tela principal'
    ]
  },

  /* ---------- NAV: as 8 telas, na ordem das teclas 0 a 7 ----------
     [id da tela, rótulo curto da tecla, rótulo longo (opcional, usado no toque e no leitor de tela)] */
  NAV: [
    ['home', 'Início'],
    ['sobre', 'Sobre'],
    ['projetos', 'Projetos'],
    ['campo', 'Em campo'],
    ['exp', 'Histórico'],
    ['hab', 'Habilid.', 'Habilidades'],
    ['manual', 'Manual'],
    ['contato', 'Contato']
  ],

  /* ---------- S: conteúdo de cada tela ----------
     S[id] = [título da barra de status, função que devolve o HTML da tela].
     B = caminho até a raiz do site ('' ou '../'), para os endereços das imagens.
     A tela Início (home) é montada no ihm.js, porque mostra o nível de café.
     Nada de style="" aqui: a política de segurança bloqueia. Use classes do ihm.css. */
  S: {
    /* Tela 01: quem é o Kleber, com ficha de dados ao lado */
    sobre: ['TELA 01 · SOBRE', function (B) {
      return (
        '<p class="k">do fio ao código</p>' +
        '<h2>Quem opera esta máquina</h2>' +
        '<div class="cols">' +
          '<div>' +
            '<p>Passei por manutenção elétrica, rede de telecom, torno CNC e linha de produção. Hoje sou <strong>Técnico em Elétrica</strong> e, em paralelo, <strong>desenvolvedor web</strong>, formado em Análise e Desenvolvimento de Sistemas pela Fatec Mogi Mirim.</p>' +
            '<p>Da elétrica eu trouxe o hábito de documentar, testar antes de ligar e não deixar ponta solta. No código isso vira validação no servidor, testes automatizados e documentação que outra pessoa consegue ler.</p>' +
            '<p>Procuro vaga de desenvolvedor e projetos de freela: sites, sistemas e páginas de pagamento para pequenas empresas.</p>' +
          '</div>' +
          '<dl class="kv">' +
            '<dt>foco</dt><dd>Web full stack</dd>' +
            '<dt>formação</dt><dd>ADS, Fatec Mogi Mirim (dez/2026) · Técnico em Eletrônica, ETEC (2010)</dd>' +
            '<dt>atual</dt><dd>Técnico em Elétrica, Multibioenergia</dd>' +
            '<dt>idiomas</dt><dd>Português · Inglês básico</dd>' +
          '</dl>' +
        '</div>'
      );
    }],

    /* Tela 02: cartões de projeto. "detalhes" da Doces da Jaci abre a tela jaci (abaixo).
       "projetos no ar" (T.tiles, acima) conta os cartões com a bolinha verde (st on):
       Doces da Jaci, APE-708 e este portfólio = 3. A Doca está aprovada, não no ar.
       O Spin Educação saiu em 16/12/2026, porque o site saiu do ar (decisão 32). */
    projetos: ['TELA 02 · PROJETOS', function (B) {
      return (
        '<p class="k">coisas que já estão rodando (ou quase)</p>' +
        '<h2>Projetos</h2>' +
        '<div class="cards">' +
          /* Doces da Jaci: freela (decisão do Kleber, 16/12/2026). Sem preço nenhum no texto:
             os preços mudam e a fonte atualizada é o próprio site da confeitaria */
          '<div class="card">' +
            '<span class="st on">no ar · freela</span>' +
            '<h3>Doces da Jaci</h3>' +
            '<p>Identidade visual e site vitrine de uma confeitaria de Mogi Mirim, com pedido pelo WhatsApp. Cardápio num arquivo de dados, contador de visitas sem cookies, 35 testes antes de cada publicação e mais 12 testes no navegador.</p>' +
            '<span class="stk">HTML · CSS · Node.js · Playwright · Render</span>' +
            '<button class="lk" type="button" data-s="jaci">detalhes →</button>' +
            '<a href="https://docesdajaci.com.br" target="_blank" rel="noopener">site no ar ↗</a>' +
            '<a href="https://github.com/klebber1/doces-da-jaci" target="_blank" rel="noopener">código ↗</a>' +
          '</div>' +
          /* APE-708: freela (25/12/2026). Autorização do corretor e da incorporadora para mostrar as telas;
             os nomes deles ficam fora do texto. Sem número de leads: só entram quando existirem (decisão 34) */
          '<div class="card">' +
            '<span class="st on">no ar · freela</span>' +
            '<h3>APE-708</h3>' +
            '<p>Página inicial e 9 landing pages de apartamentos, com formulário que grava cada contato numa planilha Google. Feitas para captar leads a partir de anúncios.</p>' +
            '<span class="stk">HTML · CSS · JavaScript · Apps Script · Render</span>' +
            '<button class="lk" type="button" data-s="ape">detalhes →</button>' +
            '<a href="https://ape708.com.br" target="_blank" rel="noopener">site no ar ↗</a>' +
          '</div>' +
          '<div class="card">' +
            '<span class="st wip">aprovado · Multibioenergia</span>' +
            '<h3>Doca segura NR-12</h3>' +
            '<p>Barreira, semáforo e sirene para carregamento de caminhões. Protótipo em Arduino (C++), versão final em CLP.</p>' +
            '<span class="stk">C++ · Arduino · CLP · NR-12</span>' +
            '<a href="https://github.com/klebber1/Dock_project" target="_blank" rel="noopener">código do protótipo ↗</a>' +
          '</div>' +
          '<div class="card">' +
            '<span class="st on">você está nele</span>' +
            '<h3>Este portfólio</h3>' +
            '<p>Feito à mão em HTML, CSS e JavaScript puros. Nenhum CLP foi ferido na produção desta IHM.</p>' +
            '<span class="stk">HTML · CSS · JavaScript</span>' +
          '</div>' +
        '</div>'
      );
    }],

    /* Tela 02.1: detalhes da Doces da Jaci. Não tem tecla própria: abre pelo botão
       "detalhes" do cartão na tela Projetos e volta por "◂ projetos".
       Fonte: base de conhecimento do projeto, de 28/12/2026 (versão 1.4.2, Revisão 26), conferida no
       repositório klebber1/doces-da-jaci, commit c5cfdf2. Nada aqui pode ser inventado e nenhum
       preço entra no texto. Números de visitas e pedidos só entram quando houver medição.
       Imagens (.pics.web no ihm.css), as duas em 1200 x 630:
         doces-da-jaci-logo-v2.jpg = imagem de compartilhamento do site (src/img/marca/og-v2.jpg);
         doces-da-jaci-site-v2.jpg = topo do site 1.4.2, fotografado numa construção local, sem preços.
       Quando trocar uma imagem, mude o nome do arquivo: o Render guarda /assets/* em cache por 7 dias. */
    jaci: ['TELA 02.1 · PROJETO DOCES DA JACI', function (B) {
      return (
        '<button class="lk" type="button" data-s="projetos">◂ projetos</button>' +
        '<p class="k">projeto real · freela · no ar</p>' +
        '<h2>Doces da Jaci</h2>' +
        '<p>Identidade visual e site de uma confeitaria caseira de Mogi Mirim (SP). A confeitaria atendia só pelo WhatsApp e não tinha presença na internet. O site mostra os doces por categoria, com foto e descrição, e cada botão abre o WhatsApp com o pedido já escrito. Não há carrinho, cadastro nem pagamento: o pedido continua no canal que a confeitaria já usava.</p>' +
        '<div class="pics web">' +
          '<img src="' + B + 'assets/img/projetos/doces-da-jaci-site-v2.jpg" alt="Topo do site da Doces da Jaci no computador: logo Bolos e Doces da Jaci, a frase Feitos com amor para adoçar sua vida e dois bolos" width="1200" height="630" loading="lazy">' +
          '<img src="' + B + 'assets/img/projetos/doces-da-jaci-logo-v2.jpg" alt="Selo do logo Bolos e Doces da Jaci, com chapéu de chef, morangos e bolo" width="1200" height="630" loading="lazy">' +
        '</div>' +
        '<dl class="kv kv2">' +
          '<dt>período</dt><dd>desde novembro de 2026 · em manutenção contínua</dd>' +
          '<dt>versão</dt><dd>1.4.2 · 26 revisões documentadas</dd>' +
          '<dt>meu papel</dt><dd>identidade visual, peças gráficas, código, testes, segurança, privacidade, publicação e documentação (sozinho)</dd>' +
          '<dt>página</dt><dd>HTML e CSS à mão; o único JavaScript no navegador é o do contador</dd>' +
          '<dt>conteúdo</dt><dd>cardápio num arquivo JSON; um script em Node.js, sem dependências, monta o site</dd>' +
          '<dt>testes</dt><dd>35 testes de unidade antes de cada publicação e 12 testes no navegador (Playwright e axe-core)</dd>' +
          '<dt>hospedagem</dt><dd>Render · domínio próprio com HTTPS</dd>' +
          '<dt>documentos</dt><dd>modelo Volere: requisitos, 8 diagramas e plano de testes</dd>' +
        '</dl>' +
        '<ul class="chk">' +
          '<li><b>Identidade visual:</b> redesenhei o logo em vetor (SVG), criei a versão horizontal, folheto A5, banner para o status do WhatsApp, panfleto e, depois, o logo novo "Bolos e Doces da Jaci".</li>' +
          '<li><b>Sem framework:</b> comparei com Next.js. Uma página de vitrine não precisa de framework, servidor nem banco de dados. Sem dependências no site, não há nada para atualizar, e a política de segurança pode ser rígida.</li>' +
          '<li><b>Conteúdo separado do código:</b> para mudar um preço ou um doce, edito só o arquivo de dados; o site é montado na publicação.</li>' +
          '<li><b>Segurança:</b> CSP com default-src \'none\', que só libera arquivos do próprio site e o envio da contagem, HSTS de 1 ano e outros cabeçalhos, sem cookies nem formulários. Nota A+ (130/100) no MDN HTTP Observatory em 28/12/2026.</li>' +
          '<li><b>Privacidade (LGPD):</b> contador de visitas e de cliques nos botões do WhatsApp (GoatCounter), sem cookies, com o script servido pelo próprio site e um aviso de privacidade.</li>' +
          '<li><b>Gestão do negócio:</b> planilha de controle no Google Planilhas, com um Apps Script que atualiza as visitas e os cliques do site.</li>' +
          '<li><b>Testes na publicação:</b> se um teste falhar, a versão nova não sobe e a anterior continua no ar. Um dos testes confere o número do WhatsApp em todos os links.</li>' +
          '<li><b>Acessibilidade:</b> contraste WCAG 2.2 AA em todos os textos, foco visível e animações desligadas com "reduzir movimento".</li>' +
        '</ul>' +
        '<a class="btnl" href="https://docesdajaci.com.br" target="_blank" rel="noopener">ver o site no ar ↗</a>' +
        '<a class="btnl" href="https://github.com/klebber1/doces-da-jaci" target="_blank" rel="noopener">código no GitHub ↗</a>'
      );
    }],

    /* Tela 02.2: detalhes do APE-708. Abre pelo botão "detalhes" do cartão na tela Projetos.
       Fontes: base de conhecimento do projeto (16/12/2026) e o site no ar, conferido em 25/12/2026
       (versão 0.14.0: página inicial, 9 landing pages e política de privacidade).
       Imagens (.pics.web no ihm.css), as duas em 1200 x 630, capturadas do site no ar.
       Nada de número de leads ou conversão enquanto não houver medição real (decisão 34). */
    ape: ['TELA 02.2 · PROJETO APE-708', function (B) {
      return (
        '<button class="lk" type="button" data-s="projetos">◂ projetos</button>' +
        '<p class="k">projeto real · freela · no ar</p>' +
        '<h2>APE-708</h2>' +
        '<p>Site de um corretor de imóveis de São Paulo para transformar cliques de anúncio em contatos. São uma página inicial, 9 landing pages (uma por empreendimento) e uma política de privacidade. O corretor não tinha um endereço próprio para onde mandar quem clicava no anúncio, e não havia orçamento para servidor, banco de dados nem ferramentas pagas.</p>' +
        '<div class="pics web">' +
          '<img src="' + B + 'assets/img/projetos/ap708-landing.jpg" alt="Landing page de um empreendimento no computador: chamada à esquerda e formulário de contato à direita" width="1200" height="630" loading="lazy">' +
          '<img src="' + B + 'assets/img/projetos/ap708-celular.jpg" alt="Três telas no celular: lista de empreendimentos, capa de uma landing page e formulário de contato" width="1200" height="630" loading="lazy">' +
        '</div>' +
        '<dl class="kv kv2">' +
          '<dt>período</dt><dd>desde novembro de 2026</dd>' +
          '<dt>meu papel</dt><dd>requisitos, design, código, segurança, publicação e documentação (sozinho)</dd>' +
          '<dt>páginas</dt><dd>HTML, CSS e JavaScript puros, sem framework</dd>' +
          '<dt>contatos</dt><dd>Google Apps Script gravando numa planilha Google</dd>' +
          '<dt>hospedagem</dt><dd>Render, site estático · domínio próprio com HTTPS</dd>' +
          '<dt>documentos</dt><dd>especificação de requisitos no modelo Volere</dd>' +
        '</dl>' +
        '<ul class="chk">' +
          '<li><b>Formulário na capa:</b> nome, WhatsApp, e-mail opcional e autorização LGPD. Cada landing tem ainda botões de WhatsApp com a mensagem pronta.</li>' +
          '<li><b>Validação nas duas pontas:</b> os dados são conferidos na página e de novo no servidor, com proteção contra robôs, envios repetidos e fórmulas maliciosas na planilha.</li>' +
          '<li><b>Segurança:</b> Content-Security-Policy sem \'unsafe-inline\', HSTS de 1 ano e outros cabeçalhos, revisados com base no OWASP.</li>' +
          '<li><b>LGPD:</b> coleta mínima (sem CPF, renda ou documentos), caixa de autorização desmarcada e política de privacidade publicada.</li>' +
        '</ul>' +
        '<a class="btnl" href="https://ape708.com.br" target="_blank" rel="noopener">ver o site no ar ↗</a>'
      );
    }],

    /* Tela 03: o caso do painel de iluminação, com gráfico de barras (classes w100/w9/w7 no ihm.css) */
    campo: ['TELA 03 · EM CAMPO', function (B) {
      return (
        '<p class="k">antes do código, muito fio · em andamento</p>' +
        '<h2>Iluminação do galpão</h2>' +
        '<div class="cols">' +
          '<div>' +
            '<p>O painel era alimentado por cabo de 6 mm² vindo de 250 m. A queda de tensão passava de 10%. Trocar por 70 mm² no mesmo trajeto custaria mais de R$ 80 mil.</p>' +
            '<p>Minha proposta: mudar o painel de lugar. Alimentação nova de 96 m em 35 mm², por R$ 20 a 30 mil.</p>' +
            '<div class="bars" role="img" aria-label="Resistência relativa do cabo: antes 41,7; opção de 80 mil 3,6; solução adotada 2,7">' +
              '<div class="bar bad"><span>antes · 6&nbsp;mm²</span><span class="tr"><i class="w100"></i></span><span>41,7</span>' +
              '</div>' +
              '<div class="bar"><span>R$ 80 mil · 70&nbsp;mm²</span><span class="tr"><i class="w9"></i></span><span>3,6</span>' +
              '</div>' +
              '<div class="bar me"><span>adotada · 35&nbsp;mm²</span><span class="tr"><i class="w7"></i></span><span>2,7</span>' +
              '</div>' +
            '</div>' +
            '<p class="nota">L ÷ S: comprimento dividido pela bitola. Menor é melhor.</p>' +
          '</div>' +
          '<div class="pics">' +
            '<img src="' + B + 'assets/img/trabalhos/painel-iluminacao-porta.jpg" alt="Porta do painel com 10 chaves seletoras">' +
            '<img src="' + B + 'assets/img/trabalhos/painel-montagem.jpg" alt="Interior de painel com disjuntores e contatores">' +
          '</div>' +
        '</div>' +
        /* Segundo trabalho da tela: OUTRO painel, o da iluminação externa do almoxarifado
           (não é o painel do galpão acima). .sep = linha separando os dois trabalhos */
        '<p class="k sep">outro painel · almoxarifado</p>' +
        '<h2>Iluminação externa</h2>' +
        '<div class="cols">' +
          '<div>' +
            '<p>Montei o painel de automação da iluminação externa do almoxarifado e coordenei a instalação. Uma chave seletora de 3 posições escolhe o modo: manual, desligado ou automático, comandado por fotocélula.</p>' +
            '<p>Um sinaleiro para cada modo: âmbar no manual, verde no automático. Desligado, os dois ficam apagados.</p>' +
          '</div>' +
          '<div class="pics one">' +
            '<img src="' + B + 'assets/img/trabalhos/painel-externa-interno.jpg" alt="Painel aberto: fiação da porta amarrada, disjuntor bipolar, contator e bornes em trilho DIN">' +
          '</div>' +
        '</div>' +
        /* Os 3 estados da chave seletora, lado a lado. A bolinha (.lt) repete a cor do sinaleiro aceso */
        '<div class="est">' +
          '<figure><img src="' + B + 'assets/img/trabalhos/painel-externa-manual.jpg" alt="Chave em MANUAL, sinaleiro âmbar aceso"><figcaption><i class="lt am"></i>manual</figcaption></figure>' +
          '<figure><img src="' + B + 'assets/img/trabalhos/painel-externa-desligado.jpg" alt="Chave em DESLIGADO, nenhum sinaleiro aceso"><figcaption><i class="lt"></i>desligado</figcaption></figure>' +
          '<figure><img src="' + B + 'assets/img/trabalhos/painel-externa-automatico.jpg" alt="Chave em AUTOMÁTICO, sinaleiro verde aceso"><figcaption><i class="lt vd"></i>automático</figcaption></figure>' +
        '</div>' +
        /* Terceiro trabalho da tela: painel da iluminação externa da OFICINA (2 circuitos).
           Mesmo funcionamento do painel do almoxarifado; instalado, mas ainda sem a fiação */
        '<p class="k sep">outro painel · oficina · instalado, aguardando fiação</p>' +
        '<h2>Iluminação externa da oficina</h2>' +
        '<p>Montei também o painel da oficina e coordenei a instalação. O funcionamento é o mesmo do almoxarifado (manual, desligado ou automático por fotocélula), mas com 2 circuitos: a iluminação externa lateral e a frontal da oficina. Cada circuito tem a sua chave seletora e os seus sinaleiros, âmbar e verde.</p>' +
        '<p>Já está instalado no local. Falta puxar a fiação para entrar em operação.</p>' +
        /* .duo: foto em pé + foto deitada com a mesma altura, embaixo do texto (ver ihm.css) */
        '<div class="pics duo">' +
          '<img src="' + B + 'assets/img/trabalhos/painel-oficina-frente.jpg" alt="Frente do painel da oficina: duas chaves seletoras e dois pares de sinaleiros, âmbar e verde">' +
          '<img src="' + B + 'assets/img/trabalhos/painel-oficina-interno.jpg" alt="Painel da oficina aberto: disjuntores e dois contatores em trilho DIN, porta com a fiação amarrada">' +
        '</div>'
      );
    }],

    /* Tela 04: histórico profissional, do mais recente para o mais antigo. class="now" = atual */
    exp: ['TELA 04 · HISTÓRICO DE EVENTOS', function (B) {
      return (
        '<p class="k">histórico de operação</p>' +
        '<h2>Por onde passei</h2>' +
        '<table class="hist">' +
          '<thead>' +
            '<tr><th>Período</th><th>Evento</th></tr>' +
          '</thead>' +
          '<tbody>' +
            '<tr class="now"><td>dez/2025 → hoje</td><td><b>Técnico em Elétrica · Multibioenergia</b>. Atuando como encarregado da manutenção elétrica.</td></tr>' +
            '<tr><td>dez/2024 → dez/2025</td><td><b>Eletricista Júnior · Multibioenergia</b>. Único eletricista da empresa por um bom tempo.</td></tr>' +
            '<tr><td>2022 → dez/2026</td><td><b>ADS · Fatec Mogi Mirim</b>. Estágio: site completo da Spin Educação.</td></tr>' +
            '<tr><td>fev/2021 → out/2024</td><td><b>Operador de Torno CNC · Eaton</b>. Metrologia com Renishaw, Zeiss e projetor de perfil.</td></tr>' +
            '<tr><td>jan/2019 → fev/2021</td><td><b>Auxiliar de Produção · Mars</b></td></tr>' +
            '<tr><td>mai/2017 → jan/2019</td><td><b>Eletricista Autônomo</b>. Residencial e comercial.</td></tr>' +
            '<tr><td>abr/2013 → mai/2017</td><td><b>Técnico de Rede · NET (hoje Claro)</b></td></tr>' +
            '<tr><td>nov/2007 → jun/2011</td><td><b>Auxiliar de Elétrica · Dominantte</b></td></tr>' +
          '</tbody>' +
        '</table>'
      );
    }],

    /* Tela 05: habilidades como mapa de E/S de CLP (DI = entrada digital, DO = saída digital) */
    hab: ['TELA 05 · HABILIDADES (E/S)', function () {
      /* l() monta uma lista de "entradas" numeradas 01, 02... todas ligadas (ON) */
      function l(a) {
        return a.map(function (x, i) {
          return '<li><span>' + (i < 9 ? '0' : '') + (i + 1) + ' ' + x + '</span><b>ON</b></li>';
        }).join('');
      }
      return (
        '<p class="k">mapa de entradas e saídas</p>' +
        '<h2>Caixa de ferramentas</h2>' +
        '<div class="io">' +
          '<div><h3>DI · web</h3><ul>' + l(['JavaScript', 'TypeScript', 'HTML', 'CSS', 'Node.js', 'Express', 'Next.js', 'React', 'PHP']) + '</ul></div>' +
          '<div><h3>DI · dados e linguagens</h3><ul>' + l(['PostgreSQL', 'Supabase', 'Firestore', 'MySQL', 'C', 'C++', 'Git']) + '</ul></div>' +
          '<div><h3>DO · elétrica</h3><ul>' + l(['Comandos e painéis', 'Instal. industriais', 'CLP · NR-12', 'Metrologia', 'NR-10 com SEP', 'NR-35', 'PEMT']) + '</ul></div>' +
        '</div>'
      );
    }],

    /* Tela 06: "manual de instruções" do Kleber, em tom de brincadeira */
    manual: ['TELA 06 · MANUAL', function (B) {
      return (
        '<p class="k">leia antes de ligar</p>' +
        '<h2>Manual de instruções</h2>' +
        '<div class="man">' +
          '<div><b>Modo de operação</b><span>Entende o problema, planeja e já começa a fazer.</span></div>' +
          '<div><b>Comunicação</b><span>Pessoalmente é o canal preferido. Mudança de última hora não é suportada pelo fabricante.</span></div>' +
          '<div><b>Travou?</b><span>Muda de tarefa ou vai jogar. Às vezes a solução volta junto.</span></div>' +
          '<div><b>Garantia</b><span>Prazo combinado, tudo documentado, dúvidas respondidas.*</span></div>' +
          '<div><b>Condições ideais de operação</b><span>Rende mais com foco e poucas interrupções. Trilha sonora obrigatória.</span></div>' +
          '<div><b>Ponto forte de fábrica</b><span>Se quebrou e tem fio, me chamam.</span></div>' +
        '</div>' +
        '<p class="nota mt">* válido para o escopo original.</p>' +
        /* Limitações: a frase de fábrica vem logo depois da curiosidade, de propósito (uma contradiz a outra) */
        '<h3 class="mh">Limitações conhecidas</h3>' +
        '<ul class="lim">' +
          '<li>Ao ligar de manhã, opera em modo economia: pouca conversa até o primeiro café.</li>' +
          '<li>Não se contenta em saber que funciona, precisa saber como funciona, mesmo quando ninguém pediu.</li>' +
        '</ul>' +
        '<p class="frase"><small>frase de fábrica</small>“Se está funcionando, não mexe.”</p>' +
        /* Histórico de versões: marcos pessoais, do mais recente para o mais antigo (mesma tabela da tela 04) */
        '<h3 class="mh">Histórico de versões</h3>' +
        '<table class="hist">' +
          '<tbody>' +
            '<tr class="now"><td>dez/2026</td><td>Conclusão do curso de ADS na Fatec Mogi Mirim.</td></tr>' +
            '<tr><td>fev/2025</td><td>Nascimento do filho.</td></tr>' +
            '<tr><td>24/01/2024</td><td>Casamento no civil.</td></tr>' +
            '<tr><td>2012</td><td>Mudança de São Paulo para Mogi Mirim.</td></tr>' +
          '</tbody>' +
        '</table>'
      );
    }],

    /* Tela 07: contato. Sem formulário: só links (RNF-LEG-01) */
    contato: ['TELA 07 · CONTATO', function (B) {
      return (
        '<p class="k">canal de comunicação</p>' +
        '<h2>Tem um projeto?<br>Eu tenho café.</h2>' +
        '<p>Para freela ou vaga de desenvolvedor. Me chame por e-mail ou no LinkedIn.</p>' +
        '<a class="btnl" href="https://www.linkedin.com/in/kleber-franzotti-das-neves-122060149" target="_blank" rel="noopener">LinkedIn ↗</a>' +
        '<a class="btnl" href="https://github.com/klebber1" target="_blank" rel="noopener">GitHub ↗</a>' +
        '<a class="btnl" href="mailto:kleberfronsnows@gmail.com">kleberfronsnows@gmail.com</a>'
      );
    }],

    /* Tela do botão de emergência: contato direto. Não tem tecla própria */
    estop: ['ALARME · PARADA DE EMERGÊNCIA', function (B) {
      return (
        '<div class="estop-msg">' +
          '<p class="k">parada de emergência acionada</p>' +
          '<h2>Precisa de mim agora?</h2>' +
          '<p>Sem problema: atender emergência fora do horário já é rotina na fábrica. Me chame direto:</p>' +
          '<a class="btnl" href="mailto:kleberfronsnows@gmail.com">kleberfronsnows@gmail.com</a>' +
          '<a class="btnl" href="https://www.linkedin.com/in/kleber-franzotti-das-neves-122060149" target="_blank" rel="noopener">LinkedIn ↗</a>' +
          '<p class="nota mt">Para rearmar, aperte o botão de emergência de novo ou qualquer botão de tela.</p>' +
        '</div>'
      );
    }]
  },
};
