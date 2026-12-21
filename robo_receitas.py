#!/usr/bin/env python3
"""Robô do Pires no Leite (corre no GitHub Actions, 1 vez por semana).

Vai à Cookidoo (Bimby) buscar POUCAS receitas novas por semana, a partir das receitas
relacionadas com as que já existem, e guarda só o título, as doses e os ingredientes
(para a lista de compras). A preparação fica na Cookidoo — a app abre lá a receita.

Limites de propósito: no máximo 10 receitas novas e 60 páginas por semana, com pausas,
para ser como uma pessoa a consultar receitas — não uma cópia em massa.
"""
import datetime as dt, html, json, os, random, re, time, urllib.request

RAIZ = os.environ.get('GITHUB_WORKSPACE') or os.getcwd()
FICH = os.path.join(RAIZ, 'receitas-auto.json')
NOVAS_POR_SEMANA = int(os.environ.get('NOVAS', '10'))
MAX_PAGINAS = 60
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15'
URL = 'https://cookidoo.pt/recipes/recipe/pt-PT/{}'

# ─── que receitas servem (pratos principais, saudáveis) ───
CAT_RULES = [
    ('peixe', r'salm|pescad|bacalh|dourad|robal|atum|camar|peixe|lul|choc|polvo|sardinh|cavala|linguad|tamboril|marisc|corvina|pregado|truta|red ?fish|perca|faneca|carapau'),
    ('aves',  r'frango|peru|galinha|pato'),
    ('porco', r'porco|lombo|lombinh|entrecosto|febra|secretos|costeleta'),
    ('vaca',  r'vaca|vitela|novilho|carne picada|bife|almôndeg|almondeg|bolonhesa|borrego'),
    ('legum', r'lentilh|grão|grao|feijão|feijao|tofu|seitan|vegetarian|ervilhas|favas'),
]
EXCLUIR = r'bolo|tarte doce|mousse|gelado|pudim|compota|doce|bolach|biscoit|sumo|smoothie|batido|\bchá\b|licor|cocktail|' \
          r'\bpão\b|pao |broa|molho de|maionese|patê|pate|\bpuré\b|papa|bebé|bebe|cozer |saltear |^sopa|^creme de|caldo|' \
          r'frit|panad|crocante|petisco|entrada|snack|aperitivo|salgadinh|rissol|croquete|bola de|empad|natal|páscoa|menu'
CARBO = r'arroz|massa|esparguete|fusilli|penne|tagliatelle|fettuccine|linguine|cuscuz|batata|pão|quinoa|bulgur|grão|feijão|lentilh|gnocchi|noodles|orzo|polenta'

SEC_RULES = [
    (r'salm|pescad|bacalh|dourad|robal|atum|camar|amêij|ameij|peixe|lul|choc|polvo|sardinh|cavala|linguad|tamboril|marisc|mexilh', 'P'),
    (r'frango|peru|porco|lombo|lombinh|vaca|vitela|carne|chouri|bacon|fiambre|presunto|salsich|alheira|borrego|coelho|pato|entrecosto|costelet|bife|febra', 'T'),
    (r'\bovos?\b|leite\b(?! de coco)|natas|queijo|iogurte|manteiga|mascarpone|requeij|ricota|mozarela|parmes', 'D'),
    (r'congelad|descongelad', 'C'),
    (r'^(sal|pimenta|azeite|óleo|oleo|água|agua|louro|colorau|paprika|cominho|caril em pó|açúcar|acucar|vinagre|molho de soja|caldo|noz-moscada|orégãos|oregaos|tomilho|canela|mostarda|amido|fermento|piripíri|piri-piri|malagueta seca|ervas|alecrim seco|curcuma|gengibre em pó)', 'X'),
    (r'arroz|massa|esparguete|fusilli|penne|cuscuz|lentilh|grão|grao|feijão|feijao|lata|leite de coco|creme de coco|concentrado|bulgur|quinoa|broa|pão|vinho|ketchup|\bmel\b|azeiton|farinha|polpa|passata|frutos secos|amêndoa|noz|caju|pinhões', 'M'),
]

def secao(n):
    for rx, s in SEC_RULES:
        if re.search(rx, n, re.I):
            return s
    return 'L'

