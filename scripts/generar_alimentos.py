# -*- coding: utf-8 -*-
"""Genera una página HTML estática por alimento de la guía curada
(alimento-<id-con-guiones>.html), a partir de js/data.js, para que cada
alimento tenga su propia URL indexable por buscadores.

Uso: py scripts/generar_alimentos.py            (genera todas)
     py scripts/generar_alimentos.py cafe        (genera solo esa, para probar)

Solo genera página para los alimentos que ya viven en js/data.js (la guía
curada) — los que la IA resuelve en vivo para una búsqueda puntual no tienen
página propia hasta que se "promueven" (se copian a mano) a data.js.

Cada ficha responde arriba, en una frase, a lo que se busca (calorías y proteínas por 100 g y por ración),
con el nombre en español natural ("la kombucha", "los arándanos": ver nombres.py). Las preguntas frecuentes
solo incluyen lo que no está ya en la tabla. Los alimentos en seco y cocinados de FICHAS_FUSIONADAS
comparten una sola ficha con una sección para cada estado (la URL del secundario redirige: vercel.json).
"""
import json
import os
import re
import sys

from generar_recetas import (
    SITE_URL, ROOT, DATA_JS, RECETAS_JS, FICHAS_FUSIONADAS, FICHA_SECUNDARIA,
    es, LINEA_REVISION, esc, href_ficha, render_macro_row, parse_recetas, render_sitemap, slug, render_recetas_paginadas,
)
import rankings_lib as RL
from raciones import ALCOHOL, racion
from generar_sustitutos import (
    parse_foods_full, fecha_publicacion_git as _fecha_publicacion_generica,
)
from nombres import N
from contenido_fichas import EXTRA

# Fecha de esta versión de las fichas (dateModified del JSON-LD).
FECHA_MODIFICACION = "2026-11-29"


def fecha_publicacion_git(food_id):
    try:
        return _fecha_publicacion_generica(food_id)
    except Exception:
        return None


def render_citas(estudios):
    if not estudios:
        return ""
    items = "\n".join(
        f'<a class="cita-item" id="cita-{i+1}" href="{esc(e["url"])}" target="_blank" rel="noopener noreferrer">'
        f'[{i+1}] {esc(e["titulo"])}{" — " + esc(e["revista"]) if e.get("revista") else ""}'
        f'{" (" + esc(str(e["anio"])) + ")" if e.get("anio") else ""}</a>'
        for i, e in enumerate(estudios)
    )
    return f'''
      <h2 class="ficha-sub">Estudios científicos consultados</h2>
      <div class="citas open">{items}</div>'''


def texto_con_citas(texto):
    """Escapa el texto y convierte las llamadas [1], [2, 3] o [1][2] en enlaces a la lista de estudios."""
    t = esc(texto)
    return re.sub(r"\[(\d+(?:\s*,\s*\d+)*)\]",
                  lambda m: "[" + ", ".join(f'<a href="#cita-{n.strip()}">{n.strip()}</a>' for n in m.group(1).split(",")) + "]", t)


GUIA_ULTRAPROCESADOS = ("guia-ultraprocesados", "Guía: ultraprocesados, qué riesgos tienen y cómo reducirlos")
GUIA_PROTEINAS = ("guia-proteinas", "Guía: cuánta proteína necesitas y cuándo tener cuidado")
GUIA_ALCOHOL = ("guia-alcohol", "Guía: qué dice la evidencia sobre el alcohol")
# Fichas que enlazan a una guía (id del alimento -> guía).
GUIAS_FICHA = {
    **{i: GUIA_ALCOHOL for i in ("cerveza", "vino_tinto", "vino_blanco", "cava", "destilados", "sidra", "vermut")},
    **{i: GUIA_ULTRAPROCESADOS for i in (
        "refresco", "refresco_zero", "bolleria_industrial", "croissant", "galletas", "patatas_fritas",
        "cereales_azucarados", "nuggets_pollo", "salchichas", "yogur_azucarado", "pizza_congelada",
        "pan_de_molde", "copos_maiz", "fideos_instantaneos", "fiambre_pavo", "lomo_embuchado")},
    **{i: GUIA_PROTEINAS for i in (
        "proteina_whey", "soja_texturizada", "seitan", "ia_pechuga_de_pollo", "ia_atun", "huevo",
        "clara_huevo", "yogur_griego", "ia_tempeh", "ia_tofu", "ia_lentejas", "ia_garbanzos", "lentejas_cocidas")},
}

