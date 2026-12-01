# =====================================================================
# Portfólio Kleber Franzotti das Neves · gerador das texturas em SVG
#
# Gera três imagens pequenas usadas pelo ihm.css:
#   assets/img/sujeira-chapa.svg  = poeira, manchas e arranhões da carcaça
#                                   e da moldura do monitor (parte externa)
#   assets/img/sujeira-vidro.svg  = pontinhos de poeira e marcas de dedo
#                                   no vidro da tela (bem fracas, longe do meio)
#   assets/img/engrenagem.svg     = engrenagem do portão da abertura
#
# Por que gerar por script, e não desenhar à mão: as manchas e a poeira
# precisam de posições "aleatórias", mas que não mudem a cada vez que o
# script roda. A semente fixa (random.seed) garante o mesmo desenho sempre.
#
# Como usar (na raiz do repositório):
#     python3 tools/gen_texturas.py
#
# Depois de mudar algo aqui, aumente o "?v=" do ihm.css no gen_ihm.py,
# porque as imagens são chamadas pelo CSS e o navegador guarda cópia.
# =====================================================================
import math
import random

random.seed(2026)                     # semente fixa: o desenho sai igual sempre


def salvar(caminho, svg):
    """Grava o SVG e avisa no terminal."""
    open(caminho, 'w', encoding='utf-8').write(svg)
    print('ok', caminho)


# ---------------------------------------------------------------------
# 1. Sujeira da chapa (carcaça e moldura)
# O desenho tem 1100 x 780, o mesmo tamanho do painel no computador.
# No celular o painel é mais alto e a imagem estica (preserveAspectRatio
# none): como são manchas borradas, esticar não aparece.
# Camadas, de baixo para cima:
#   a) ruído fino (feTurbulence) bem transparente: textura de poeira;
#   b) manchas marrom-claras borradas (poeira e graxa seca), quase todas perto das bordas
#      e embaixo, onde a sujeira junta numa fábrica de verdade;
#   c) arranhões claros curtos, também perto das bordas (tinta gasta).
# ---------------------------------------------------------------------
W, H = 1100, 780


def perto_da_borda():
    """Sorteia um ponto perto de uma das bordas (mais chance embaixo)."""
    lado = random.choices(['baixo', 'cima', 'esq', 'dir'], weights=[4, 1, 2, 2])[0]
    if lado == 'baixo':
        return random.uniform(0, W), random.uniform(H - 90, H)
    if lado == 'cima':
        return random.uniform(0, W), random.uniform(0, 50)
    if lado == 'esq':
        return random.uniform(0, 60), random.uniform(0, H)
    return random.uniform(W - 60, W), random.uniform(0, H)


