# -*- coding: utf-8 -*-
"""Nombres de alimentos en español natural para usarlos dentro de una frase.

Las fichas decían "¿Cuántas proteínas tiene Kombucha?" o "Fresas tiene 0,7 g...": sin artículo, sin concordancia y
con mayúscula a mitad de frase. Aquí se calcula, para cada alimento:
  - corto: el nombre en minúscula (salvo siglas y nombres propios) y sin aclaraciones entre paréntesis,
    salvo el estado (cocido, seco...), p. ej. "arroz blanco cocido", "patatas fritas";
  - el: con su artículo ("la kombucha", "los arándanos", "el agua");
  - plural / fem: para concordar el verbo y los adjetivos ("tienen", "son saludables").
Las reglas (terminación en -a = femenino, en -s = plural) se corrigen con las excepciones de abajo.
"""
import re

# Primera palabra -> (femenino, plural) cuando la regla falla
EXCEPCIONES = {
    "agua": (True, False),      # "el agua" (femenino con artículo "el")
    "cava": (False, False), "aroma": (False, False), "matcha": (False, False), "té": (False, False), "café": (False, False),
    "leche": (True, False), "carne": (True, False), "miel": (True, False), "sal": (True, False),
    "coliflor": (True, False), "col": (True, False), "nuez": (True, False), "clara": (True, False),
    "nueces": (True, True), "coles": (True, True), "cuscús": (False, False),
    "pizza": (True, False), "soja": (True, False), "wakame": (True, False), "alga": (True, False),
    "yuca": (True, False), "pitaya": (True, False), "kombucha": (True, False),
    "maracuyá": (False, False), "tahini": (False, False), "kimchi": (False, False), "kale": (False, False),
    "edamame": (False, False), "nopal": (False, False), "seitán": (False, False), "tofu": (False, False),
    "tempeh": (False, False), "skyr": (False, False), "kéfir": (False, False), "miso": (False, False),
    "palitos": (False, True), "licores": (False, True), "nuggets": (False, True), "dátiles": (False, True),
    "calçots": (False, True), "canónigos": (False, True), "altramuces": (False, True), "piñones": (False, True),
    "mejillones": (False, True), "langostinos": (False, True), "boquerones": (False, True), "guisantes": (False, True),
    "garbanzos": (False, True), "cacahuetes": (False, True), "arándanos": (False, True), "espárragos": (False, True),
    "higos": (False, True), "copos": (False, True), "fideos": (False, True), "cereales": (False, True),
    "frutos": (False, True), "pistachos": (False, True),
}
# Nombre completo -> forma corta cuando la automática queda rara
CORTO = {
    "bacon": "bacon", "embutido": "embutido curado", "galletas": "galletas",
    "aove": "AOVE", "destilados": "licores y destilados", "surimi": "surimi",
    "chocolate_negro": "chocolate negro (85 % o más)", "crema_cacahuete_azucarada": "crema de cacao y avellanas azucarada",
    "ia_bebida_de_almendras": "bebida de almendras", "ia_bebida_de_soja": "bebida de soja",
    "ia_crema_de_cacahuete": "crema de cacahuete", "proteina_whey": "proteína de suero (whey)",
    "salmon": "salmón", "palomitas": "palomitas de maíz", "leche_coco": "leche de coco",
    "muslo_pollo": "muslo de pollo con piel", "anchoas": "anchoas en aceite", "boquerones": "boquerones",
    "salchichas": "salchichas", "fiambre_pavo": "fiambre de pavo", "copos_maiz": "copos de maíz",
    "fideos_instantaneos": "fideos instantáneos", "tortilla_trigo": "tortilla de trigo", "kataifi": "kataifi",
    "tahini": "tahini", "yuca": "yuca", "nopal": "nopal cocido", "platano_macho": "plátano macho hervido",
    "patatas_fritas": "patatas fritas de bolsa", "leche_condensada": "leche condensada", "margarina": "margarina",
    "ia_ternera_magra_picada_5": "ternera magra picada", "frutos_secos_salados": "frutos secos fritos y salados",
    "matcha": "matcha", "ia_saltamontes_frito": "saltamontes fritos", "soja_texturizada": "soja texturizada", "salsa_soja_baja_sodio": "salsa de soja baja en sodio",
}
ESTADOS = {"cocido", "cocida", "cocidos", "cocidas", "seco", "seca", "hervido", "deshidratada"}
PROPIOS = {"Brasil", "Bruselas", "María", "AOVE", "Dubái"}


def _minus(palabra):
    if palabra in PROPIOS or (len(palabra) >= 2 and palabra.isupper()):
        return palabra
    return palabra[:1].lower() + palabra[1:]


def nombre_ficha(nombre):
    """Nombre para mostrar (títulos, H1): con mayúscula inicial y respetando la capitalización del dato."""
    i = nombre.find("(")
    principal = (nombre[:i] if i != -1 else nombre).strip()
    par = (nombre[i:] if i != -1 else "").lower()
    principal = principal[:1].upper() + principal[1:]
    return f"{principal} {par}" if par else principal


def corto(food):
    if food["id"] in CORTO:
        return CORTO[food["id"]]
    nombre = food["nombre"]
    i = nombre.find("(")
    principal = (nombre[:i] if i != -1 else nombre).strip()
    extra = ""
    if i != -1:
        dentro = nombre[i + 1:nombre.find(")", i)].strip().lower()
        if dentro in ESTADOS:
            extra = " " + dentro
    principal = principal.split(" / ")[0]
    return " ".join(_minus(p) for p in principal.split()) + extra


def genero(food):
    primera = corto(food).split()[0].lower()
    if primera in EXCEPCIONES:
        return EXCEPCIONES[primera]
    plural = primera.endswith("s") and len(primera) > 3
    base = primera[:-1] if plural else primera
    if plural and base.endswith("e"):
        base = base[:-1]
    fem = base.endswith("a") or base.endswith("ía")
    return fem, plural


def articulado(food):
    c = corto(food)
    fem, plural = genero(food)
    primera = c.split()[0].lower()
    if primera in ("agua", "alga"):
        art = "el"
    else:
        art = {(False, False): "el", (True, False): "la", (False, True): "los", (True, True): "las"}[(fem, plural)]
    return f"{art} {c}"


class N:
    """Formas listas para usar en las frases de una ficha."""

    def __init__(self, food):
        self.food = food
        self.nom = nombre_ficha(food["nombre"])
        self.corto = corto(food)
        self.el = articulado(food)
        self.El = self.el[:1].upper() + self.el[1:]
        self.fem, self.plural = genero(food)
        self.tiene = "tienen" if self.plural else "tiene"
        self.aporta = "aportan" if self.plural else "aporta"
        self.es = "son" if self.plural else "es"
        self.saludable = "saludables" if self.plural else "saludable"
        self.Corto = self.corto[:1].upper() + self.corto[1:]


def de(n):
    """'de kombucha', 'de fresas', 'de AOVE' (sin artículo, para cantidades: '100 g de fresas')."""
    return f"de {n.corto}"


if __name__ == "__main__":
    import os
    import sys
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from generar_recetas import DATA_JS
    from generar_sustitutos import parse_foods_full
    for fid, f in parse_foods_full(DATA_JS).items():
        n = N(f)
        print(f"{fid:32} {n.nom:45} | {n.el:40} | {n.tiene}")