# Categoría principal -> cómo se nombra en una frase ("la media de las bebidas de la guía")
CAT_TXT = {
    "Grasas": "las grasas y aceites", "Cereales": "los cereales", "Dulces": "los dulces", "Lácteos": "los lácteos",
    "Salsas": "las salsas", "Bebidas": "las bebidas", "Snacks": "los snacks", "Cárnicos": "las carnes y embutidos",
    "Proteínas": "los pescados, mariscos y huevos", "Frutos Secos": "los frutos secos",
    "Verduras y Hortalizas": "las verduras y hortalizas", "Frutas": "las frutas",
    "Proteína vegetal": "las legumbres y proteínas vegetales", "Condimentos y Aditivos": "los condimentos",
    "Untables": "las cremas para untar", "Bebidas vegetales": "las bebidas vegetales",
    "Suplemento Alimenticio": "los suplementos", "Insectos Comestibles": "los insectos comestibles",
    "Platos Preparados": "los platos preparados",
}
BEBIBLES = {"Bebidas", "Bebidas vegetales"}


def linea_guia(food_id):
    if food_id not in GUIAS_FICHA:
        return ""
    ruta, texto = GUIAS_FICHA[food_id]
    return f'<p class="ficha-guia"><a href="{ruta}.html">{texto} →</a></p>'


def _base_id(food_id):
    return food_id[3:] if food_id.startswith("ia_") else food_id


def tarjeta_imagen(food_id):
    """Ruta relativa de la tarjeta de la ficha (scripts/generar_tarjetas.py) o None si aún no existe."""
    ruta = f"img/alimentos/{slug(food_id)}.jpg"
    return ruta if os.path.exists(os.path.join(ROOT, ruta)) else None


RATING_TXT = {"A": "excelente", "B": "buena", "C": "moderada", "D": "mejorable", "E": "poco recomendable"}


def estadisticas_categorias(foods):
    """Media de cada nutriente por categoría principal, para comparar cada alimento con los de su categoría."""
    por_cat = {}
    for f in foods.values():
        if f["id"] in FICHA_SECUNDARIA:
            continue
        por_cat.setdefault(f["categorias"][0] if f["categorias"] else "", []).append(f)
    return {
        cat: {"n": len(lst), **{k: sum(x[k] for x in lst) / len(lst) for k in ("kcal", "proteinas", "fibra")}}
        for cat, lst in por_cat.items() if cat
    }


def comparar(valor, media):
    if media <= 0:
        return None
    if valor > media * 1.15:
        return "por encima de"
    if valor < media * 0.85:
        return "por debajo de"
    return "cerca de"


def primera_frase(texto, maximo=260):
    """Primeras frases del motivo, sin las citas [n], para responder '¿es saludable?'."""
    limpio = re.sub(r"\s*(\[\d+(?:\s*,\s*\d+)*\])+", "", texto).strip()
    corte = ""
    for frase in re.split(r"(?<=[.!?])\s+", limpio):
        if corte and len(corte) + len(frase) > maximo:
            break
        corte = f"{corte} {frase}".strip()
    return corte


def datos_racion(food):
    """Valores nutricionales de la ración orientativa (None si el alimento no lleva ración)."""
    r = racion(food)
    if not r:
        return None
    cantidad, medida, unidad = r
    f = cantidad / 100
    return {
        "cantidad": cantidad, "medida": medida, "unidad": unidad,
        "kcal": round(food["kcal"] * f), "proteinas": round(food["proteinas"] * f, 1), "carbs": round(food["carbs"] * f, 1),
        "grasas": round(food["grasas"] * f, 1), "fibra": round(food["fibra"] * f, 1),
    }


def en_racion(rc):
    """'en 1 vaso (250 ml)'"""
    return f'en {rc["medida"]} ({es(rc["cantidad"])} {rc["unidad"]})'


def de_el(n):
    """'del arroz blanco' / 'de la kombucha' / 'de los arándanos'."""
    return "del " + n.el[3:] if n.el.startswith("el ") else "de " + n.el


def por_100(food):
    return "por 100 ml" if set(food["categorias"]) & BEBIBLES else "por 100 g"


def comparacion(food, clave, unidad, contexto):
    cat = (food["categorias"] or [""])[0]
    stats = contexto["stats"].get(cat)
    if not stats or stats["n"] < 5 or cat not in CAT_TXT:
        return ""
    rel = comparar(food[clave], stats[clave])
    if not rel:
        return ""
    media = es(round(stats[clave])) if clave == "kcal" else es(round(stats[clave], 1))
    return f' Queda {rel} la media de {CAT_TXT[cat]} de la guía ({media} {unidad} por 100 g).'


