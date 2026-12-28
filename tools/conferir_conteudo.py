# =====================================================================
# Portfólio Kleber Franzotti das Neves · conferência do conteúdo
#
# O mesmo conteúdo existe em 4 arquivos, escritos à mão:
#     assets/js/ihm-pt.js     telas da IHM em português
#     assets/js/ihm-en.js     telas da IHM em inglês
#     simples/index.html      versão simples em português
#     en/simples/index.html   versão simples em inglês
# Quando um número ou link muda num deles e não nos outros, o site passa a
# se contradizer. Este script confere isso. Ele NÃO muda nenhum arquivo:
# só lê e avisa. (Revisão de 02/12/2026, item 4.)
#
# Como usar (na raiz do repositório), antes de cada commit que mexe em texto:
#     python3 tools/conferir_conteudo.py
# Saída: "tudo certo" (código 0) ou a lista do que está faltando, diferente
# entre pt e en, ou proibido (código 1). Os comentários dos arquivos são ignorados: só conta o texto
# que o visitante vê.
#
# Para acrescentar um fato novo (ex.: um projeto com número de testes),
# ponha uma linha em FATOS. Para uma palavra que nunca pode aparecer no
# site, ponha em PROIBIDOS.
# =====================================================================
import re
import sys

ARQUIVOS = {
    'IHM pt':     ('assets/js/ihm-pt.js', 'pt'),
    'IHM en':     ('assets/js/ihm-en.js', 'en'),
    'simples pt': ('simples/index.html', 'pt'),
    'simples en': ('en/simples/index.html', 'en'),
}

# ---------------------------------------------------------------------
# FATOS: [descrição, texto em pt, texto em en]. Cada um precisa aparecer
# pelo menos uma vez em cada arquivo do seu idioma. Use None quando o
# texto é igual nos dois idiomas (números, links, nomes).
# ---------------------------------------------------------------------
FATOS = [
    ['em campo desde',           '2007', None],
    ['ano do técnico (ETEC)',    '2010', None],
    ['cidade',                   'Mogi Mirim', None],
    ['empresa atual',            'Multibioenergia', None],
    ['certificação NR-10',       'NR-10', None],
    ['certificação NR-35',       'NR-35', None],
    ['projeto da doca',          'NR-12', None],
    ['código da doca',           'github.com/klebber1/Dock_project', None],
    ['site da Doces da Jaci',    'docesdajaci.com.br', None],
    ['código da Doces da Jaci',  'github.com/klebber1/doces-da-jaci', None],
    # Testes da Doces da Jaci: os de unidade rodam a cada publicação; os de navegador, só localmente.
    ['testes de unidade da Doces', '35 testes', '35 unit tests'],
    ['testes de navegador da Doces', '12 testes', '12 browser tests'],
    ['site do APE-708',          'ape708.com.br', None],
    ['landing pages do APE-708', '9 landing', None],
    ['e-mail de contato',        'kleberfronsnows@gmail.com', None],
    ['LinkedIn',                 'linkedin.com/in/kleber-franzotti-das-neves-122060149', None],
    ['GitHub',                   'github.com/klebber1', None],
    ['iluminação: distância',    '250 m', None],
    ['iluminação: novo trajeto', '96 m', None],
    ['iluminação: cabo 35 mm²',  '35 mm', None],
    ['iluminação externa',       'fotocélula', 'photocell'],
    ['cargo atual',              'Técnico em Elétrica', 'Electrical Technician'],
    ['ADS concluído (decisão 33)', 'dez/2026', 'Dec 2026'],
]

# ---------------------------------------------------------------------
# PROIBIDOS: [descrição, expressão regular]. Não pode aparecer em nenhum
# arquivo (só no texto visível). Regras do Kleber para o site.
# ---------------------------------------------------------------------
PROIBIDOS = [
    ['nível no cargo de desenvolvedor (só o cargo real "Eletricista Júnior" pode)',
     r'(?i)j[uú]nior(?!\s*·\s*Multibioenergia)(?<!Eletricista J[uú]nior)(?!\s+Electrician)'],
    # O APE-708 aparece sem os nomes do cliente e da incorporadora (decisão 34).
    ['nome do cliente ou da incorporadora do APE-708', r'(?i)\bversati\b|\bengelux\b'],
    ['estagiário / intern',                   r'(?i)estagi[aá]ri[oa]|\bintern\b'],
    # O curso terminou em dez/2026: acusa se um texto antigo, de curso em andamento, voltar.
    # (?i) = ignora maiúsculas e minúsculas; \b = limite de palavra; | = ou; \s+ = um ou mais espaços.
    ['ADS como curso em andamento (decisão 33)',
     r'(?i)\bconcluindo\b|\bcursando\b|\bfinishing\b|conclusão\s+(no\s+)?2º\s+sem'],
    ['PeepRate (fica fora do site)',          r'(?i)peeprate'],
    ['Balcão Digital (fica fora do site)',    r'(?i)balc[aã]o digital'],
    ['endereço com www (o oficial é sem www)', r'www\.kleberfranzotti'],
    ['site do Spin (saiu do ar; decisão 32)', r'spin-educacao\.onrender'],
]


def texto_visivel(caminho):
    """Lê o arquivo e tira os comentários (/* */, // no início da linha e <!-- -->)."""
    t = open(caminho, encoding='utf-8').read()
    t = re.sub(r'/\*.*?\*/', ' ', t, flags=re.S)
    t = re.sub(r'<!--.*?-->', ' ', t, flags=re.S)
    t = re.sub(r'^\s*//.*$', ' ', t, flags=re.M)
    return t


def main():
    problemas = []
    textos = {nome: (texto_visivel(arq), lang, arq) for nome, (arq, lang) in ARQUIVOS.items()}

    for desc, pt, en in FATOS:
        for nome, (txt, lang, arq) in textos.items():
            procura = pt if (lang == 'pt' or en is None) else en
            if procura not in txt:
                problemas.append(f'FALTA   {nome:<11} {desc}: "{procura}" não aparece em {arq}')

    # Mesmo número de vezes em pt e em en, para cada tipo de página.
    # Pega o caso em que um "159" foi trocado e os outros não: o fato ainda
    # aparece, mas as traduções deixaram de bater. Só vale para os fatos que
    # são iguais nos dois idiomas (números, links, nomes).
    for desc, pt, en in FATOS:
        if en is not None:
            continue
        for tipo in ('IHM', 'simples'):
            n_pt = textos[tipo + ' pt'][0].count(pt)
            n_en = textos[tipo + ' en'][0].count(pt)
            if n_pt != n_en:
                problemas.append(f'DIFERE  {tipo:<11} {desc}: "{pt}" aparece {n_pt}x em pt e {n_en}x em en')

    for desc, regex in PROIBIDOS:
        for nome, (txt, lang, arq) in textos.items():
            for m in re.finditer(regex, txt):
                trecho = txt[max(0, m.start() - 30):m.end() + 30].replace('\n', ' ')
                problemas.append(f'PROIBIDO {nome:<11} {desc}: ...{trecho}...')

    if problemas:
        print('\n'.join(problemas))
        print(f'\n{len(problemas)} problema(s). Corrija nos 4 arquivos antes do commit.')
        return 1
    print(f'tudo certo: {len(FATOS)} fatos conferidos e {len(PROIBIDOS)} regras de palavras proibidas, nos 4 arquivos.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