NUM = r'(\d+\s*½|\d+(?:[.,]\d+)?(?:\s*-\s*\d+(?:[.,]\d+)?)?|½|¼|¾)'
UNI = r'(kg|g|ml|l|dentes? de|dentes?|c\. chá de|c\. sopa de|colher(?:es)? de (?:chá|sopa)|pitadas? de|unid\.?|un\.?)?'

def num(v):
    v = v.replace(',', '.')
    v = re.sub(r'(\d+)\s*½', lambda m: str(int(m.group(1)) + 0.5), v).replace('½', '0.5').replace('¼', '0.25').replace('¾', '0.75')
    if '-' in v:
        v = v.split('-')[-1]  # num intervalo (ex.: 6 - 8) fica com o maior
    try:
        return float(v.strip())
    except ValueError:
        return 0.0

def ingrediente(linha):
    l = re.sub(r'^[\s•\-–*·]+', '', html.unescape(linha)).strip()
    l = re.sub(r'\s+', ' ', l)
    if not l:
        return None
    q, u, n = 0.0, 'qb', l
    m = re.match(r'^' + NUM + r'\s*' + UNI + r'\s+(.+)$', l, re.I)
    if m:
        q, uu, n = num(m.group(1)), (m.group(2) or '').lower(), m.group(3)
    else:
        m = re.match(r'^(.+?)\s+' + NUM + r'\s*' + UNI + r'$', l, re.I)
        if m:
            n, q, uu = m.group(1), num(m.group(2)), (m.group(3) or '').lower()
        else:
            uu = None
    if uu is not None:
        if uu == 'kg': u, q = 'g', q * 1000
        elif uu in ('g', 'ml'): u = 'g'
        elif uu == 'l': u, q = 'g', q * 1000
        elif uu.startswith('dente'): u = 'dente'
        elif uu == '' or uu.startswith('un'): u = 'un'
        else: u, q = 'qb', 0
    n = re.sub(r'\s*q\.?\s*b\.?.*$', '', n, flags=re.I)
    n = re.sub(r'^(de|do|da)\s+', '', n, flags=re.I).strip(' ,;')
    if not n or re.match(r'^(água|agua)\b', n, re.I):
        return None
    s = secao(n)
    if s == 'X':
        q, u = 0, 'qb'
    return [round(q, 1), u, n[:80], s]