def construir_faq(food, n, contexto, recetas_relacionadas, fusion=None):
    """Preguntas frecuentes con respuestas calculadas solo con los datos de la ficha (nada inventado).
    No repiten la tabla: calorías y proteínas por ración, nota, sustitutos, alcohol y recetas."""
    faq = []
    rc = datos_racion(food)
    k, p = food["kcal"], food["proteinas"]

    pre = f'{fusion[3][:1].upper() + fusion[3][1:]}, ' if fusion else ""
    u = "por 100 g" if fusion else por_100(food)
    r = pre + f'{es(k)} kcal {u}, alrededor del {es(round(k / 20, 1))} % de una dieta de 2.000 kcal'
    r += f'; {en_racion(rc)} hay unas {es(rc["kcal"])} kcal.' if rc else "."
    faq.append((f"¿Cuántas calorías {n.tiene} {n.el}?", r + comparacion(food, "kcal", "kcal", contexto)))

    r = pre + f'{es(p)} g de proteína {u}'
    r += f'; {en_racion(rc)}, {es(rc["proteinas"])} g.' if rc else "."
    faq.append((f"¿Cuántas proteínas {n.tiene} {n.el}?", r + comparacion(food, "proteinas", "g", contexto)))

    if fusion:
        sec, ns, estado_sec, estado_main = fusion
        rs = datos_racion(sec)
        r = f'{es(sec["kcal"])} kcal y {es(sec["proteinas"])} g de proteína por 100 g'
        r += f'; {en_racion(rs)} hay unas {es(rs["kcal"])} kcal.' if rs else "."
        faq.append((f"¿Cuántas calorías {ns.tiene} {ns.el}?", r))

    faq.append((
        f"¿{n.es[:1].upper() + n.es[1:]} {n.saludable} {n.el}?",
        f'{n.tiene[:1].upper() + n.tiene[1:]} nota {food["rating"]} ({RATING_TXT[food["rating"]]}) en HSNutrición. {primera_frase(food["motivo"], 320)}',
    ))

    if food.get("sustitutos"):
        nombres = ", ".join(s["nombre"] for s in food["sustitutos"])
        verbo = "tomar" if set(food["categorias"]) & BEBIBLES else "comer"
        faq.append((
            f"¿Qué puedo {verbo} en lugar {de_el(n)}?",
            f'Las alternativas que proponemos son: {nombres}. {food["sustitutos"][0]["porque"]}',
        ))

    base = _base_id(food["id"])
    if rc and base in ALCOHOL:
        alcohol_g = round(rc["cantidad"] * ALCOHOL[base] / 100 * 0.8)
        faq.append((
            f"¿Cuánto se puede beber de {n.corto}?",
            f'Lo recomendable es 0 g de alcohol al día: ninguna cantidad está libre de riesgo para la salud y cualquier otra cifra es peligrosa. '
            f'Una ración de {n.corto} ({es(rc["cantidad"])} {rc["unidad"]}, {es(ALCOHOL[base])} % vol.) contiene unos {es(alcohol_g)} g de alcohol; '
            f'se indica solo para que sepas qué estás tomando, no como cantidad aconsejada. Tienes los detalles en nuestra guía del alcohol.',
        ))

    if recetas_relacionadas:
        ejemplos = ", ".join(r["nombre"] for r in recetas_relacionadas[:3])
        nr = len(recetas_relacionadas)
        faq.append((
            f"¿Qué recetas llevan {n.corto}?",
            f'En HSNutrición hay {nr} {"receta" if nr == 1 else "recetas"} con {n.corto}, por ejemplo: {ejemplos}.',
        ))
    return faq


def render_faq(faq):
    return "\n".join(
        f'        <details{" open" if i == 0 else ""}><summary>{esc(q)}</summary><p>{esc(a)}</p></details>'
        for i, (q, a) in enumerate(faq)
    )


def render_relacionados(food, nombre_fmt, contexto):
    """Enlaces internos: alimentos parecidos de la misma categoría y rankings en los que aparece."""
    cat = (food["categorias"] or [""])[0]
    bloques = []
    excluir = {food["id"]} | ({FICHAS_FUSIONADAS[food["id"]][0]} if food["id"] in FICHAS_FUSIONADAS else set())
    parecidos = sorted(
        (f for f in contexto["foods"].values()
         if f["id"] not in excluir and f["id"] not in FICHA_SECUNDARIA and f["categorias"] and f["categorias"][0] == cat),
        key=lambda f: abs(f["kcal"] - food["kcal"]),
    )[:8]
    if parecidos:
        chips = "\n".join(
            f'        <a class="filtro-chip" href="{href_ficha(f["id"])}">{esc(N(f).nom)}</a>' for f in parecidos
        )
        titulo = f'Más {CAT_TXT[cat].split(" ", 1)[1]} de la guía' if cat in CAT_TXT else f"Más alimentos de {cat}"
        bloques.append(f"""
      <h2 class="ficha-sub">{esc(titulo)}</h2>
      <div class="ficha-relacionados">
{chips}
      </div>""")
    pos = contexto["posiciones"].get(food["id"], [])[:4]
    if pos:
        chips = "\n".join(
            f'        <a class="filtro-chip" href="{r["slug"]}.html">{esc(r["h1"])} · puesto {i} de {n}</a>' for r, i, n in pos
        )
        bloques.append(f"""
      <h2 class="ficha-sub">{esc(nombre_fmt)} en los rankings de alimentos</h2>
      <div class="ficha-relacionados">
{chips}
        <a class="filtro-chip" href="rankings.html">Ver todos los rankings →</a>
      </div>""")
    return "".join(bloques)


