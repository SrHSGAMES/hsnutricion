# -*- coding: utf-8 -*-
"""Contenido propio y ampliado de las fichas que más se buscan (Search Console), además del motivo de data.js.

EXTRA[id] = lista de secciones (título h2, [párrafos]). Texto plano: se escapa al renderizar, y las llamadas [n]
enlazan con los estudios de la ficha (mismo orden que en data.js).
Las cifras salen de la propia ficha (valores por 100 g de data.js y raciones de raciones.py) o de fuentes
oficiales que se nombran en el texto; las afirmaciones de salud remiten a los estudios citados en la ficha.
Responden a la pregunta concreta que lleva a la gente a la ficha ("kombucha calorías", "cuántas proteínas
tiene un plátano"...), con lo que no cabe en la tabla: por unidad, comparada con otras opciones, y matices.
"""

EXTRA = {
    "kombucha": [
        ("Calorías de la kombucha por vaso y por botella", [
            "Con los valores de la ficha (15 kcal y 2,5 g de azúcares por 100 ml), un vaso de 250 ml son unas 38 kcal y una botella de 330 ml, unas 50 kcal y algo más de 8 g de azúcares. Para comparar, una lata de refresco azucarado de 330 ml ronda las 140 kcal y 35 g de azúcar.",
            "La cifra cambia mucho entre marcas. Para fermentar se añade azúcar al té, y las levaduras consumen parte de él, pero algunas kombuchas comerciales llevan después zumo o más azúcar y superan con facilidad las 20-30 kcal por 100 ml. Mira en la etiqueta los «azúcares» por 100 ml y la lista de ingredientes: cuanto más corta y sin azúcar ni zumo añadidos, mejor.",
        ]),
        ("¿La kombucha tiene alcohol?", [
            "La fermentación produce pequeñas cantidades de alcohol, que suelen ser mayores en la kombucha casera o cuando la botella sigue fermentando fuera de la nevera. Por precaución, mejor evitarla en el embarazo y la lactancia, en niños pequeños y en personas con las defensas bajas, sobre todo si es casera.",
        ]),
    ],
    "ia_agua": [
        ("¿El agua tiene calorías?", [
            "No. El agua no aporta calorías, grasas, azúcares ni proteínas: 0 kcal por vaso, se beba fría, caliente, del grifo o mineral. Puede llevar minerales como calcio, magnesio o sodio, en cantidades que dependen del agua, pero ninguno aporta energía.",
            "Sí pueden tener calorías las bebidas que parecen agua: las aguas con sabor, la tónica o algunas aguas «vitaminadas» llevan azúcar. Si la etiqueta indica azúcares, ya no es solo agua.",
        ]),
        ("¿Cuánta agua hay que beber al día?", [
            "La Autoridad Europea de Seguridad Alimentaria (EFSA) considera adecuada una ingesta total de agua de unos 2 litros al día en mujeres y 2,5 litros en hombres adultos, contando también el agua de los alimentos, que suele aportar alrededor de una quinta parte. Con calor, ejercicio, fiebre, embarazo o lactancia, las necesidades aumentan.",
            "Elegir agua en lugar de refrescos, zumos o bebidas alcohólicas es una de las formas más sencillas de reducir las calorías y el azúcar de la dieta sin pasar hambre.",
        ]),
    ],
    "soja_texturizada": [
        ("Valor nutricional por ración y cómo se prepara", [
            "Un puñado de soja texturizada en seco (30 g) aporta unas 100 kcal, 16 g de proteína y 5 g de fibra, con apenas 0,3 g de grasa. Para comparar, 120 g de ternera magra picada aportan unas 150 kcal y 25 g de proteína, pero sin nada de fibra y con 2,5 g de grasa saturada.",
            "Se hidrata 10-15 minutos en agua caliente o caldo, se escurre bien y se cocina como la carne picada: en salsa boloñesa, chili, tacos, albóndigas o rellenos. Como absorbe el líquido, conviene hidratarla en caldo o con especias para que tenga sabor.",
        ]),
    ],
    "merluza": [
        ("¿Cuántas proteínas tiene la merluza?", [
            "La merluza aporta 17,4 g de proteína por 100 g, así que un filete o ración de 150 g son unos 26 g de proteína con solo 120 kcal y 2 g de grasa. Es uno de los pescados más magros de la guía: el salmón, por ejemplo, tiene una proteína parecida (20 g por 100 g), pero 13 g de grasa, porque es pescado azul.",
            "Su proteína es de alto valor biológico, con todos los aminoácidos esenciales, y la merluza aporta además yodo, selenio y vitamina B12.",
        ]),
        ("Cómo tomarla", [
            "Al horno, a la plancha, al vapor o en salsa verde conserva su perfil ligero; rebozada o frita duplica con facilidad las calorías. La merluza está entre los pescados con poco mercurio, por lo que la Agencia Española de Seguridad Alimentaria la considera adecuada también en el embarazo y para los niños, a diferencia del pez espada, el atún rojo o el tiburón.",
        ]),
    ],
    "castanas": [
        ("¿Las castañas tienen proteínas?", [
            "Pocas: 3,2 g por 100 g, frente a los 21 g de las almendras o los 15 g de las nueces. La castaña es un fruto seco atípico: casi no tiene grasa (2,2 g por 100 g) y se parece más a un cereal o a un tubérculo, con 53 g de hidratos de carbono y 5 g de fibra.",
            "Por eso también tiene muchas menos calorías que otros frutos secos: 245 kcal por 100 g (unas 5-6 castañas), frente a las 580 de las almendras. Si buscas proteína, combínalas con un yogur natural, queso fresco o legumbres.",
        ]),
    ],
    "ia_platano": [
        ("¿Cuántas proteínas tiene un plátano?", [
            "Un plátano mediano (unos 120 g sin piel) tiene 1,3 g de proteína, 107 kcal, 27 g de hidratos de carbono (unos 15 g de azúcares naturales) y 3 g de fibra. Es decir, el plátano no es una fuente de proteína: su valor está en la energía, la fibra, el potasio y la vitamina B6.",
            "Para un tentempié más completo y saciante, acompáñalo de algo con proteína: un yogur natural, un vaso de leche o bebida de soja o un puñado de frutos secos. Un plátano más verde tiene más almidón resistente y menos azúcar que uno muy maduro.",
        ]),
    ],
    "ia_kale": [
        ("Calorías del kale por ración y cómo tomarlo", [
            "El kale tiene 35 kcal por 100 g: un plato de ensalada (80 g) son unas 28 kcal, con 2,3 g de proteína y más de 3 g de fibra. Crudo es algo duro, así que para ensalada conviene quitar el tallo central y masajear las hojas unos minutos con unas gotas de aceite y limón; también queda bien salteado, en cremas o al horno como chips.",
            "Es muy rico en vitamina K. Si tomas anticoagulantes del tipo acenocumarol (Sintrom) o warfarina, no hace falta que lo evites, pero sí que mantengas un consumo estable de verduras de hoja y lo comentes con tu médico.",
        ]),
    ],
    "mandarina": [
        ("Calorías de una mandarina", [
            "Una mandarina mediana (unos 80 g sin piel) tiene unas 42 kcal, 8 g de azúcares naturales y 1,4 g de fibra. Dos mandarinas equivalen, más o menos, a una naranja mediana en calorías (una naranja de 150 g, unas 70 kcal).",
            "Es una de las frutas más cómodas para llevar: se pela sin cuchillo y no mancha. Mejor entera que en zumo, porque así conservas la fibra y las membranas blancas, donde se concentran sus flavonoides.",
        ]),
    ],
    "aguacate": [
        ("Calorías del aguacate por unidad", [
            "Medio aguacate (100 g de pulpa) tiene 160 kcal, 15 g de grasa (casi toda insaturada) y 6,7 g de fibra. Un aguacate Hass mediano tiene unos 130-140 g de pulpa, es decir, unas 210-225 kcal.",
            "¿Engorda? En los ensayos clínicos, comer aguacate a diario no hizo ganar peso [2]: lo importante es que sustituya a otras grasas (mantequilla, embutidos, salsas) en lugar de sumarse a ellas. En tostadas, ensaladas o guacamole, medio aguacate es una ración razonable.",
        ]),
    ],
    "requeson": [
        ("Contraindicaciones del requesón: ¿quién debe tener cuidado?", [
            "El requesón es un alimento saludable para la mayoría, pero hay casos en los que conviene tener cuidado. Si tienes alergia a la proteína de la leche, debes evitarlo. Si tienes intolerancia a la lactosa, contiene lactosa (unos 3 g por 100 g); la tolerancia varía de una persona a otra, así que prueba cantidades pequeñas o elige versiones sin lactosa.",
            "Lleva sal: 350 mg de sodio por 100 g, algo a tener en cuenta si tienes la tensión alta. En el embarazo, tómalo solo si está elaborado con leche pasteurizada, como recomienda la Agencia Española de Seguridad Alimentaria para los quesos frescos, por el riesgo de listeria. Y, como explicamos arriba, más de la mitad de su grasa es saturada, por lo que conviene en raciones moderadas.",
        ]),
    ],
}
