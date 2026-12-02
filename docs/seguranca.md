# Segurança do portfólio

Revisão de 01/12/2026, feita sobre a v24. Linguagem simples, sem exagero.

## Resumo honesto

O site é **estático**: só HTML, CSS, JavaScript e imagens. Não tem banco de dados,
login, formulário nem servidor rodando código. Isso elimina os ataques mais comuns
(roubar dados de usuário, invadir um banco, injetar SQL). O código já estava bem
cuidado: política de segurança (CSP) rígida, nenhum script dentro do HTML, todos os
links externos com `rel="noopener"`, nenhuma senha ou chave no repositório.

O risco real de um site assim **não está no código**, está nas **contas**:
quem entrar no seu GitHub, no Render ou na Hostinger consegue trocar o site
inteiro ou roubar o domínio. Por isso a parte mais importante desta lista é a 1.

## 1. Contas (o mais importante)

| Conta | O que fazer | Por quê |
|---|---|---|
| GitHub | Ligar a verificação em duas etapas (2FA) com aplicativo autenticador | Quem entra aqui faz push na `main` e o Render publica sozinho |
| Render | 2FA, ou entrar só "com o GitHub" (aí vale o 2FA do GitHub) | Dá para trocar o site, o domínio e as configurações |
| Hostinger | 2FA + **renovação automática do domínio** + **bloqueio de transferência** (Domain Lock) | Domínio vencido ou transferido = alguém pode comprar e colocar outra coisa no seu endereço |
| Gmail do contato | 2FA | É o e-mail público do site; recebe pedidos de recuperação de senha |

Guarde os códigos de recuperação do 2FA num lugar fora do celular.

## 2. Cabeçalhos de segurança (`render.yaml`)

O Render envia "cabeçalhos" junto com cada página, e o navegador obedece.

| Cabeçalho | Já tinha? | O que faz |
|---|---|---|
| Content-Security-Policy | sim (agora com `object-src 'none'` e `upgrade-insecure-requests`) | Lista do que a página pode carregar. Um script injetado de fora não roda |
| Strict-Transport-Security (HSTS) | **novo** | O navegador só abre o site com `https://` por 1 ano |
| X-Frame-Options | **novo** | Ninguém coloca o site dentro de outra página (golpe do "clique escondido") |
| X-Content-Type-Options | sim | O navegador não "adivinha" tipo de arquivo |
| Referrer-Policy | sim | Sites externos só veem o domínio de onde o visitante veio |
| Permissions-Policy | sim (agora com `payment` e `usb`) | Câmera, microfone, localização etc. desligados |
| Cross-Origin-Opener-Policy | **novo** | A página não divide a janela com sites abertos a partir dela |

**Cuidado:** a CSP bloqueia o que não está liberado. Se um dia colocar algo vindo de
outro site (um vídeo do YouTube, um script de estatística), ele **não vai aparecer**
até ser liberado no `render.yaml`. Isso é proposital.

## 3. Dados pessoais no site

- **Aparecem de propósito:** nome, e-mail de contato, LinkedIn, GitHub, Steam e
  convite do Discord (no modo jogador). O e-mail público recebe spam com o tempo:
  é o preço de ter contato direto. Não há telefone, endereço, CPF nem cidade exata.
- **Nome de usuário do Discord:** não aparece no site nem no histórico do Git
  (conferido em 01/12/2026). Só o link de convite `discord.gg/...`.
- **Fotos:** antes de subir foto nova, confira se não aparece placa de carro,
  crachá, documento, nome de cliente ou endereço. As 15 fotos atuais foram
  conferidas em 01/12/2026: nenhuma tem dados EXIF (nem GPS, nem modelo do
  celular). Foto tirada direto do celular costuma ter GPS: confira (teste 8).
- **Fontes:** desde 02/12/2026 ficam no próprio site (`assets/fonts/`). Antes
  vinham do Google Fonts, que recebia o IP de cada visitante. Hoje o site não
  carrega nada de fora, e a CSP só permite arquivos do próprio domínio
  (`style-src 'self'; font-src 'self'`).

## 4. Repositório (GitHub)

- O repositório é **público**: tudo o que estiver nele, inclusive o histórico de
  commits, qualquer pessoa lê. **Nunca** faça commit de senha, token, `.env`,
  backup de banco ou planilha pessoal. Apagar num commit novo não resolve: fica no
  histórico. Se acontecer, troque a senha/token na hora.