def render_extra(food_id):
    secciones = EXTRA.get(food_id) or []
    out = []
    for titulo, parrafos in secciones:
        cuerpo = "\n".join(f'      <p class="food-motivo">{texto_con_citas(p)}</p>' for p in parrafos)
        out.append(f'\n      <h2 class="ficha-sub">{esc(titulo)}</h2>\n{cuerpo}')
    return "".join(out)


def fusionar_estudios(principal, secundario):
    """Lista de estudios de la ficha fusionada y el motivo del secundario con sus [n] renumerados."""
    lista = list(principal.get("estudios") or [])
    pmids = [e.get("pmid") for e in lista]
    mapa = {}
    for i, e in enumerate(secundario.get("estudios") or [], start=1):
        if e.get("pmid") in pmids:
            mapa[i] = pmids.index(e.get("pmid")) + 1
        else:
            lista.append(e)
            pmids.append(e.get("pmid"))
            mapa[i] = len(lista)
    motivo = re.sub(r"\[(\d+(?:\s*,\s*\d+)*)\]",
                    lambda m: "[" + ", ".join(str(mapa.get(int(x), x)) for x in m.group(1).split(",")) + "]",
                    secundario["motivo"])
    return lista, motivo


def macros_html(food):
    filas = "\n".join(render_macro_row(k, food[k]) for k in ["kcal", "carbs", "proteinas", "grasas", "fibra"])
    return f'''      <div class="macro-table">
{filas}
        <p class="food-motivo" style="margin-top:0">De las grasas, <b>{es(food["grasasSat"])} g</b> son saturadas · de los carbohidratos, <b>{es(food["azucares"])} g</b> son azúcares · sodio: <b>{es(food["sodio"])} mg</b></p>
      </div>'''


def titulo_y_descripcion(food, n, rc, fusion_info=None):
    if fusion_info:
        base, nb, estado_main, estado_sec, sec, rs = fusion_info
        sufijo = ("as" if nb.plural else "a") if nb.fem else ("os" if nb.plural else "o")
        titulo_og = f"{base}: calorías y proteínas, en crudo y cocid{sufijo}"
        desc = (f'{base}: {es(food["kcal"])} kcal por 100 g {estado_main} y {es(sec["kcal"])} kcal {estado_sec}, '
                f'con {es(food["proteinas"])} y {es(sec["proteinas"])} g de proteína. Nota {food["rating"]}: te explicamos por qué.')
        if len(desc) > 160:
            desc = f'{base}: {es(food["kcal"])} kcal por 100 g {estado_main} y {es(sec["kcal"])} kcal {estado_sec}. Nota {food["rating"]} y el porqué.'
    else:
        titulo_og = f'{n.nom}: calorías, proteínas e información nutricional'
        if len(titulo_og) > 70:
            titulo_og = f'{n.nom}: calorías y proteínas'
        u = por_100(food)
        racion_txt = f' y unas {es(rc["kcal"])} kcal {en_racion(rc)}' if rc else ""
        opciones = [
            f'¿Cuántas calorías {n.tiene} {n.el}? {es(food["kcal"])} kcal {u}{racion_txt}, con {es(food["proteinas"])} g de proteína. Nota {food["rating"]}: te explicamos por qué.',
            f'¿Cuántas calorías {n.tiene} {n.el}? {es(food["kcal"])} kcal {u}{racion_txt}, con {es(food["proteinas"])} g de proteína y nota {food["rating"]}.',
            f'{n.nom}: {es(food["kcal"])} kcal {u}{racion_txt} y {es(food["proteinas"])} g de proteína. Nota {food["rating"]} en HSNutrición.',
            f'{n.nom}: {es(food["kcal"])} kcal y {es(food["proteinas"])} g de proteína {u}. Nota {food["rating"]} en HSNutrición.',
        ]
        desc = next((o for o in opciones if len(o) <= 160), opciones[-1])
    titulo = titulo_og + " | HSNutrición" if len(titulo_og) + len(" | HSNutrición") <= 70 else titulo_og
    return titulo, titulo_og, desc


