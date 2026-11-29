# -*- coding: utf-8 -*-
"""Genera las páginas de rankings de alimentos (alimentos-con-mas-proteinas.html, frutas-con-menos-calorias.html...)
y la página índice rankings.html, a partir de js/data.js.

Uso: py scripts/generar_rankings.py
Ejecútalo DESPUÉS de generar_alimentos.py: el marco de la página (cabecera, menú, pie y ventanas) se toma de
alimento-merluza.html para que los rankings lleven siempre el mismo menú que el resto del sitio.
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from generar_recetas import href_ficha, SITE_URL, ROOT, DATA_JS, LINEA_REVISION, es, esc, formatear_nombre, slug  # noqa: E402
from generar_sustitutos import parse_foods_full  # noqa: E402
import rankings_lib as RL  # noqa: E402
from nombres import N  # noqa: E402
from raciones import racion  # noqa: E402

NOMBRE_METRICA = {"proteinas": "proteína", "kcal": "calorías", "fibra": "fibra", "azucares": "azúcar", "grasas": "grasa", "carbs": "carbohidratos"}
NOTA_METRICA = {
    "proteinas": "La proteína por 100 g depende de si el alimento está seco, crudo o cocido: 100 g de legumbres secas aportan mucha más que 100 g de legumbres cocidas, porque estas llevan agua. Compara siempre con la ración que realmente comes.",
    "kcal": "Las calorías por 100 g bajan cuanta más agua lleva el alimento, por eso las verduras y frutas frescas encabezan estas listas. Lo que importa es la ración y cómo se cocina: freír o añadir aceite cambia mucho las cifras.",
    "fibra": "La fibra por 100 g es mayor en los alimentos secos (legumbres, semillas, frutos secos), pero también se toman en menos cantidad. Una ración de verdura o fruta aporta menos fibra por gramo y mucha más por plato.",
    "azucares": "Los azúcares de la fruta entera vienen con fibra y agua, y no se consideran igual que el azúcar añadido. Esta lista solo ordena por gramos de azúcar por 100 g.",
    "grasas": "Esta lista ordena por gramos de grasa total por 100 g. Para valorar la calidad también importan la grasa saturada y el tipo de carne o de corte, que puedes ver en cada ficha.",
}

# Texto propio de cada ranking: cómo leer la lista y qué hacer con ella (sin cifras inventadas: las cifras están en la tabla).
EDITORIAL = {
    "alimentos-con-mas-proteinas": "Arriba mandan los alimentos secos o muy concentrados, porque por 100 g casi no llevan agua. Para el día a día fíjate también en la columna por ración y en la nota: legumbres, pescado, huevos, lácteos sin azúcar y carnes magras cubren la proteína sin el exceso de sal o de grasa saturada de los embutidos y los quesos curados. Cuánta necesitas lo explicamos en la guía de proteínas.",
    "alimentos-con-menos-calorias": "Las primeras posiciones son casi siempre verduras y frutas con mucha agua: llenan el plato con muy pocas calorías y aportan fibra, vitaminas y minerales. No se trata de comer solo lo de arriba de la lista, sino de que estos alimentos ocupen buena parte del plato, junto con una fuente de proteína y otra de hidratos integrales.",
    "alimentos-ricos-en-fibra": "Las semillas, legumbres secas y cereales integrales en seco encabezan la lista por 100 g, pero se comen en cantidades distintas: por eso añadimos la fibra por ración. Combinar a diario fruta entera, verdura, legumbres y cereales integrales es la forma más sencilla de sumar fibra sin depender de un solo alimento.",
    "alimentos-vegetales-con-mas-proteinas": "La soja y sus derivados, las legumbres y algunos frutos secos y semillas son las fuentes vegetales con más proteína. Si comes poca o ninguna proteína animal, combinarlos a lo largo del día (legumbres con cereales, por ejemplo) ayuda a cubrir todos los aminoácidos esenciales.",
    "verduras-con-mas-proteinas": "Las verduras no son una fuente importante de proteína: incluso las primeras de la lista aportan pocos gramos por plato, y las que más llevan son en realidad legumbres verdes como las habas o los guisantes. Úsalas para la fibra, las vitaminas y los minerales, y suma la proteína con legumbres, huevos, pescado, lácteos o tofu.",
    "verduras-ricas-en-fibra": "Casi todas las verduras aportan fibra con muy pocas calorías, así que la diferencia entre la primera y la última de la lista importa menos que la cantidad total que comes. Un plato de verdura en la comida y otro en la cena, más alguna pieza de fruta, ya suman una parte importante de la fibra diaria.",
    "verduras-con-menos-calorias": "Las hojas verdes, el pepino o el calabacín tienen tan pocas calorías que el aceite o las salsas con que se aliñan suelen aportar más que la propia verdura. Si cuentas calorías, mide el aceite: una cucharada sopera de aceite de oliva son unas 90 kcal.",
    "frutas-ricas-en-fibra": "La fibra de la fruta está en la pulpa y, en muchas, en la piel: por eso la fruta entera es mejor que el zumo, que la pierde casi toda. Las frutas desecadas aparecen arriba por 100 g porque han perdido el agua, pero también concentran el azúcar.",
    "frutas-con-menos-calorias": "Las frutas con más agua, como la sandía, el melón o las fresas, son las que menos calorías aportan por 100 g. Ninguna fruta entera engorda por sí sola: lo recomendable es tomar varias piezas al día, mejor enteras que en zumo.",
    "frutas-con-menos-azucar": "El azúcar de la fruta entera viene acompañado de fibra, agua y otros nutrientes, y no se cuenta como azúcar libre o añadido. Esta lista sirve si quieres moderar los hidratos (por ejemplo, con diabetes, siempre con tu equipo sanitario), no para evitar la fruta.",
    "frutas-con-mas-proteinas": "La fruta aporta muy poca proteína: incluso las primeras de la lista se quedan lejos de las legumbres, los lácteos o el huevo. Esta lista es útil para comparar, pero la fruta se elige por su fibra, vitaminas y antioxidantes.",
    "carnes-con-mas-proteinas": "Muchas carnes rondan cifras parecidas de proteína; lo que más cambia entre ellas es la grasa, la sal y el procesado. Los embutidos pueden aparecer arriba por estar curados (sin agua), pero la carne procesada se asocia con más riesgo de cáncer colorrectal: mejor carnes frescas y magras, como el pollo, el pavo o el conejo.",
    "carnes-mas-magras": "Las carnes blancas sin piel y algunos cortes de cerdo y ternera son las más magras. La forma de cocinar cuenta: a la plancha, al horno o guisadas sin mucho aceite conservan su perfil ligero. Y los embutidos, aunque algunos sean magros, siguen siendo carne procesada.",
    "pescados-con-mas-proteinas": "Casi todos los pescados y mariscos aportan proteína de buena calidad en cantidades parecidas. Lo recomendable es alternar pescado blanco y azul a lo largo de la semana: el azul aporta además grasas omega-3.",
    "pescados-con-menos-calorias": "Los pescados blancos y los mariscos son los que menos calorías tienen, porque casi no llevan grasa. Los pescados azules tienen más calorías por su grasa, pero es grasa insaturada y con omega-3, así que también conviene incluirlos.",
    "frutos-secos-con-mas-proteinas": "Los frutos secos aportan proteína, pero sobre todo grasa insaturada, fibra y minerales, y mucha energía por gramo: un puñado (unos 30 g) es la ración habitual en los estudios que los asocian con mejor salud cardiovascular. Mejor naturales o tostados, sin sal ni azúcar.",
    "frutos-secos-con-menos-calorias": "Las castañas son la excepción: casi no tienen grasa y por eso tienen muchas menos calorías que el resto. Los demás frutos secos son muy energéticos, así que lo importante es la ración (un puñado) y que sean naturales, no fritos ni salados.",
    "legumbres-y-proteina-vegetal-con-mas-proteinas": "La soja texturizada y las legumbres en seco encabezan la lista porque se pesan sin agua: al cocinarlas, su proteína por 100 g baja porque absorben agua, aunque la del plato es la misma. Fíjate en la columna por ración para comparar lo que de verdad comes.",
    "legumbres-y-proteina-vegetal-ricas-en-fibra": "Las legumbres son una de las mejores fuentes de fibra de la dieta. Tomarlas varias veces por semana, en guiso, en ensalada o en crema, ayuda a llegar a la fibra recomendada y aporta además proteína vegetal.",
    "lacteos-con-mas-proteinas": "Los quesos curados encabezan la lista por 100 g, pero también llevan mucha sal y grasa saturada. Para sumar proteína a diario funcionan mejor el yogur natural o griego sin azúcar, el skyr, el queso fresco batido o el requesón, con menos sal y grasa.",
    "lacteos-con-menos-calorias": "Las leches desnatadas y los quesos frescos batidos son los lácteos con menos calorías. Elige versiones sin azúcar añadido: un yogur de sabores puede llevar varias cucharaditas de azúcar que no lleva el natural.",
    "cereales-con-mas-proteinas": "Los cereales en seco aparecen arriba porque se pesan sin agua. Al compararlos, recuerda que la versión integral suele aportar algo más de proteína y bastante más fibra que la refinada, con el mismo uso en la cocina.",
    "cereales-ricos-en-fibra": "Los integrales y los cereales en seco encabezan la lista por 100 g; una vez cocinados, la fibra por 100 g baja porque absorben agua, pero la del plato es la misma. Para sumar fibra, cambia el pan, la pasta y el arroz blancos por sus versiones integrales y prueba la avena, la cebada o el trigo sarraceno.",
}


def con_articulo(sujeto, n):
    """'las 40 verduras y hortalizas', 'los 50 alimentos'."""
    fem = sujeto.split()[0].endswith("as") or sujeto.split()[0] in ("carnes", "legumbres")
    return f'{"las" if fem else "los"} {n} {sujeto}', fem


def por_racion(f, clave):
    rc = racion(f)
    if not rc:
        return ""
    g, medida, unidad = rc
    v = f[clave] * g / 100
    return f'{fmt_valor(clave, v)} <small>({esc(medida)})</small>'


def cargar_marco():
    ruta = os.path.join(ROOT, "alimento-merluza.html")
    with open(ruta, encoding="utf-8") as f:
        html = f.read()
    return html[html.index('<div class="bg-decor"'): html.index("<main>") + len("<main>")], html[html.index("</main>"):]


def fmt_valor(clave, v):
    return f"{round(v):g}" if clave == "kcal" else es(round(v, 1))


def badge(rating):
    return f'<span class="badge badge-{rating}" title="Calificación {rating}" style="width:28px;height:28px;font-size:.85rem">{rating}</span>'


def cabecera(titulo, descripcion, url, jsonld):
    return f'''<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<script src="js/analytics.js" defer></script>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9500680534035396"
     crossorigin="anonymous"></script>
<title>{esc(titulo)}</title>
<meta name="description" content="{esc(descripcion)}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:title" content="{esc(titulo)}">
<meta property="og:description" content="{esc(descripcion)}">
<meta property="og:image" content="{SITE_URL}/img/banner-hsnutricion.jpg">
<meta property="og:url" content="{url}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="img/favicon.png">
<link rel="preload" href="fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/plus-jakarta-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/styles.css">
<script type="application/ld+json">
{json.dumps(jsonld, ensure_ascii=False, indent=2).replace("</", "<\\/")}
</script>
</head>
<body>

'''


def breadcrumb_ld(items):
    return {
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": i, "name": nombre, "item": url}
            for i, (nombre, url) in enumerate(items, 1)
        ],
    }


def render_ranking(r, lista, marco, todos_rankings):
    metrica = r["metrica"]
    sentido_desc = r["orden"] == "desc"
    nombre_m = NOMBRE_METRICA[metrica]
    unidad = RL.UNIDAD[metrica]
    primero, ultimo = lista[0], lista[-1]
    n = len(lista)
    url = f'{SITE_URL}/{r["slug"]}.html'
    nombres = [formatear_nombre(f["nombre"]) for f in lista]
    els = [N(f).el for f in lista]
    buenos = sum(1 for f in lista if f["rating"] in ("A", "B"))
    orden_txt = "de mayor a menor" if sentido_desc else "de menor a mayor"
    grupo_n, fem = con_articulo(r["sujeto"], n)
    ordenados = "ordenadas" if fem else "ordenados"

    # Los resultados que mejor funcionan en Google llevan el número delante ("Top 50 ..."), como una lista.
    titulo = f'Top {n} {r["h1"][0].lower() + r["h1"][1:]}: ranking por 100 g'
    if len(titulo) + len(" | HSNutrición") <= 70:
        titulo += " | HSNutrición"
    descripcion = (
        f'{r["h1"]}: {grupo_n} {r["grupo"]}, {ordenados} por {nombre_m} por 100 g y por ración. '
        f'En cabeza, {els[0]} ({fmt_valor(metrica, primero[metrica])} {unidad}).'
    )
    if len(descripcion) > 160:
        descripcion = f'{r["h1"]}: {grupo_n} {r["grupo"]}, {ordenados} por {nombre_m} por 100 g y por ración, con su nota nutricional.'

    cabeza = [f"{els[i]} ({fmt_valor(metrica, lista[i][metrica])} {unidad})" for i in range(min(3, n))]
    cabeza_txt = ", ".join(cabeza[:-1]) + " y " + cabeza[-1] if len(cabeza) > 1 else cabeza[0]
    intro = (
        f'{grupo_n[:1].upper() + grupo_n[1:]} {r["grupo"]}, {ordenados} {orden_txt} {nombre_m} por 100 g. '
        f'En cabeza están {cabeza_txt}. '
        f'{buenos} de {n} tienen nota A o B en HSNutrición, y la columna «por ración» te dice cuánto aporta lo que de verdad se come.'
    )

    extras = [k for k in ("kcal", "proteinas", "fibra", "carbs") if k != metrica][:2]
    cols = [metrica] + extras
    cabeceras = f'<th scope="col">{RL.ETIQUETA[metrica]}</th>'
    cabeceras += f'<th scope="col">{RL.ETIQUETA[metrica].split(" (")[0]} por ración</th>'
    cabeceras += "".join(f'<th scope="col">{RL.ETIQUETA[k]}</th>' for k in cols[1:])
    filas = []
    for i, f in enumerate(lista, 1):
        celdas = f'<td class="ranking-principal">{fmt_valor(metrica, f[metrica])}</td><td>{por_racion(f, metrica) or "—"}</td>'
        celdas += "".join(f'<td>{fmt_valor(k, f[k])}</td>' for k in cols[1:])
        filas.append(
            f'<tr><th scope="row">{i}</th>'
            f'<td class="ranking-nombre"><a href="{href_ficha(f["id"])}"><span aria-hidden="true">{f.get("emoji", "")}</span> {esc(nombres[i - 1])}</a></td>'
            f'{celdas}<td>{badge(f["rating"])}</td></tr>'
        )

    otros = [x for x in RL.RANKINGS if x["slug"] != r["slug"]]
    chips = "\n".join(f'        <a class="filtro-chip" href="{x["slug"]}.html">{esc(x["h1"])}</a>' for x in otros)

    jsonld = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "ItemList",
                "name": r["h1"],
                "description": descripcion,
                "numberOfItems": n,
                "itemListElement": [
                    {"@type": "ListItem", "position": i, "name": nombres[i - 1], "url": f'{SITE_URL}/{href_ficha(f["id"])}'}
                    for i, f in enumerate(lista[:10], 1)
                ],
            },
            breadcrumb_ld([("Inicio", SITE_URL + "/"), ("Rankings", SITE_URL + "/rankings.html"), (r["h1"], url)]),
        ],
    }

    cuerpo = f'''
  <section class="section">
    <div class="container">
      <nav class="receta-breadcrumb" aria-label="Migas de pan"><a href="index.html">Inicio</a> › <a href="rankings.html">Rankings de alimentos</a> › {esc(r["h1"])}</nav>
      <h1 class="ficha-titulo">{esc(r["h1"])}</h1>
      <p class="section-sub" style="text-align:left;margin:0 0 20px">{esc(intro)}</p>

      <div class="ranking-tabla-wrap">
        <table class="ranking-tabla">
          <caption class="sr-only">{esc(r["h1"])}: valores por 100 g</caption>
          <thead><tr><th scope="col">#</th><th scope="col">Alimento</th>{cabeceras}<th scope="col">Nota</th></tr></thead>
          <tbody>
{chr(10).join(filas)}
          </tbody>
        </table>
      </div>

      <h2 class="ficha-sub">Cómo usar esta lista</h2>
      <p class="food-motivo">{esc(EDITORIAL.get(r["slug"], ""))}</p>
      <p class="food-motivo">{esc(NOTA_METRICA[metrica])} Todos los valores son por 100 g del alimento tal como aparece en su ficha (crudo, cocido o seco según el caso). La nota A-E de HSNutrición resume la calidad nutricional global, no solo este nutriente (<a href="metodologia.html">ver metodología</a>).</p>

      {LINEA_REVISION}

      <h2 class="ficha-sub">Otros rankings de alimentos</h2>
      <div class="filtro-chips">
{chips}
      </div>
    </div>
  </section>
'''
    prefijo, sufijo = marco
    return cabecera(titulo, descripcion, url, jsonld) + prefijo + cuerpo + sufijo


GRUPOS_HUB = [
    ("Todos los alimentos", lambda r: r["destacado"] if "destacado" in r else False),
    ("Verduras y hortalizas", lambda r: r["slug"].startswith("verduras")),
    ("Frutas", lambda r: r["slug"].startswith("frutas")),
    ("Carnes", lambda r: r["slug"].startswith("carnes")),
    ("Pescados y mariscos", lambda r: r["slug"].startswith("pescados")),
    ("Frutos secos", lambda r: r["slug"].startswith("frutos-secos")),
    ("Legumbres y proteína vegetal", lambda r: r["slug"].startswith("legumbres")),
    ("Lácteos", lambda r: r["slug"].startswith("lacteos")),
    ("Cereales", lambda r: r["slug"].startswith("cereales")),
]


def render_hub(rankings, marco):
    url = f"{SITE_URL}/rankings.html"
    titulo = "Rankings de alimentos: más proteínas, menos calorías y más fibra | HSNutrición"
    if len(titulo) > 70:
        titulo = "Rankings de alimentos por proteínas, calorías y fibra | HSNutrición"
    descripcion = f"{len(RL.RANKINGS)} rankings de alimentos por 100 g: los que tienen más proteínas, menos calorías o más fibra, por categoría y con calificación nutricional."
    secciones = []
    for nombre, pertenece in GRUPOS_HUB:
        items = [r for r in RL.RANKINGS if pertenece(r)]
        if not items:
            continue
        lis = "\n".join(
            f'          <li><a href="{r["slug"]}.html"><b>{esc(r["h1"])}</b></a>'
            f'<span> — {len(rankings[r["slug"]])} alimentos, de {esc(formatear_nombre(rankings[r["slug"]][0]["nombre"]))} '
            f'({fmt_valor(r["metrica"], rankings[r["slug"]][0][r["metrica"]])} {RL.UNIDAD[r["metrica"]]}) a '
            f'{esc(formatear_nombre(rankings[r["slug"]][-1]["nombre"]))} ({fmt_valor(r["metrica"], rankings[r["slug"]][-1][r["metrica"]])} {RL.UNIDAD[r["metrica"]]})</span></li>'
            for r in items
        )
        secciones.append(f'''
      <h2 class="ficha-sub">{esc(nombre)}</h2>
      <ul class="ranking-indice">
{lis}
      </ul>''')
    jsonld = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CollectionPage",
                "name": "Rankings de alimentos",
                "description": descripcion,
                "url": url,
                "hasPart": [{"@type": "ItemList", "name": r["h1"], "url": f'{SITE_URL}/{r["slug"]}.html'} for r in RL.RANKINGS],
            },
            breadcrumb_ld([("Inicio", SITE_URL + "/"), ("Rankings de alimentos", url)]),
        ],
    }
    cuerpo = f'''
  <section class="section">
    <div class="container">
      <p class="reveal receta-breadcrumb"><a href="index.html">Inicio</a> › Rankings de alimentos</p>
      <h1 class="ficha-titulo reveal">Rankings de alimentos</h1>
      <p class="section-sub reveal" style="text-align:left;margin:0 0 20px">¿Qué alimentos tienen más proteínas? ¿Cuáles tienen menos calorías o más fibra? Estas listas ordenan los alimentos de la guía de HSNutrición por 100 g, con la calificación nutricional de cada uno y un enlace a su ficha completa con estudios científicos.</p>
{"".join(secciones)}
    </div>
  </section>
'''
    prefijo, sufijo = marco
    return cabecera(titulo, descripcion, url, jsonld) + prefijo + cuerpo + sufijo


def actualizar_indice_portada(foods):
    """Enlaces rastreables desde la portada a los rankings y a todas las fichas (la guía de la portada se pinta con JS)."""
    ruta = os.path.join(ROOT, "index.html")
    with open(ruta, encoding="utf-8", newline="") as f:
        html = f.read()
    nl = "\r\n" if "\r\n" in html else "\n"
    ini, fin = "<!-- INDICE-ALIMENTOS:INICIO", "<!-- INDICE-ALIMENTOS:FIN -->"
    chips = "\n".join(
        f'        <a class="filtro-chip" href="{r["slug"]}.html">{esc(r["h1"])}</a>' for r in RL.RANKINGS if r.get("destacado")
    )
    orden = sorted(foods.values(), key=lambda f: formatear_nombre(f["nombre"]).lower())
    lis = "\n".join(
        f'          <li><a href="{href_ficha(f["id"])}">{esc(formatear_nombre(f["nombre"]))}</a></li>' for f in orden
    )
    bloque = f'''{ini} (generado por scripts/generar_rankings.py) -->
      <div class="indice-alimentos">
        <h3 class="ficha-sub">Rankings de alimentos</h3>
        <div class="filtro-chips">
{chips}
        <a class="filtro-chip" href="rankings.html">Todos los rankings →</a>
        </div>
        <details class="indice-alimentos-det">
          <summary>Índice de todos los alimentos (A-Z)</summary>
          <ul class="indice-alimentos-lista">
{lis}
          </ul>
        </details>
      </div>
      {fin}'''.replace("\n", nl)
    if ini in html:
        i = html.index(ini)
        j = html.index(fin) + len(fin)
        html = html[:i] + bloque + html[j:]
    else:
        ancla = '<div class="guia-grid" id="guiaGrid"></div>'
        assert html.count(ancla) == 1
        html = html.replace(ancla, ancla + nl + nl + "      " + bloque)
    with open(ruta, "w", encoding="utf-8", newline="") as f:
        f.write(html)


def main():
    foods = parse_foods_full(DATA_JS)
    rankings = RL.calcular(foods)
    marco = cargar_marco()
    for r in RL.RANKINGS:
        lista = rankings[r["slug"]]
        if len(lista) < 8:
            print(f"  AVISO: {r['slug']} tiene solo {len(lista)} alimentos")
            continue
        with open(os.path.join(ROOT, f'{r["slug"]}.html'), "w", encoding="utf-8") as f:
            f.write(render_ranking(r, lista, marco, rankings))
        print(f'  {r["slug"]}.html — {len(lista)} alimentos')
    with open(os.path.join(ROOT, "rankings.html"), "w", encoding="utf-8") as f:
        f.write(render_hub(rankings, marco))
    actualizar_indice_portada(foods)
    print(f"Total: {len(RL.RANKINGS)} rankings + índice")


if __name__ == "__main__":
    main()