manchas = []
for _ in range(30):
    x, y = perto_da_borda()
    rx, ry = random.uniform(30, 110), random.uniform(10, 40)
    op = random.uniform(.16, .34)
    # cor de poeira/graxa seca: marrom claro, porque a pintura é quase preta
    # (mancha escura sobre preto não aparece)
    manchas.append(f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{rx:.0f}" ry="{ry:.0f}" fill="#7a6650" opacity="{op:.2f}"/>')

riscos = []
for _ in range(34):
    x, y = perto_da_borda()
    ang = random.uniform(0, math.pi)
    tam = random.uniform(8, 38)
    x2, y2 = x + math.cos(ang) * tam, y + math.sin(ang) * tam
    op = random.uniform(.10, .26)
    riscos.append(f'<line x1="{x:.0f}" y1="{y:.0f}" x2="{x2:.0f}" y2="{y2:.0f}" stroke="#d8dde0" stroke-width="{random.uniform(.6, 1.4):.1f}" stroke-linecap="round" opacity="{op:.2f}"/>')

salvar('assets/img/sujeira-chapa.svg', f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="none">
<!-- Gerado por tools/gen_texturas.py: não edite à mão. Poeira, manchas e arranhões da chapa. -->
<defs>
  <!-- ruído fino: vira pontinhos escuros com transparência baixa -->
  <filter id="po" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7"/>
    <feColorMatrix values="0 0 0 0 .62  0 0 0 0 .56  0 0 0 0 .48  0 0 0 -2.2 1.25"/>
  </filter>
  <filter id="borra"><feGaussianBlur stdDeviation="14"/></filter>
</defs>
<rect width="{W}" height="{H}" filter="url(#po)" opacity=".22"/>
<g filter="url(#borra)">{''.join(manchas)}</g>
<g>{''.join(riscos)}</g>
</svg>
''')

# ---------------------------------------------------------------------
# 2. Sujeira do vidro da tela
# Fica POR CIMA do texto, então tudo aqui é muito fraco e fica longe do
# meio da tela (onde está o que se lê). Pontos de poeira + duas marcas de
# dedo (elipses claras borradas) num canto de baixo, onde se toca a tela.
# ---------------------------------------------------------------------
VW, VH = 800, 560


def longe_do_meio():
    """Sorteia um ponto fora do retângulo central da tela."""
    while True:
        x, y = random.uniform(0, VW), random.uniform(0, VH)
        if not (VW * .18 < x < VW * .82 and VH * .2 < y < VH * .8):
            return x, y


poeira = []
for _ in range(70):
    x, y = longe_do_meio()
    r = random.uniform(.5, 1.6)
    poeira.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.1f}" opacity="{random.uniform(.12, .35):.2f}"/>')

salvar('assets/img/sujeira-vidro.svg', f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {VW} {VH}" preserveAspectRatio="none">
<!-- Gerado por tools/gen_texturas.py: não edite à mão. Poeira e marcas de dedo no vidro. -->
<defs><filter id="dedo"><feGaussianBlur stdDeviation="9"/></filter></defs>
<g fill="#cfe9e4">{''.join(poeira)}</g>
<g fill="#cfe9e4" filter="url(#dedo)" opacity=".09">
  <ellipse cx="{VW - 95}" cy="{VH - 70}" rx="26" ry="34" transform="rotate(-25 {VW - 95} {VH - 70})"/>
  <ellipse cx="{VW - 150}" cy="{VH - 40}" rx="22" ry="30" transform="rotate(-10 {VW - 150} {VH - 40})"/>
  <ellipse cx="70" cy="{VH - 60}" rx="20" ry="28" transform="rotate(20 70 {VH - 60})"/>
</g>
</svg>
''')

# ---------------------------------------------------------------------
# 3. Engrenagem do portão
# Dentes trapezoidais em volta de um círculo, furo no meio e 6 "janelas".
# raio externo 100, raio de base 84, 16 dentes, centro em (100, 100).
# ---------------------------------------------------------------------
DENTES, R_EXT, R_BASE = 16, 100, 84
pts = []
for i in range(DENTES):
    a = 2 * math.pi * i / DENTES             # ângulo do começo deste dente
    p = 2 * math.pi / DENTES                 # ângulo de um dente + um vão
    # base do dente, topo do dente (mais estreito), base de novo
    for raio, frac in [(R_BASE, 0), (R_EXT, .12), (R_EXT, .38), (R_BASE, .5)]:
        ang = a + p * frac
        pts.append(f'{100 + raio * math.cos(ang):.1f},{100 + raio * math.sin(ang):.1f}')

janelas = []
for i in range(6):
    ang = 2 * math.pi * i / 6
    cx, cy = 100 + 52 * math.cos(ang), 100 + 52 * math.sin(ang)
    janelas.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="13"/>')

salvar('assets/img/engrenagem.svg', f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
<!-- Gerado por tools/gen_texturas.py: não edite à mão. Engrenagem do portão da abertura. -->
<defs>
  <radialGradient id="aco" cx="40%" cy="35%" r="75%">
    <stop offset="0" stop-color="#8e969c"/><stop offset=".55" stop-color="#4b5257"/><stop offset="1" stop-color="#23272a"/>
  </radialGradient>
  <!-- máscara: corta o furo do eixo e as 6 janelas -->
  <mask id="furos"><rect width="200" height="200" fill="#fff"/><g fill="#000"><circle cx="100" cy="100" r="16"/>{''.join(janelas)}</g></mask>
</defs>
<polygon points="{' '.join(pts)}" fill="url(#aco)" stroke="#15181a" stroke-width="2" mask="url(#furos)"/>
<circle cx="100" cy="100" r="30" fill="none" stroke="#1b1e20" stroke-width="3" opacity=".8"/>
<circle cx="100" cy="100" r="9" fill="#141618"/>
</svg>
''')