def respuesta_inicial(food, n, rc, fusion_info=None):
    if fusion_info:
        base, nb, estado_main, estado_sec, sec, rs = fusion_info
        t = (f'<b>¿Cuántas calorías {nb.tiene} {esc(nb.el)}?</b> {esc(estado_main[:1].upper() + estado_main[1:])}, {es(food["kcal"])} kcal y '
             f'{es(food["proteinas"])} g de proteína por 100 g; {esc(estado_sec)}, {es(sec["kcal"])} kcal y {es(sec["proteinas"])} g. ')
        seco, cocido = (sec, food) if estado_main.startswith("cocid") else (food, sec)
        if cocido["kcal"] > 0:
            rendimiento = round(seco["kcal"] / cocido["kcal"] * 100 / 10) * 10
            t += (f'La diferencia es el agua que absorbe al cocinarse: 100 g en seco dan, aproximadamente, unos {es(rendimiento)} g cocinados. ')
        if rc:
            t += f'{en_racion(rc)[:1].upper() + en_racion(rc)[1:]} hay unas {es(rc["kcal"])} kcal. '
        t += f'Nota {food["rating"]} ({RATING_TXT[food["rating"]]}) en HSNutrición: abajo te explicamos por qué.'
        return t
    u = por_100(food)
    t = (f'<b>¿Cuántas calorías {n.tiene} {esc(n.el)}?</b> {u[:1].upper() + u[1:]}, {es(food["kcal"])} kcal y '
         f'{es(food["proteinas"])} g de proteína')
    t += f'; {esc(en_racion(rc))} hay unas {es(rc["kcal"])} kcal y {es(rc["proteinas"])} g de proteína. ' if rc else ". "
    t += (f'También {n.aporta} {es(food["carbs"])} g de carbohidratos (de ellos, {es(food["azucares"])} g de azúcares), '
          f'{es(food["grasas"])} g de grasa y {es(food["fibra"])} g de fibra {u}. '
          f'Nota {food["rating"]} ({RATING_TXT[food["rating"]]}) en HSNutrición: abajo te explicamos por qué.')
    return t


CABECERA = '''<header class="site-header" id="top">
  <div class="container header-inner">
    <a href="index.html" class="brand">
      <img class="brand-mark" src="img/logo-header.png" alt="" width="33" height="40">
      <span class="brand-name">HS<span>Nutrición</span></span>
    </a>
    <nav class="main-nav" id="mainNav">
      <a href="index.html#recetas">Recetas</a>
      <a href="index.html#como-funciona">Cómo funciona</a>
      <a href="index.html#alimentos">Alimentos</a>
      <a href="menu.html">Menú diario</a>
      <a href="guias.html">Guías</a>
      <a href="comunidad.html">Comunidad</a>
      <a href="sobre.html">Sobre</a>
      <a href="index.html#contacto">Contacto</a>
    </nav>
    <div class="header-actions">
      <button class="btn-icon" id="btnSettings" title="Cómo funciona la IA" aria-label="Cómo funciona la IA">
        <svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M19.14 12.94a7.14 7.14 0 0 0 .06-.94 7.14 7.14 0 0 0-.06-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7.3 7.3 0 0 0-1.63-.94l-.36-2.54a.5.5 0 0 0-.5-.42h-3.84a.5.5 0 0 0-.5.42l-.36 2.54c-.59.24-1.13.56-1.63.94l-2.39-.96a.5.5 0 0 0-.6.22L2.65 8.84a.5.5 0 0 0 .12.64l2.03 1.58c-.04.31-.06.62-.06.94s.02.63.06.94l-2.03 1.58a.5.5 0 0 0-.12.64l1.92 3.32c.14.24.42.32.6.22l2.39-.96c.5.38 1.04.7 1.63.94l.36 2.54c.05.24.26.42.5.42h3.84c.24 0 .45-.18.5-.42l.36-2.54c.59-.24 1.13-.56 1.63-.94l2.39.96c.24.1.46 0 .6-.22l1.92-3.32a.5.5 0 0 0-.12-.64l-2.03-1.58ZM12 15.5A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7Z"/></svg>
      </button>
      <button class="btn-icon" id="btnAuth" title="Iniciar sesión" aria-label="Iniciar sesión">
        <svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-4.42 0-9 2.24-9 5v2a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-2c0-2.76-4.58-5-9-5Z"/></svg>
      </button>
      <a href="index.html#analizar" class="btn btn-primary btn-sm">Analizar ahora</a>
    </div>
    <button class="nav-toggle" id="navToggle" aria-label="Abrir menú">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>'''