- Conferido em 01/12/2026: nenhum segredo nos 26 commits. A varredura de segredos
  (secret scanning) e o bloqueio de push com segredo (push protection) do GitHub
  estão **ligados**.
- As pastas `tools/`, `docs/` e o `README.md` também ficam acessíveis pelo site
  (ex.: `kleberfranzotti.com/tools/gen_ihm.py`). Não é problema, porque o repositório
  já é público, mas lembre disso: nada sigiloso nessas pastas.

## 5. Domínio e e-mail (DNS na Hostinger)

Mesmo sem usar e-mail `@kleberfranzotti.com`, golpistas podem **mandar e-mail
fingindo ser** `contato@kleberfranzotti.com`. Dois registros TXT no DNS dizem aos
provedores (Gmail, Outlook) para recusar esses e-mails falsos.

**Primeiro confira** no painel de DNS da Hostinger se existe registro `MX`.
- **Se NÃO usa e-mail no domínio** (caso atual, até onde sei), crie:

  | Tipo | Nome | Valor |
  |---|---|---|
  | TXT | `@` | `v=spf1 -all` |
  | TXT | `_dmarc` | `v=DMARC1; p=reject; adkim=s; aspf=s` |

  E apague os registros `MX` e o SPF antigo da Hostinger, se existirem (só pode
  existir **um** registro que começa com `v=spf1`).
- **Se usa ou vai usar e-mail da Hostinger:** não crie os de cima. Use o SPF e o
  DKIM que a própria Hostinger indica e um DMARC começando em `p=none`.

Não mexa nos registros `A`/`CNAME` que apontam para o Render: são eles que fazem o
site abrir.

## 6. Testes para fazer

Faça depois de cada publicação que mexer no `render.yaml`, e uma vez por mês.

| # | Teste | Onde | O que esperar |
|---|---|---|---|
| 1 | Cabeçalhos | securityheaders.com → digite `https://kleberfranzotti.com` | Nota **A** ou **A+**, com todos os cabeçalhos da seção 2 em verde |
| 2 | Nota geral | developer.mozilla.org/observatory → `kleberfranzotti.com` | Nota **A** ou acima. Leia os itens em vermelho, se houver |
| 3 | Certificado HTTPS | ssllabs.com/ssltest → `kleberfranzotti.com` | Nota **A** ou acima (isso depende do Render, não do código) |
| 4 | Site não quebrou | Abrir o site, F12 → aba **Console**, navegar por todas as telas, PT e EN, e o `/simples/` | Nenhum erro vermelho com "Content Security Policy". Fontes, sons e fotos funcionando |
| 5 | Redirecionamentos | Digitar `http://kleberfranzotti.com` e `www.kleberfranzotti.com` | Sempre termina em `https://kleberfranzotti.com` com cadeado |
| 6 | E-mail falso bloqueado | internet.nl → aba "Teste de e-mail" → `kleberfranzotti.com` (ou mxtoolbox.com → SPF/DMARC) | SPF e DMARC encontrados e válidos |
| 7 | Vazamentos | Google: `site:kleberfranzotti.com` e `site:github.com/klebber1` | Só aparece o que você quer público |
| 8 | Foto nova | Antes de subir: botão direito na foto → Propriedades → Detalhes (Windows) | Sem localização GPS |
| 9 | E-mail vazado | haveibeenpwned.com → seu Gmail | Se aparecer, troque a senha daquele serviço |

**Sobre as notas:** nota A não quer dizer "impossível de invadir". Ela só confere
se os cabeçalhos estão lá. Para um site estático, A no securityheaders + 2FA nas
contas é um nível bom e suficiente.

## O que não precisa (para não gastar tempo)

- Firewall, antivírus de site, WAF, Cloudflare: o Render já entrega HTTPS; sem
  servidor rodando código, não há o que esses produtos protejam aqui.
- `rel="noreferrer"` em todos os links: o `Referrer-Policy` já cuida disso.
- Wiki do GitHub: o repositório tem a Wiki ligada sem uso. Pode desligar em
  Settings → Features → Wikis, só para não ter uma porta aberta à toa.
- HSTS "preload": só vale a pena quando o domínio estiver estável por muito tempo;
  é difícil de desfazer.