# ─── ler uma página de receita ───
def buscar(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept-Language': 'pt-PT,pt;q=0.9'})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode('utf-8', 'replace')

def ler_jsonld(h):
    for bloco in re.findall(r'<script[^>]+application/ld\+json[^>]*>(.*?)</script>', h, re.S | re.I):
        try:
            d = json.loads(bloco.strip())
        except Exception:
            continue
        for x in (d if isinstance(d, list) else d.get('@graph', [d]) if isinstance(d, dict) else []):
            if isinstance(x, dict) and 'Recipe' in str(x.get('@type', '')):
                ing = x.get('recipeIngredient') or []
                y = x.get('recipeYield')
                y = y[0] if isinstance(y, list) and y else y
                return {'t': x.get('name'), 'ing': [str(i) for i in ing], 'doses': y, 'lang': x.get('inLanguage')}
    return None

def ler_html(h):
    """Plano B, se a página não tiver os dados estruturados."""
    t = re.search(r'<h1[^>]*>(.*?)</h1>', h, re.S)
    t = re.sub(r'<[^>]+>', '', t.group(1)).strip() if t else None
    ing = []
    for li in re.findall(r'<li[^>]*class="[^"]*ingredient[^"]*"[^>]*>(.*?)</li>', h, re.S | re.I):
        txt = re.sub(r'<[^>]+>', ' ', li)
        txt = re.sub(r'\s+', ' ', html.unescape(txt)).strip()
        if txt:
            ing.append(txt)
    y = re.search(r'(\d+)\s*(doses|porções|porcoes)', re.sub(r'<[^>]+>', ' ', h), re.I)
    return {'t': t, 'ing': ing, 'doses': y.group(0) if y else None, 'lang': None}

def ler_receita(rid):
    h = buscar(URL.format(rid))
    d = ler_jsonld(h) or ler_html(h)
    rel = list(dict.fromkeys(re.findall(r'/recipes/recipe/[A-Za-z-]+/(r\d{3,8})', h)))
    return d, rel

def doses(v):
    s = str(v or '')
    m = re.search(r'(\d+)\s*(doses|dose|porç|porc|pessoas|servings|serves)?', s, re.I)
    if not m:
        return 0
    return int(m.group(1)) if (m.group(2) or s.strip().isdigit()) else 0

def classificar(t, ing_txt):
    if re.search(EXCLUIR, re.sub(r'batata-doce|batatas-doces', '', t, flags=re.I), re.I):
        return None
    for cat, rx in CAT_RULES:
        if re.search(rx, t, re.I):
            return cat
    for cat, rx in CAT_RULES:                  # pelo ingrediente principal
        if re.search(rx, ing_txt, re.I):
            return cat
    return None

def main():
    hoje = dt.date.today()
    semana = f'{hoje.isocalendar()[0]}-S{hoje.isocalendar()[1]:02d}'
    dados = json.load(open(FICH, encoding='utf-8')) if os.path.exists(FICH) else {}
    dados.setdefault('receitas', []); dados.setdefault('vistos', []); dados.setdefault('fila', [])
    if dados.get('semana') == semana and not os.environ.get('FORCAR'):
        print('esta semana já foi feita'); return
    base = set(re.findall(r"id:'(r\d+)'", open(os.path.join(RAIZ, 'receitas.js'), encoding='utf-8').read()))
    conhecidas = base | {r['id'] for r in dados['receitas']}
    vistos = set(dados['vistos'])
    fila = [x for x in dados['fila'] if x not in vistos and x not in conhecidas]
    # sementes: as receitas que já existem (para descobrir as "relacionadas")
    sementes = [x for x in sorted(conhecidas) if ('s:' + x) not in vistos]
    random.shuffle(sementes)
    paginas, novas = 0, 0
    while paginas < MAX_PAGINAS and novas < NOVAS_POR_SEMANA and (fila or sementes):
        if len(fila) < 10 and sementes:
            sid = sementes.pop()
            vistos.add('s:' + sid)
            try:
                _, rel = ler_receita(sid); paginas += 1; time.sleep(3)
            except Exception as e:
                print('semente falhou', sid, e); continue
            fila += [r for r in rel if r not in vistos and r not in conhecidas and r not in fila]
            continue
        rid = fila.pop(0)
        vistos.add(rid)
        try:
            d, rel = ler_receita(rid); paginas += 1; time.sleep(3)
        except Exception as e:
            print('falhou', rid, e); continue
        fila += [r for r in rel if r not in vistos and r not in conhecidas and r not in fila][:15]
        if not d or not d.get('t') or len(d.get('ing') or []) < 3:
            print('não consegui ler', rid); continue
        t = re.sub(r'\s*-\s*TM\d+\s*$', '', html.unescape(str(d['t']))).strip()
        ing = [i for i in (ingrediente(x) for x in d['ing']) if i]
        ds = doses(d.get('doses'))
        cat = classificar(t, ' '.join(i[2] for i in ing))
        if not cat or ds < 2 or ds > 12 or len(ing) < 3:
            print('não serve', rid, t, ds); continue
        r = {'id': rid, 't': t, 'cat': cat, 'doses': ds, 'ing': ing, 'auto': True, 'adicionada': hoje.isoformat()}
        if not re.search(CARBO, ' '.join(i[2] for i in ing), re.I):
            r['acomp'] = [[250, 'g', 'arroz agulha', 'M']]
        dados['receitas'].append(r); conhecidas.add(rid); novas += 1
        print('NOVA', cat, t, f'({ds} doses, {len(ing)} ingredientes)')
    dados['fila'] = fila[:400]
    dados['vistos'] = sorted(vistos)[-5000:]
    dados['semana'] = semana
    dados['atualizado'] = hoje.isoformat()
    json.dump(dados, open(FICH, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f'{novas} receitas novas, {paginas} páginas lidas, {len(dados["receitas"])} no total')

if __name__ == '__main__':
    main()