PIE = '''<footer class="site-footer">
  <div class="container footer-inner">
    <div class="brand">
      <img class="brand-mark" src="img/logo-header.png" alt="" width="33" height="40">
      <span class="brand-name">HS<span>Nutrición</span></span>
    </div>
    <div class="footer-meta">
      <p>Hecho con criterio nutricional y mucho verde 🌿 — Información educativa, no un consejo médico. Las fotos de las recetas son ilustrativas y están generadas con IA.</p>
      <a href="rankings.html" class="footer-link">Rankings de alimentos</a>
      <a href="guias.html" class="footer-link">Guías</a>
      <a href="metodologia.html" class="footer-link">Metodología</a>
      <a href="autor.html" class="footer-link">Autor</a>
      <a href="contacto.html" class="footer-link">Contacto</a>
      <a href="privacidad.html" class="footer-link">Privacidad</a>
    </div>
  </div>
</footer>

<!-- MODAL INFO IA -->
<div class="modal-overlay" id="modalOverlay" hidden>
  <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <button class="modal-close" id="modalClose" aria-label="Cerrar">✕</button>
    <h3 id="modalTitle">🔬 Cómo funciona la IA de HSNutrición</h3>
    <p><strong>Análisis de imagen:</strong> tu foto se envía a una función segura de nuestro servidor, que la analiza con un modelo de visión y detecta los alimentos. La imagen no se almacena.</p>
    <p><strong>Búsqueda con evidencia científica:</strong> cuando buscas un alimento que no está en nuestra guía, HSNutrición consulta PubMed (la base de datos de estudios biomédicos de EE. UU.) y pide a la IA que redacte una ficha provisional citando esos estudios reales. Esas fichas al momento no se publican: las fichas de la guía se escriben y se revisan a mano antes de publicarlas, como explicamos en la <a href="metodologia.html">metodología</a>.</p>
    <p class="modal-hint">Ninguna de estas funciones necesita que introduzcas una clave propia: usamos el nivel gratuito de Google Gemini, y la clave vive únicamente en el servidor del sitio, nunca en tu navegador.</p>
    <div class="modal-actions">
      <button class="btn btn-primary" id="modalOk">Entendido</button>
    </div>
  </div>
</div>

<!-- MODAL CUENTA (solo invitados: con sesión, el icono lleva directo al perfil) -->
<div class="modal-overlay" id="authModalOverlay" hidden>
  <div class="modal" role="dialog" aria-modal="true" aria-labelledby="authModalTitle">
    <button class="modal-close" id="authModalClose" aria-label="Cerrar">✕</button>
    <h3 id="authModalTitle">Tu cuenta en HSNutrición</h3>
    <div class="auth-tabs" role="tablist">
      <button class="auth-tab active" data-auth-tab="login" role="tab" aria-selected="true">Iniciar sesión</button>
      <button class="auth-tab" data-auth-tab="registro" role="tab" aria-selected="false">Crear cuenta</button>
    </div>

    <form class="auth-tab-panel active" id="authFormLogin" data-auth-panel="login">
      <label for="loginUsername">Usuario</label>
      <input type="text" id="loginUsername" autocomplete="username" required maxlength="24">
      <label for="loginPassword">Contraseña</label>
      <input type="password" id="loginPassword" autocomplete="current-password" required maxlength="200">
      <p class="modal-hint" id="authLoginStatus"></p>
      <div class="modal-actions">
        <button type="submit" class="btn btn-primary" id="authLoginSubmit">Entrar</button>
      </div>
    </form>

    <form class="auth-tab-panel" id="authFormRegister" data-auth-panel="registro">
      <label for="registerUsername">Usuario</label>
      <input type="text" id="registerUsername" autocomplete="username" required minlength="3" maxlength="24">
      <label for="registerEmail">Email (opcional)</label>
      <input type="email" id="registerEmail" autocomplete="email" maxlength="254">
      <label for="registerPassword">Contraseña</label>
      <input type="password" id="registerPassword" autocomplete="new-password" required minlength="8" maxlength="200">
      <p class="modal-hint" id="authRegisterStatus"></p>
      <div class="modal-actions">
        <button type="submit" class="btn btn-primary" id="authRegisterSubmit">Crear cuenta</button>
      </div>
    </form>
  </div>
</div>

<script src="js/data.js"></script>
<script src="js/recetas.js"></script>
<script src="js/app.js"></script>
'''


def build_article_jsonld(food, page_url, titulo_og, descripcion):
    data = {
        "@type": "Article",
        "headline": titulo_og,
        "description": descripcion,
        "author": {"@type": "Organization", "name": "HSNutrición", "url": SITE_URL},
        "publisher": {"@type": "Organization", "name": "HSNutrición", "url": SITE_URL},
        "mainEntityOfPage": page_url,
    }
    if tarjeta_imagen(food["id"]):
        data["image"] = [f'{SITE_URL}/{tarjeta_imagen(food["id"])}']
    fecha = fecha_publicacion_git(food["id"])
    if fecha:
        data["datePublished"] = fecha
    data["dateModified"] = FECHA_MODIFICACION
    return data


def render_pagina(food, todas_recetas, ids_con_sustituto, contexto):
    n = N(food)
    rc = datos_racion(food)
    page_url = f'{SITE_URL}/alimento-{slug(food["id"])}.html'
    categorias_txt = " · ".join(food.get("categorias", []))

    fusion_info = None
    estudios = food.get("estudios") or []
    seccion_fusion = ""
    fusion_faq = None
    h1 = n.nom
    if food["id"] in FICHAS_FUSIONADAS:
        sec_id, base, estado_main, estado_sec, ancla = FICHAS_FUSIONADAS[food["id"]]
        sec = contexto["foods"][sec_id]
        nb = N({"id": "_base", "nombre": base})
        ns = N(sec)
        rs = datos_racion(sec)
        fusion_info = (base, nb, estado_main, estado_sec, sec, rs)
        fusion_faq = (sec, ns, estado_sec, estado_main)
        estudios, motivo_sec = fusionar_estudios(food, sec)
        h1 = base
        racion_sec = (f'<p class="food-motivo">{esc(en_racion(rs)[:1].upper() + en_racion(rs)[1:])} hay unas {es(rs["kcal"])} kcal, '
                      f'{es(rs["proteinas"])} g de proteína y {es(rs["carbs"])} g de carbohidratos.</p>') if rs else ""
        seccion_fusion = f'''
      <h2 class="ficha-sub" id="{ancla}">{esc(base)} {esc(estado_sec)}: información nutricional (por 100 g)</h2>
      <p class="food-motivo">{texto_con_citas(motivo_sec)}</p>
{macros_html(sec)}
      {racion_sec}'''

    titulo, titulo_og, descripcion = titulo_y_descripcion(food, n, rc, fusion_info)
    respuesta = respuesta_inicial(food, n, rc, fusion_info)
    citas_html = render_citas(estudios)

    etiqueta_estado = f" {esc(fusion_info[2])}" if fusion_info else ""
    tabla_titulo = (f'{esc(h1)}{etiqueta_estado}: información nutricional (por 100 g)' if fusion_info
                    else f'Información nutricional {esc(de_el(n))} ({por_100(food)})')

    tarjeta_html = ""
    if tarjeta_imagen(food["id"]):
        tarjeta_html = (
            f'<figure class="ficha-tarjeta"><img src="{tarjeta_imagen(food["id"])}" width="1200" height="630" loading="lazy" '
            f'alt="{esc(n.nom)}: nota {food["rating"]}, {es(food["kcal"])} kcal y {es(food["proteinas"])} g de proteína por 100 g">'
            f'<figcaption>Tarjeta {esc(de_el(n))} para guardar o compartir</figcaption></figure>'
        )

    sustituto_html = ""
    if food["id"] in ids_con_sustituto:
        sustituto_html = f'''
      <div class="food-motivo" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
        <span>¿Buscas algo más saludable todavía?</span>
        <a class="btn btn-primary btn-sm btn-envolver" href="sustituto-{slug(food["id"])}.html">Ver sustitutos {esc(de_el(n))} →</a>
      </div>'''

    ids_ficha = {food["id"]} | ({fusion_info[4]["id"]} if fusion_info else set())
    recetas_relacionadas = [r for r in todas_recetas if any(i["foodId"] in ids_ficha for i in r["ingredientes"])]
    recetas_html = ""
    if recetas_relacionadas:
        # La rejilla de esta página tiene 4 columnas: de 4 en 4.
        items = render_recetas_paginadas(recetas_relacionadas, por_pagina=4)
        recetas_html = f'''
  <section class="section section-tinted">
    <div class="container">
      <h2 class="section-title reveal">Recetas con {esc(n.corto if not fusion_info else fusion_info[1].corto)}</h2>
{items}
    </div>
  </section>'''

    nf = fusion_info[1] if fusion_info else n
    faq = construir_faq(food, nf if fusion_info else n, contexto, recetas_relacionadas, fusion_faq)
    faq_html = render_faq(faq)
    relacionados_html = render_relacionados(food, h1, contexto)
    grafo = {
        "@context": "https://schema.org",
        "@graph": [
            build_article_jsonld(food, page_url, titulo_og, descripcion),
            {
                "@type": "FAQPage",
                "mainEntity": [
                    {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in faq
                ],
            },
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "Inicio", "item": SITE_URL + "/"},
                    {"@type": "ListItem", "position": 2, "name": "Guía de alimentos", "item": SITE_URL + "/#alimentos"},
                    {"@type": "ListItem", "position": 3, "name": h1, "item": page_url},
                ],
            },
        ],
    }
    jsonld = json.dumps(grafo, ensure_ascii=False, indent=2)
    jsonld = jsonld.replace("</", "<\\/")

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
<link rel="canonical" href="{page_url}">
<meta property="og:type" content="article">
<meta property="og:title" content="{esc(titulo_og)}">
<meta property="og:description" content="{esc(descripcion)}">
<meta property="og:image" content="{SITE_URL}/{tarjeta_imagen(food["id"]) or "img/banner-hsnutricion.jpg"}">
<meta property="og:url" content="{page_url}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="img/favicon.png">
<link rel="preload" href="fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/plus-jakarta-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/styles.css">
<script type="application/ld+json">
{jsonld}
</script>
</head>
<body>

<div class="bg-decor" aria-hidden="true">
  <span class="blob blob-1"></span>
  <span class="blob blob-2"></span>
  <span class="blob blob-3"></span>
</div>

{CABECERA}

<main>
  <section class="section">
    <div class="container">
      <nav class="receta-breadcrumb" aria-label="Migas de pan"><a href="index.html">Inicio</a> › <a href="index.html#alimentos">Guía de alimentos</a> › {esc(h1)}</nav>

      <div class="food-card-head" style="margin-bottom:18px">
        <span class="food-emoji" style="font-size:2.4rem;width:70px;height:70px">{food["emoji"]}</span>
        <div class="food-title">
          <h1 class="ficha-titulo">{esc(h1)}</h1>
          <span class="food-cat">{esc(categorias_txt)}</span>
        </div>
        <span class="badge badge-{food["rating"]}" title="Calificación nutricional" style="width:44px;height:44px;font-size:1.3rem">{food["rating"]}</span>
      </div>

      <p class="section-sub" style="text-align:left;margin:0 0 20px">{respuesta}</p>

      <h2 class="ficha-sub">Por qué tiene nota {food["rating"]}</h2>
      <p class="food-motivo">{texto_con_citas(food["motivo"])}</p>
      {LINEA_REVISION}
      {linea_guia(food["id"])}

      <h2 class="ficha-sub">{tabla_titulo}</h2>
{macros_html(food)}
{render_extra(food["id"])}
{seccion_fusion}
      {tarjeta_html}
      {sustituto_html}

      <h2 class="ficha-sub">Preguntas frecuentes sobre {esc(nf.el)}</h2>
      <div class="ficha-faq">
{faq_html}
      </div>
{relacionados_html}
      {citas_html}
    </div>
  </section>
{recetas_html}
</main>

{PIE}</body>
</html>
'''


def main():
    foods = parse_foods_full(DATA_JS)
    todas_recetas = parse_recetas(RECETAS_JS)
    ids_con_sustituto = {fid for fid, f in foods.items() if f.get("sustitutos")}
    rankings = RL.calcular(foods)
    contexto = {"foods": foods, "stats": estadisticas_categorias(foods), "posiciones": RL.posiciones(foods, rankings)}

    objetivo_ids = sys.argv[1:] if len(sys.argv) > 1 else None

    generadas = 0
    for food_id, food in foods.items():
        if objetivo_ids and food_id not in objetivo_ids:
            continue
        filename = f'alimento-{slug(food_id)}.html'
        path = os.path.join(ROOT, filename)
        if food_id in FICHA_SECUNDARIA:
            # Vive dentro de la ficha principal: la página antigua se borra (vercel.json la redirige).
            if os.path.exists(path):
                os.remove(path)
                print(f"  {filename} (fusionada: borrada)")
            continue
        html = render_pagina(food, todas_recetas, ids_con_sustituto, contexto)
        with open(path, "w", encoding="utf-8") as f:
            f.write(html)
        print(f"  {filename}")
        generadas += 1

    print(f"Total generadas: {generadas}")

    if not objetivo_ids:
        urls_alimentos = [
            {"loc": f'{SITE_URL}/alimento-{slug(fid)}.html', "prioridad": "0.5"}
            for fid in foods if fid not in FICHA_SECUNDARIA
        ]
        urls_sustitutos = []  # las páginas de sustitutos llevan noindex y no van al sitemap
        sitemap_path = os.path.join(ROOT, "sitemap.xml")
        with open(sitemap_path, "w", encoding="utf-8") as f:
            f.write(render_sitemap(todas_recetas, extra_urls=urls_alimentos + urls_sustitutos))
        print(f"  sitemap.xml actualizado con {len(urls_alimentos)} páginas de alimentos + {len(urls_sustitutos)} de sustitutos")


if __name__ == "__main__":
    main()
