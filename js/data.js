/* HSNutrición — Base de datos nutricional
   Valores de referencia por 100 g (aproximados, fuentes tipo USDA/BEDCA).
   Uso educativo: no sustituye la valoración de un profesional sanitario. */

const FOODS = [
  {
    id: "mantequilla",
    nombre: "Mantequilla",
    aliases: ["mantequilla", "manteca de leche", "butter"],
    categorias: ["Grasas"],
    emoji: "🧈",
    rating: "D",
    kcal: 717, carbs: 0.1, azucares: 0.1, proteinas: 0.9, grasas: 81, grasasSat: 51, fibra: 0, sodio: 11,
    motivo: "La mantequilla se clasifica con una 'D' principalmente por su muy alto contenido calórico y su elevado porcentaje de grasas saturadas, que representan más del 60% de sus grasas totales (51 g por cada 100 g). El consumo excesivo de estas grasas se ha asociado con un aumento de los niveles de colesterol LDL ('malo'), un factor de riesgo conocido para enfermedades cardiovasculares [3, 4]. Además, su densidad nutricional es baja, con aportes mínimos de proteínas y fibra. Por estas razones, se recomienda moderar su ingesta y priorizar la sustitución por alternativas de origen vegetal con perfiles de grasas más saludables para favorecer la salud cardiometabólica [1].",
    estudios: [
        {
            "pmid": "37968628",
            "titulo": "Substitution of animal-based with plant-based foods on cardiometabolic health and all-cause mortality: a systematic review and meta-analysis of prospective studies.",
            "revista": "BMC medicine",
            "anio": "2023",
            "url": "https://pubmed.ncbi.nlm.nih.gov/37968628/"
        },
        {
            "pmid": "35299247",
            "titulo": "Associations Between Dietary Patterns and Incident Type 2 Diabetes: Prospective Cohort Study of 120,343 UK Biobank Participants.",
            "revista": "Diabetes care",
            "anio": "2022",
            "url": "https://pubmed.ncbi.nlm.nih.gov/35299247/"
        },
        {
            "pmid": "29511019",
            "titulo": "Randomised trial of coconut oil, olive oil or butter on blood lipids and other cardiovascular risk factors in healthy men and women.",
            "revista": "BMJ open",
            "anio": "2018",
            "url": "https://pubmed.ncbi.nlm.nih.gov/29511019/"
        },
        {
            "pmid": "9180239",
            "titulo": "Butter, margarine and serum lipoproteins.",
            "revista": "Atherosclerosis",
            "anio": "1997",
            "url": "https://pubmed.ncbi.nlm.nih.gov/9180239/"
        }
    ],
    sustitutos: [
      {
        nombre: "AOVE (aceite de oliva virgen extra)",
        emoji: "🫒",
        mejor: true,
        kcal: 884, carbs: 0, azucares: 0, proteinas: 0, grasas: 100, grasasSat: 14, fibra: 0, sodio: 0,
        porque: "Es la mejor opción: grasa mayoritariamente monoinsaturada, rica en polifenoles antioxidantes y con muchas menos grasas saturadas. Cambia el sabor y no sirve igual para untar en frío, pero es ideal para cocinar, aliños y tostadas."
      },
      {
        nombre: "Margarina vegetal (sin grasas trans)",
        emoji: "🧂",
        mejor: false,
        kcal: 717, carbs: 1, azucares: 1, proteinas: 0.2, grasas: 80, grasasSat: 15, fibra: 0, sodio: 40,
        porque: "Reduce mucho las grasas saturadas frente a la mantequilla (de 51 g a ~15 g) manteniendo una textura para untar muy parecida. Elige una etiquetada 'sin aceites hidrogenados' para evitar grasas trans."
      }
    ]
  },
  {
    id: "margarina",
    nombre: "Margarina (convencional)",
    aliases: ["margarina"],
    categorias: ["Grasas"],
    emoji: "🧂",
    rating: "C",
    kcal: 717, carbs: 1, azucares: 1, proteinas: 0.2, grasas: 80, grasasSat: 25, fibra: 0, sodio: 60,
    motivo: "La margarina convencional es un alimento muy calórico y rico en grasas, lo que requiere un consumo moderado para evitar un exceso en la ingesta energética. Contiene una cantidad significativa de grasas saturadas y, en sus formulaciones tradicionales, ha sido una fuente importante de grasas trans [2]. Estas grasas trans son conocidas por elevar el colesterol y aumentar el riesgo cardiovascular, justificando precaución en su consumo [2]. Además, su aporte de proteínas, fibra o micronutrientes esenciales es muy bajo, lo que la convierte principalmente en una fuente de energía densa. Por estas razones, se le asigna una calificación C, recomendando su uso ocasional y en pequeñas cantidades.",
    estudios: [
        {
            "pmid": "27071971",
            "titulo": "Re-evaluation of the traditional diet-heart hypothesis: analysis of recovered data from Minnesota Coronary Experiment (1968-73).",
            "revista": "BMJ (Clinical research ed.)",
            "anio": "2016",
            "url": "https://pubmed.ncbi.nlm.nih.gov/27071971/"
        },
        {
            "pmid": "9430386",
            "titulo": "Trans fatty acids and cardiovascular risk.",
            "revista": "Prostaglandins, leukotrienes, and essential fatty acids",
            "anio": "1997",
            "url": "https://pubmed.ncbi.nlm.nih.gov/9430386/"
        },
        {
            "pmid": "12975030",
            "titulo": "Nutrition therapy for dyslipidemia.",
            "revista": "Current diabetes reports",
            "anio": "2003",
            "url": "https://pubmed.ncbi.nlm.nih.gov/12975030/"
        },
        {
            "pmid": "9322581",
            "titulo": "Health effects of trans fatty acids.",
            "revista": "The American journal of clinical nutrition",
            "anio": "1997",
            "url": "https://pubmed.ncbi.nlm.nih.gov/9322581/"
        }
    ],
    sustitutos: [
      {
        nombre: "AOVE (aceite de oliva virgen extra)",
        emoji: "🫒", mejor: true,
        kcal: 884, carbs: 0, azucares: 0, proteinas: 0, grasas: 100, grasasSat: 14, fibra: 0, sodio: 0,
        porque: "La mejor opción global por su perfil graso y antioxidantes, aunque no sirve para untar en frío como la margarina."
      },
      {
        nombre: "Margarina 100% vegetal sin grasas trans",
        emoji: "🌿", mejor: false,
        kcal: 690, carbs: 1, azucares: 0.5, proteinas: 0.2, grasas: 78, grasasSat: 16, fibra: 0, sodio: 40,
        porque: "Misma textura para untar, pero con un perfil de grasas más saludable si se elige sin aceite de palma ni hidrogenados."
      }
    ]
  },
  {
    id: "aceite_girasol",
    nombre: "Aceite de girasol",
    aliases: ["aceite de girasol", "aceite girasol"],
    categorias: ["Grasas"],
    emoji: "🌻",
    rating: "B",
    kcal: 884, carbs: 0, azucares: 0, proteinas: 0, grasas: 100, grasasSat: 11, fibra: 0, sodio: 0,
    motivo: "El aceite de girasol es una fuente concentrada de energía, compuesto principalmente por grasas insaturadas, incluyendo una elevada proporción de ácidos grasos poliinsaturados omega-6. También es una buena fuente de vitamina E, un antioxidante que contribuye a la protección celular. Estas grasas, cuando se consumen en sustitución de las grasas saturadas, son beneficiosas para la salud cardiovascular. No obstante, su alta densidad calórica y el predominio de omega-6, en comparación con otras grasas saludables, justifican su calificación 'B', lo que implica consumirlo con moderación y en el contexto de una dieta equilibrada.",
    estudios: [
        {
            "pmid": "34924350",
            "titulo": "Mustard oil and cardiovascular health: Why the controversy?",
            "revista": "Journal of clinical lipidology",
            "anio": "2022",
            "url": "https://pubmed.ncbi.nlm.nih.gov/34924350/"
        },
        {
            "pmid": "31521398",
            "titulo": "Mediterranean diet: The role of long-chain ω-3 fatty acids in fish; polyphenols in fruits, vegetables, cereals, coffee, tea, cacao and wine; probiotics and vitamins in prevention of stroke, age-related cognitive decline, and Alzheimer disease.",
            "revista": "Revue neurologique",
            "anio": "2019",
            "url": "https://pubmed.ncbi.nlm.nih.gov/31521398/"
        },
        {
            "pmid": "33127255",
            "titulo": "The effects of Canola oil on cardiovascular risk factors: A systematic review and meta-analysis with dose-response analysis of controlled clinical trials.",
            "revista": "Nutrition, metabolism, and cardiovascular diseases : NMCD",
            "anio": "2020",
            "url": "https://pubmed.ncbi.nlm.nih.gov/33127255/"
        },
        {
            "pmid": "38890092",
            "titulo": "Lutein, zeaxanthin, and meso-zeaxanthin supplementation attenuates inflammatory cytokines and markers of oxidative cardiovascular processes in humans.",
            "revista": "Nutrition, metabolism, and cardiovascular diseases : NMCD",
            "anio": "2024",
            "url": "https://pubmed.ncbi.nlm.nih.gov/38890092/"
        }
    ],
    sustitutos: [
      {
        nombre: "AOVE (aceite de oliva virgen extra)",
        emoji: "🫒", mejor: true,
        kcal: 884, carbs: 0, azucares: 0, proteinas: 0, grasas: 100, grasasSat: 14, fibra: 0, sodio: 0,
        porque: "Mejor equilibrio omega-6/omega-3 y mayor contenido en polifenoles con propiedades antiinflamatorias. Aguanta bien la fritura moderada."
      }
    ]
  },
  {
    id: "aove",
    nombre: "AOVE (aceite de oliva virgen extra)",
    aliases: ["aove", "aceite de oliva virgen extra", "aceite de oliva"],
    categorias: ["Grasas"],
    emoji: "🫒",
    rating: "A",
    kcal: 884, carbs: 0, azucares: 0, proteinas: 0, grasas: 100, grasasSat: 14, fibra: 0, sodio: 0,
    motivo: "El Aceite de Oliva Virgen Extra (AOVE) recibe una calificación 'A' por su sobresaliente perfil nutricional como grasa saludable, siendo un pilar fundamental de la dieta Mediterránea. Aunque es un alimento rico en calorías y grasa (100g por 100g), destaca por su bajo contenido en grasas saturadas (solo 14g) y su elevada concentración de grasas monoinsaturadas. Además, es una fuente importante de compuestos bioactivos como polifenoles y vitamina E, conocidos por sus propiedades antioxidantes y antiinflamatorias. La evidencia científica asocia la incorporación del AOVE en patrones alimentarios como la dieta Mediterránea con importantes beneficios para la salud cardiovascular, el control del colesterol y la prevención de enfermedades crónicas [1, 2, 3]. Su consumo moderado y habitual es clave para una alimentación equilibrada.",
    estudios: [
        {
            "pmid": "36479477",
            "titulo": "Modern vision of the Mediterranean diet.",
            "revista": "Journal of preventive medicine and hygiene",
            "anio": "2022",
            "url": "https://pubmed.ncbi.nlm.nih.gov/36479477/"
        },
        {
            "pmid": "37432307",
            "titulo": "The Effects of the Mediterranean Diet on Health and Gut Microbiota.",
            "revista": "Nutrients",
            "anio": "2023",
            "url": "https://pubmed.ncbi.nlm.nih.gov/37432307/"
        },
        {
            "pmid": "25940230",
            "titulo": "Benefits of the Mediterranean Diet: Insights From the PREDIMED Study.",
            "revista": "Progress in cardiovascular diseases",
            "anio": "2015",
            "url": "https://pubmed.ncbi.nlm.nih.gov/25940230/"
        },
        {
            "pmid": "40087038",
            "titulo": "Mediterranean diet: Why a new pyramid? An updated representation of the traditional Mediterranean diet by the Italian Society of Human Nutrition (SINU).",
            "revista": "Nutrition, metabolism, and cardiovascular diseases : NMCD",
            "anio": "2025",
            "url": "https://pubmed.ncbi.nlm.nih.gov/40087038/"
        }
    ],
    sustitutos: []
  },
  {
    id: "pan_blanco",
    nombre: "Pan blanco",
    aliases: ["pan blanco", "pan"],
    categorias: ["Cereales"],
    emoji: "🍞",
    rating: "C",
    kcal: 265, carbs: 49, azucares: 4, proteinas: 9, grasas: 3.2, grasasSat: 0.7, fibra: 2.7, sodio: 490,
    motivo: "El pan blanco obtiene una calificación C debido a su perfil nutricional menos óptimo. Es un alimento rico en carbohidratos refinados, lo que le confiere un alto índice glucémico, provocando picos rápidos de azúcar en sangre [3]. Además, su bajo contenido en fibra (2.7 g por 100 g) lo hace menos saciante en comparación con opciones integrales, y su aporte de sodio (490 mg por 100 g) es considerable. Un consumo frecuente y elevado de pan blanco podría relacionarse con un mayor riesgo de sobrepeso y obesidad [2], por lo que se recomienda un consumo moderado y priorizar alternativas con mayor contenido de fibra.",
    estudios: [
        {
            "pmid": "30958719",
            "titulo": "Meta-Analysis of Randomized Controlled Trials of Red Meat Consumption in Comparison With Various Comparison Diets on Cardiovascular Risk Factors.",
            "revista": "Circulation",
            "anio": "2019",
            "url": "https://pubmed.ncbi.nlm.nih.gov/30958719/"
        },
        {
            "pmid": "26148919",
            "titulo": "Relationship between bread and obesity.",
            "revista": "The British journal of nutrition",
            "anio": "2015",
            "url": "https://pubmed.ncbi.nlm.nih.gov/26148919/"
        },
        {
            "pmid": "14714013",
            "titulo": "[Glycaemic index].",
            "revista": "Tidsskrift for den Norske laegeforening : tidsskrift for praktisk medicin, ny raekke",
            "anio": "2003",
            "url": "https://pubmed.ncbi.nlm.nih.gov/14714013/"
        },
        {
            "pmid": "38892603",
            "titulo": "Understanding the Impact of Different Doses of Reducose(®) Mulberry Leaf Extract on Blood Glucose and Insulin Responses after Eating a Complex Meal: Results from a Double-Blind, Randomised, Crossover Trial.",
            "revista": "Nutrients",
            "anio": "2024",
            "url": "https://pubmed.ncbi.nlm.nih.gov/38892603/"
        }
    ],
    sustitutos: [
      {
        nombre: "Pan integral / de masa madre",
        emoji: "🌾", mejor: true,
        kcal: 250, carbs: 41, azucares: 3, proteinas: 9, grasas: 3.3, grasasSat: 0.6, fibra: 7, sodio: 450,
        porque: "Casi el triple de fibra, misma textura para untar o hacer tostadas, y libera la energía más despacio (menor índice glucémico)."
      }
    ]
  },
  {
    id: "pan_integral",
    nombre: "Pan integral",
    aliases: ["pan integral", "pan de masa madre"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "A",
    kcal: 250, carbs: 41, azucares: 3, proteinas: 9, grasas: 3.3, grasasSat: 0.6, fibra: 7, sodio: 450,
    motivo: "El pan integral merece una calificación 'A' por su excepcional aporte de fibra dietética, con 7 gramos por cada 100g. Este alto contenido de fibra es crucial para la salud digestiva, contribuye a una mayor saciedad y ayuda a mantener estables los niveles de glucosa en sangre. Además, su perfil nutricional es muy favorable al ser bajo en azúcares y grasas saturadas, mientras que aporta carbohidratos complejos y una cantidad significativa de proteínas. Integrar el pan integral en tu alimentación es una estrategia efectiva para mejorar la salud general y contribuir a la prevención de enfermedades crónicas, como el síndrome metabólico [1].",
    estudios: [
        {
            "pmid": "29480368",
            "titulo": "The Global Epidemic of the Metabolic Syndrome.",
            "revista": "Current hypertension reports",
            "anio": "2018",
            "url": "https://pubmed.ncbi.nlm.nih.gov/29480368/"
        },
        {
            "pmid": "27886704",
            "titulo": "Position of the Academy of Nutrition and Dietetics: Vegetarian Diets.",
            "revista": "Journal of the Academy of Nutrition and Dietetics",
            "anio": "2016",
            "url": "https://pubmed.ncbi.nlm.nih.gov/27886704/"
        },
        {
            "pmid": "29496410",
            "titulo": "Plant-based diets and cardiovascular health.",
            "revista": "Trends in cardiovascular medicine",
            "anio": "2018",
            "url": "https://pubmed.ncbi.nlm.nih.gov/29496410/"
        },
        {
            "pmid": "25447615",
            "titulo": "The Mediterranean diet, its components, and cardiovascular disease.",
            "revista": "The American journal of medicine",
            "anio": "2015",
            "url": "https://pubmed.ncbi.nlm.nih.gov/25447615/"
        }
    ],
    sustitutos: []
  },
  {
    id: "arroz_blanco",
    nombre: "Arroz blanco (cocido)",
    aliases: ["arroz blanco", "arroz"],
    categorias: ["Cereales"],
    emoji: "🍚",
    rating: "C",
    kcal: 130, carbs: 28, azucares: 0.1, proteinas: 2.7, grasas: 0.3, grasasSat: 0.1, fibra: 0.4, sodio: 1,
    motivo: "El arroz blanco cocido obtiene una calificación C debido a que, al ser un cereal refinado, pierde la mayor parte de su fibra (aportando apenas 0.4 g por 100 g) y micronutrientes, lo que resulta en un aporte mayoritario de carbohidratos de rápida asimilación. Su consumo habitual y aislado puede elevar rápidamente la glucemia, a diferencia de las opciones integrales cuyo consumo se asocia con una reducción del riesgo de enfermedades cardiovasculares [3] y diabetes [4]. No obstante, representa un alimento básico muy importante para la nutrición global [2] y su respuesta glucémica se puede mejorar significativamente mediante su enfriamiento previo al consumo, proceso que aumenta el almidón resistente [1]. Por ello, se considera una opción neutra que se aconseja combinar con verduras, grasas saludables y proteínas para equilibrar el plato.",
    estudios: [
      {
        "pmid": "26693746",
        "titulo": "Effect of cooling of cooked white rice on resistant starch content and glycemic response.",
        "revista": "Asia Pacific journal of clinical nutrition",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26693746/"
      },
      {
        "pmid": "31619630",
        "titulo": "Rice: Importance for Global Nutrition.",
        "revista": "Journal of nutritional science and vitaminology",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31619630/"
      },
      {
        "pmid": "27301975",
        "titulo": "Whole grain consumption and risk of cardiovascular disease, cancer, and all cause and cause specific mortality: systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27301975/"
      },
      {
        "pmid": "21617109",
        "titulo": "Globalization of diabetes: the role of diet, lifestyle, and genes.",
        "revista": "Diabetes care",
        "anio": "2011",
        "url": "https://pubmed.ncbi.nlm.nih.gov/21617109/"
      }
    ],
    sustitutos: [
      {
        nombre: "Arroz integral (cocido)",
        emoji: "🌾", mejor: true,
        kcal: 123, carbs: 25.8, azucares: 0.2, proteinas: 2.6, grasas: 1, grasasSat: 0.2, fibra: 1.8, sodio: 4,
        porque: "Conserva el salvado: más fibra, más saciante y con menor impacto en el azúcar en sangre, con una textura similar."
      },
      {
        nombre: "Quinoa (cocida)",
        emoji: "🌾", mejor: false,
        kcal: 120, carbs: 21, azucares: 0.9, proteinas: 4.4, grasas: 1.9, grasasSat: 0.2, fibra: 2.8, sodio: 7,
        porque: "Aporta proteína completa (todos los aminoácidos esenciales) y más fibra que el arroz blanco."
      }
    ]
  },
  {
    id: "arroz_integral",
    nombre: "Arroz integral (cocido)",
    aliases: ["arroz integral"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "A",
    kcal: 123, carbs: 25.8, azucares: 0.2, proteinas: 2.6, grasas: 1, grasasSat: 0.2, fibra: 1.8, sodio: 4,
    motivo: "El arroz integral cocido recibe la calificación A porque es una fuente excelente de carbohidratos complejos que aporta energía sostenida con un contenido casi nulo de azúcares, sodio y grasas saturadas. Al conservar el grano entero, destaca por su perfil fitoquímico [3] y por ser una fuente de nutrientes esenciales como el magnesio, fósforo, selenio, tiamina y niacina [1]. Además, su consumo regular frente al arroz blanco se asocia con un menor riesgo de desarrollar diabetes tipo 2 [4]. Su aporte de fibra y su densidad nutricional lo consolidan como un alimento básico y muy saludable para el día a día.",
    estudios: [
      {
        "pmid": "31619630",
        "titulo": "Rice: Importance for Global Nutrition.",
        "revista": "Journal of nutritional science and vitaminology",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31619630/"
      },
      {
        "pmid": "37521417",
        "titulo": "Arsenic in brown rice: do the benefits outweigh the risks?",
        "revista": "Frontiers in nutrition",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37521417/"
      },
      {
        "pmid": "29789516",
        "titulo": "Phytochemical Profile of Brown Rice and Its Nutrigenomic Implications.",
        "revista": "Antioxidants (Basel, Switzerland)",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29789516/"
      },
      {
        "pmid": "36167362",
        "titulo": "White rice, brown rice and the risk of type 2 diabetes: a systematic review and meta-analysis.",
        "revista": "BMJ open",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36167362/"
      }
    ],
    sustitutos: []
  },
  {
    id: "pasta_blanca",
    nombre: "Pasta blanca (cocida)",
    aliases: ["pasta blanca", "pasta", "macarrones", "espaguetis"],
    categorias: ["Cereales"],
    emoji: "🍝",
    rating: "C",
    kcal: 131, carbs: 25, azucares: 0.6, proteinas: 5, grasas: 1.1, grasasSat: 0.2, fibra: 1.3, sodio: 1,
    motivo: "La pasta blanca se elabora con harina de trigo refinada, así que tiene poca fibra frente a la integral. Aun así, por su textura compacta tiene un índice glucémico más bajo que el pan blanco y, en los ensayos, tomada dentro de una dieta de índice glucémico bajo no hizo ganar peso [1]. La versión integral es mejor opción: el consumo de cereales integrales se asocia con menos enfermedad cardiovascular, cáncer y mortalidad [2]. Al dente y acompañada de verduras, legumbres o pescado, la pasta encaja en una dieta saludable; lo que más cuenta son la cantidad y la salsa.",
    estudios: [
      {
        "pmid": "29615407",
        "titulo": "Effect of pasta in the context of low-glycaemic index dietary patterns on body weight and markers of adiposity: a systematic review and meta-analysis of randomised controlled trials in adults.",
        "revista": "BMJ open",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29615407/"
      },
      {
        "pmid": "27301975",
        "titulo": "Whole grain consumption and risk of cardiovascular disease, cancer, and all cause and cause specific mortality: systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27301975/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pasta integral (cocida)",
        emoji: "🌾", mejor: true,
        kcal: 124, carbs: 25, azucares: 0.8, proteinas: 5.3, grasas: 1.1, grasasSat: 0.2, fibra: 3.9, sodio: 3,
        porque: "El triple de fibra con el mismo tiempo de cocción y una textura muy similar una vez cocinada 'al dente'."
      }
    ]
  },
  {
    id: "pasta_integral",
    nombre: "Pasta integral (cocida)",
    aliases: ["pasta integral"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "A",
    kcal: 124, carbs: 25, azucares: 0.8, proteinas: 5.3, grasas: 1.1, grasasSat: 0.2, fibra: 3.9, sodio: 3,
    motivo: "La pasta integral cocida merece la calificación A gracias a su excelente perfil nutricional, aportando energía de forma saludable mediante carbohidratos complejos con un contenido mínimo de grasas y sodio. Destaca especialmente por su aporte de fibra (3.9 g por 100 g) y proteínas, nutrientes esenciales para la salud digestiva y la regulación del tránsito intestinal. Además, se ha demostrado científicamente que el consumo de pasta integral ayuda a reducir el apetito de manera aguda [4]. Todo esto la convierte en una opción idónea, altamente saciante y nutritiva para incorporar de forma habitual en nuestra dieta.",
    estudios: [
      {
        "pmid": "37628038",
        "titulo": "Algae Incorporation and Nutritional Improvement: The Case of a Whole-Wheat Pasta.",
        "revista": "Foods (Basel, Switzerland)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37628038/"
      },
      {
        "pmid": "31162597",
        "titulo": "Glucose- and Lipid-Related Biomarkers Are Affected in Healthy Obese or Hyperglycemic Adults Consuming a Whole-Grain Pasta Enriched in Prebiotics and Probiotics: A 12-Week Randomized Controlled Trial.",
        "revista": "The Journal of nutrition",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31162597/"
      },
      {
        "pmid": "30888310",
        "titulo": "Ingredient bundles and recipe tastings in food pantries: a pilot study to increase the selection of healthy foods.",
        "revista": "Public health nutrition",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30888310/"
      },
      {
        "pmid": "26863235",
        "titulo": "Whole-grain pasta reduces appetite and meal-induced thermogenesis acutely: a pilot study.",
        "revista": "Applied physiology, nutrition, and metabolism = Physiologie appliquee, nutrition et metabolisme",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26863235/"
      }
    ],
    sustitutos: []
  },
  {
    id: "azucar",
    nombre: "Azúcar blanco",
    aliases: ["azucar blanco", "azucar", "azucar de mesa"],
    categorias: ["Dulces"],
    emoji: "🍬",
    rating: "E",
    kcal: 387, carbs: 100, azucares: 100, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 0,
    motivo: "El azúcar blanco recibe la calificación E debido a que está compuesto en su totalidad por hidratos de carbono simples, aportando una alta densidad energética (387 kcal por 100 g) sin ningún valor nutricional añadido como fibra, proteínas o grasas. Su consumo excesivo favorece el desarrollo de procesos inflamatorios sistémicos [2] y está fuertemente vinculado con el aumento de patologías cardiovasculares, obesidad y diabetes [3]. Además, la ingesta elevada de azúcares se asocia directamente con el desarrollo de hígado graso no alcohólico [4]. Por estas razones, y considerando también el impacto de los azúcares añadidos en el desarrollo de la obesidad y otras afecciones crónicas [1], se recomienda evitar o reducir drásticamente su consumo.",
    estudios: [
      {
        "pmid": "35064240",
        "titulo": "The role of sugar-sweetened beverages in the global epidemics of obesity and chronic diseases.",
        "revista": "Nature reviews. Endocrinology",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35064240/"
      },
      {
        "pmid": "36119103",
        "titulo": "Excessive intake of sugar: An accomplice of inflammation.",
        "revista": "Frontiers in immunology",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36119103/"
      },
      {
        "pmid": "26746178",
        "titulo": "Dietary and Policy Priorities for Cardiovascular Disease, Diabetes, and Obesity: A Comprehensive Review.",
        "revista": "Circulation",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26746178/"
      },
      {
        "pmid": "29408694",
        "titulo": "Fructose and sugar: A major mediator of non-alcoholic fatty liver disease.",
        "revista": "Journal of hepatology",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29408694/"
      }
    ],
    sustitutos: [
      {
        nombre: "Eritritol o estevia",
        emoji: "🌿", mejor: true,
        kcal: 0, carbs: 0, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 0,
        porque: "Endulzan sin aportar calorías ni elevar la glucemia. La estevia es de origen vegetal y el eritritol se tolera muy bien en dosis normales."
      },
      {
        nombre: "Miel cruda (con moderación)",
        emoji: "🍯", mejor: false,
        kcal: 304, carbs: 82, azucares: 82, proteinas: 0.3, grasas: 0, grasasSat: 0, fibra: 0.2, sodio: 4,
        porque: "Sigue siendo azúcar, pero aporta pequeñas cantidades de antioxidantes y enzimas. Úsala en menor cantidad que el azúcar por ser más dulce."
      }
    ]
  },
  {
    id: "miel",
    nombre: "Miel",
    aliases: ["miel"],
    categorias: ["Dulces"],
    emoji: "🍯",
    rating: "C",
    kcal: 304, carbs: 82, azucares: 82, proteinas: 0.3, grasas: 0, grasasSat: 0, fibra: 0.2, sodio: 4,
    motivo: "La miel es, sobre todo, azúcar (82 g por 100 g, principalmente fructosa y glucosa), con pequeñas cantidades de polifenoles, enzimas y minerales [1]. Cuenta como azúcar libre, igual que el azúcar de mesa, así que conviene limitarla. En niños mayores de un año, una cucharadita probablemente alivia algo la tos aguda más que no tratarla [2], pero nunca debe darse a menores de 12 meses, por el riesgo de botulismo del lactante [3]. La calificamos C: un endulzante con algo más que el azúcar, pero endulzante al fin y al cabo.",
    estudios: [
      {
        "pmid": "19155427",
        "titulo": "Honey for nutrition and health: a review.",
        "revista": "Journal of the American College of Nutrition",
        "anio": "2008",
        "url": "https://pubmed.ncbi.nlm.nih.gov/19155427/"
      },
      {
        "pmid": "29633783",
        "titulo": "Honey for acute cough in children.",
        "revista": "The Cochrane database of systematic reviews",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29633783/"
      },
      {
        "pmid": "25882077",
        "titulo": "Infant botulism: review and clinical update.",
        "revista": "Pediatric neurology",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25882077/"
      }
    ],
    sustitutos: [
      {
        nombre: "Fruta fresca entera",
        emoji: "🍎", mejor: true,
        kcal: 52, carbs: 14, azucares: 10, proteinas: 0.3, grasas: 0.2, grasasSat: 0, fibra: 2.4, sodio: 1,
        porque: "El azúcar de la fruta va acompañado de fibra y agua, lo que ralentiza su absorción y aumenta la saciedad."
      }
    ]
  },
  {
    id: "leche_entera",
    nombre: "Leche entera",
    aliases: ["leche entera", "leche"],
    categorias: ["Lácteos"],
    emoji: "🥛",
    rating: "C",
    kcal: 61, carbs: 4.8, azucares: 4.8, proteinas: 3.2, grasas: 3.3, grasasSat: 1.9, fibra: 0, sodio: 44,
    motivo: "La leche entera aporta proteína de calidad (3,2 g por 100 ml), calcio, yodo y vitamina B12, con 3,3 g de grasa, de la que más de la mitad es saturada. La investigación reciente indica que los lácteos enteros tienen una relación neutra o incluso favorable con la salud cardiometabólica [1] y que la leche, el yogur y el queso no se asocian a más riesgo cardiovascular, sean enteros o desnatados [2]. Aun así, reducir la grasa saturada del conjunto de la dieta disminuye los eventos cardiovasculares [3], y la entera tiene casi el doble de calorías que la desnatada. La calificamos C: si tomas mucha leche cada día, la semidesnatada o la desnatada ajustan mejor la grasa y las calorías.",
    estudios: [
      {
        "pmid": "31904812",
        "titulo": "Potential Cardiometabolic Health Benefits of Full-Fat Dairy: The Evidence Base.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31904812/"
      },
      {
        "pmid": "40088974",
        "titulo": "Regular-fat and low-fat dairy foods and cardiovascular diseases: perspectives for future dietary recommendations.",
        "revista": "The American journal of clinical nutrition",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40088974/"
      },
      {
        "pmid": "32428300",
        "titulo": "Reduction in saturated fat intake for cardiovascular disease.",
        "revista": "The Cochrane database of systematic reviews",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32428300/"
      }
    ],
    sustitutos: [
      {
        nombre: "Leche desnatada / semidesnatada",
        emoji: "🥛", mejor: true,
        kcal: 34, carbs: 5, azucares: 5, proteinas: 3.4, grasas: 0.1, grasasSat: 0.1, fibra: 0, sodio: 42,
        porque: "Mantiene casi toda la proteína y el calcio con una fracción de la grasa saturada."
      },
      {
        nombre: "Bebida de almendra sin azúcar",
        emoji: "🌰", mejor: false,
        kcal: 13, carbs: 0.3, azucares: 0.1, proteinas: 0.4, grasas: 1.1, grasasSat: 0.1, fibra: 0.3, sodio: 40,
        porque: "Muy baja en calorías; útil si buscas reducir lácteos, aunque aporta mucha menos proteína, así que compénsala en otra comida."
      }
    ]
  },
  {
    id: "leche_desnatada",
    nombre: "Leche desnatada",
    aliases: ["leche desnatada"],
    categorias: ["Lácteos"],
    emoji: "🥛",
    rating: "A",
    kcal: 34, carbs: 5, azucares: 5, proteinas: 3.4, grasas: 0.1, grasasSat: 0.1, fibra: 0, sodio: 42,
    motivo: "La leche desnatada conserva la proteína (3,4 g por 100 ml), el calcio y el potasio de la leche, con casi nada de grasa y solo 34 kcal por 100 ml: un vaso aporta unos 7 g de proteína. Las guías la han recomendado por tener menos grasa saturada, aunque la evidencia más reciente indica que la leche, el yogur y el queso tienen una relación neutra con el riesgo cardiovascular, sean desnatados o enteros [1]. Lo calificamos A: una forma sencilla de tomar lácteos con pocas calorías, sin que haga falta descartar la leche entera si la prefieres.",
    estudios: [
      {
        "pmid": "40088974",
        "titulo": "Regular-fat and low-fat dairy foods and cardiovascular diseases: perspectives for future dietary recommendations.",
        "revista": "The American journal of clinical nutrition",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40088974/"
      }
    ],
    sustitutos: []
  },
  {
    id: "yogur_azucarado",
    nombre: "Yogur de sabores azucarado",
    aliases: ["yogur azucarado", "yogur de sabores", "yogur de fresa", "yogur azucarado con frutas"],
    categorias: ["Lácteos"],
    emoji: "🍮",
    rating: "D",
    kcal: 105, carbs: 17, azucares: 16, proteinas: 3.5, grasas: 3, grasasSat: 2, fibra: 0, sodio: 55,
    motivo: "Un yogur de sabores azucarado parte de la misma base que el natural, con los beneficios que se han descrito para el yogur [1], pero lleva 16 g de azúcares por 100 g, de los que unos 11 g son añadidos: en un envase de 125 g, unas 3-4 cucharaditas de azúcar añadido. Reducir los azúcares libres ayuda a controlar el peso, y aumentarlos lo hace subir [2]; la OMS recomienda que no pasen del 10 % de las calorías diarias. Lo calificamos D: mejor un yogur natural con fruta troceada.",
    estudios: [
      {
        "pmid": "32447398",
        "titulo": "Yogurt, cultured fermented milk, and health: a systematic review.",
        "revista": "Nutrition reviews",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32447398/"
      },
      {
        "pmid": "23321486",
        "titulo": "Dietary sugars and body weight: systematic review and meta-analyses of randomised controlled trials and cohort studies.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2012",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23321486/"
      }
    ],
    sustitutos: [
      {
        nombre: "Yogur natural sin azúcar + fruta",
        emoji: "🍓", mejor: true,
        // Valores del yogur natural (yogur_natural) por 100 g; la fruta va aparte.
        kcal: 61, carbs: 4.7, azucares: 4.7, proteinas: 3.5, grasas: 3.3, grasasSat: 2.1, fibra: 0, sodio: 46,
        porque: "La misma proteína con menos de un tercio del azúcar (4,7 g frente a 16 g), y ese azúcar es solo la lactosa de la leche, no azúcar añadido. Añade fruta fresca troceada para conseguir dulzor natural y fibra; si eliges yogur griego o skyr natural, además ganas proteína."
      }
    ]
  },
  {
    id: "yogur_natural",
    nombre: "Yogur natural sin azúcar",
    aliases: ["yogur natural", "yogur natural sin azucar"],
    categorias: ["Lácteos"],
    emoji: "🥣",
    rating: "A",
    kcal: 61, carbs: 4.7, azucares: 4.7, proteinas: 3.5, grasas: 3.3, grasasSat: 2.1, fibra: 0, sodio: 46,
    motivo: "El yogur natural sin azúcar aporta proteína, calcio y las bacterias vivas del fermento, con muy poco azúcar (el propio de la leche). Una revisión sistemática de 108 estudios asocia el yogur y las leches fermentadas con mejor digestión de la lactosa y, de forma consistente, con menos riesgo de diabetes tipo 2 y de cáncer colorrectal y mejor mantenimiento del peso y salud cardiovascular, ósea y digestiva [1]. Las bacterias de la fermentación son una de sus diferencias con la leche [2]. Lo calificamos A, siempre natural: para endulzarlo, mejor fruta troceada o canela que azúcar.",
    estudios: [
      {
        "pmid": "32447398",
        "titulo": "Yogurt, cultured fermented milk, and health: a systematic review.",
        "revista": "Nutrition reviews",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32447398/"
      },
      {
        "pmid": "30452699",
        "titulo": "Yogurt and other fermented foods as sources of health-promoting bacteria.",
        "revista": "Nutrition reviews",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30452699/"
      }
    ],
    sustitutos: []
  },
  {
    id: "queso_curado",
    nombre: "Queso curado",
    aliases: ["queso curado", "queso manchego curado"],
    categorias: ["Lácteos"],
    emoji: "🧀",
    rating: "C",
    kcal: 400, carbs: 1.3, azucares: 0.5, proteinas: 25, grasas: 33, grasasSat: 21, fibra: 0, sodio: 700,
    motivo: "El queso curado concentra proteína (25 g por 100 g) y calcio, pero también grasa saturada (21 g) y sal (700 mg de sodio). En los estudios de cohortes, el consumo de queso se asocia con una mortalidad y una enfermedad cardiovascular algo menores [1], aunque es una relación observacional y de efecto pequeño. Su sal sí es un motivo claro para moderarlo: reducir la sal baja la tensión arterial [2]. Lo calificamos C: un par de cuñas finas caben en una dieta saludable, pero no en grandes cantidades a diario.",
    estudios: [
      {
        "pmid": "37328108",
        "titulo": "Cheese consumption and multiple health outcomes: an umbrella review and updated meta-analysis of prospective studies.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37328108/"
      },
      {
        "pmid": "23558162",
        "titulo": "Effect of longer term modest salt reduction on blood pressure: Cochrane systematic review and meta-analysis of randomised trials.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2013",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23558162/"
      }
    ],
    sustitutos: [
      {
        nombre: "Queso fresco batido 0%",
        emoji: "🧀", mejor: true,
        kcal: 60, carbs: 3.5, azucares: 3.5, proteinas: 8, grasas: 0.2, grasasSat: 0.1, fibra: 0, sodio: 300,
        porque: "Gran reducción de grasa saturada y sodio manteniendo un buen aporte de proteína, ideal para el día a día."
      }
    ]
  },
  {
    id: "queso_fresco",
    nombre: "Queso fresco batido 0%",
    aliases: ["queso fresco", "queso fresco batido"],
    categorias: ["Lácteos"],
    emoji: "🧀",
    rating: "B",
    kcal: 60, carbs: 3.5, azucares: 3.5, proteinas: 8, grasas: 0.2, grasasSat: 0.1, fibra: 0, sodio: 300,
    motivo: "Alto en proteína (8 g por 100 g) y casi sin grasa, una buena opción habitual. Lo calificamos B y no A por el sodio: unos 300 mg por 100 g, bastante para un lácteo fresco, y reducir el sodio es una de las medidas mejor respaldadas para la salud cardiovascular [1]. Mejor elegir versiones bajas en sal.",
    estudios: [
      {
        "pmid": "40613399",
        "titulo": "Lowering Sodium Intake: Reduction and Substitution for Cardiovascular Health.",
        "revista": "International journal for vitamin and nutrition research",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40613399/"
      }
    ],
    sustitutos: []
  },
  {
    id: "nata_cocinar",
    nombre: "Nata para cocinar",
    aliases: ["nata para cocinar", "nata"],
    categorias: ["Lácteos"],
    emoji: "🍦",
    rating: "D",
    kcal: 340, carbs: 3, azucares: 3, proteinas: 2.2, grasas: 35, grasasSat: 22, fibra: 0, sodio: 43,
    motivo: "La nata para cocinar tiene unas 340 kcal por 100 g y 35 g de grasa, de la que 22 g es saturada; usada en salsas y cremas, añade muchas calorías sin apenas otros nutrientes. Reducir la grasa saturada de la dieta y sustituirla por grasas insaturadas disminuye los eventos cardiovasculares [1]. La calificamos D: para dar cremosidad, mejor yogur natural, queso fresco batido, bebida de soja o un buen chorro de aceite de oliva.",
    estudios: [
      {
        "pmid": "32428300",
        "titulo": "Reduction in saturated fat intake for cardiovascular disease.",
        "revista": "The Cochrane database of systematic reviews",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32428300/"
      }
    ],
    sustitutos: [
      {
        nombre: "Yogur griego natural o leche evaporada desnatada",
        emoji: "🥛", mejor: true,
        kcal: 65, carbs: 4, azucares: 4, proteinas: 6, grasas: 2, grasasSat: 1.2, fibra: 0, sodio: 50,
        porque: "Aporta cremosidad a salsas y guisos con una fracción de las grasas saturadas de la nata."
      }
    ]
  },
  {
    id: "mayonesa",
    nombre: "Mayonesa",
    aliases: ["mayonesa"],
    categorias: ["Salsas"],
    emoji: "🥫",
    rating: "D",
    kcal: 680, carbs: 1, azucares: 1, proteinas: 1, grasas: 75, grasasSat: 11, fibra: 0, sodio: 550,
    motivo: "La mayonesa es una emulsión de aceite, huevo y vinagre o limón: 680 kcal por 100 g, casi todo grasa. Si se hace con aceites ricos en grasas insaturadas, como el de oliva o el de girasol, el tipo de grasa es mejor que el de las grasas saturadas [1], pero eso no compensa la cantidad: una cucharada sopera ronda las 100 kcal, y se sirve con generosidad. La calificamos D: casera con aceite de oliva y en poca cantidad, mejor; para aliñar a diario, un chorrito de AOVE o una salsa de yogur natural con limón y hierbas.",
    estudios: [
      {
        "pmid": "39053603",
        "titulo": "Health Effects of Various Edible Vegetable Oil: An Umbrella Review.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39053603/"
      }
    ],
    sustitutos: [
      {
        nombre: "Yogur griego + mostaza + AOVE",
        emoji: "🥗", mejor: true,
        kcal: 90, carbs: 3, azucares: 2, proteinas: 6, grasas: 5, grasasSat: 1, fibra: 0, sodio: 200,
        porque: "Textura cremosa similar con muchísimas menos calorías y grasa, aportando además algo de proteína."
      }
    ]
  },
  {
    id: "refresco",
    nombre: "Refresco azucarado",
    aliases: ["refresco", "refresco azucarado", "coca cola", "cola", "gaseosa azucarada"],
    categorias: ["Bebidas"],
    emoji: "🥤",
    rating: "E",
    kcal: 42, carbs: 10.6, azucares: 10.6, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 5,
    motivo: "Azúcar líquido de absorción muy rápida sin ningún nutriente adicional; principal fuente de azúcar añadido en muchas dietas. En los metaanálisis de estudios prospectivos, por cada 250 ml al día aumenta el riesgo un 19 % de diabetes tipo 2, un 12 % de obesidad, un 10 % de hipertensión y un 4 % de mortalidad total [1]; y por cada ración diaria, un 8 % el de enfermedad cardiovascular y el de mortalidad cardiovascular [2]. Por eso lo calificamos E: lo recomendable es no tomarlo de forma habitual.",
    estudios: [
      {
        "pmid": "32529512",
        "titulo": "Sugar and artificially sweetened beverages and risk of obesity, type 2 diabetes mellitus, hypertension, and all-cause mortality: a dose-response meta-analysis of prospective cohort studies.",
        "revista": "European journal of epidemiology",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32529512/"
      },
      {
        "pmid": "32696948",
        "titulo": "Intake of Sugar-Sweetened and Low-Calorie Sweetened Beverages and Risk of Cardiovascular Disease: A Meta-Analysis and Systematic Review.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32696948/"
      }
    ],
    sustitutos: [
      {
        nombre: "Agua con gas + limón / infusión fría",
        emoji: "💧", mejor: true,
        kcal: 1, carbs: 0.2, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 5,
        porque: "Mantiene la sensación refrescante y con burbujas sin aportar azúcar ni calorías."
      }
    ]
  },
  {
    id: "zumo_envasado",
    nombre: "Zumo de fruta envasado",
    // Las formas "zumo de naranja de brick/bote/cartón…" son más largas que "zumo de naranja" (el natural),
    // así que se detectan antes y no se confunden con el recién exprimido.
    aliases: ["zumo envasado", "zumos envasados", "zumo de naranja envasado", "zumo de naranja de brick", "zumo de naranja de bote",
      "zumo de naranja de cartón", "zumo de naranja de tetrabrik", "zumo de naranja industrial", "zumo de naranja de supermercado",
      "zumo de brick", "zumo de bote", "zumo de cartón", "zumo de tetrabrik", "zumo de fruta", "zumo"],
    categorias: ["Bebidas"],
    emoji: "🧃",
    rating: "D",
    kcal: 45, carbs: 10.4, azucares: 9.8, proteinas: 0.5, grasas: 0.1, grasasSat: 0, fibra: 0.2, sodio: 5,
    motivo: "El zumo envasado, aunque sea 100 % fruta, ha perdido casi toda la fibra: su azúcar (unos 20 g en un vaso) se toma rápido, un vaso equivale a varias piezas de fruta y sacia mucho menos que comerlas. En grandes cohortes, tomar zumo de fruta se asoció con un ligero aumento del riesgo de diabetes tipo 2 [1], y en niños se relaciona con caries y con un pequeño aumento de peso [2]. Si además lleva azúcar añadido o es un néctar, se parece todavía más a un refresco. Lo calificamos D: mejor la fruta entera y, para beber, agua.",
    estudios: [
      {
        "pmid": "26199070",
        "titulo": "Consumption of sugar sweetened beverages, artificially sweetened beverages, and fruit juice and incidence of type 2 diabetes: systematic review, meta-analysis, and estimation of population attributable fraction.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26199070/"
      },
      {
        "pmid": "29659683",
        "titulo": "Review of 100% Fruit Juice and Chronic Health Conditions: Implications for Sugar-Sweetened Beverage Policy.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29659683/"
      }
    ],
    sustitutos: [
      {
        nombre: "Fruta entera (por ejemplo naranja)",
        emoji: "🍊", mejor: true,
        kcal: 47, carbs: 12, azucares: 9, proteinas: 0.9, grasas: 0.1, grasasSat: 0, fibra: 2.4, sodio: 0,
        porque: "Misma fruta pero con la fibra intacta: sacia más y modera el pico de glucosa en sangre."
      }
    ]
  },
  {
    id: "patatas_fritas",
    nombre: "Patatas fritas (chips de bolsa)",
    aliases: ["patatas fritas", "papas fritas", "chips", "patatas chips"],
    categorias: ["Snacks"],
    emoji: "🍟",
    rating: "E",
    kcal: 536, carbs: 53, azucares: 0.5, proteinas: 7, grasas: 34, grasasSat: 15, fibra: 4.4, sodio: 700,
    motivo: "Las patatas fritas de bolsa son patata frita en aceite y salada: 536 kcal y 700 mg de sodio por 100 g, y es muy fácil acabarse la bolsa. Los estudios no encuentran pruebas convincentes contra la patata en sí, pero sí relacionan de forma repetida las patatas fritas con más obesidad y diabetes tipo 2 [1], y un consumo alto de patata en general con más diabetes [2]. Además, reducir la sal baja la tensión arterial [3]. Las calificamos E: mejor para ocasiones contadas; para picar, frutos secos naturales, palomitas caseras o bastones de verdura.",
    estudios: [
      {
        "pmid": "27413134",
        "titulo": "Potatoes and risk of obesity, type 2 diabetes, and cardiovascular disease in apparently healthy adults: a systematic review of clinical intervention and observational studies.",
        "revista": "The American journal of clinical nutrition",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27413134/"
      },
      {
        "pmid": "30144898",
        "titulo": "Potato consumption and risk of type 2 diabetes: A dose-response meta-analysis of cohort studies.",
        "revista": "Clinical nutrition ESPEN",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30144898/"
      },
      {
        "pmid": "23558162",
        "titulo": "Effect of longer term modest salt reduction on blood pressure: Cochrane systematic review and meta-analysis of randomised trials.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2013",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23558162/"
      }
    ],
    sustitutos: [
      {
        nombre: "Patata al horno con piel",
        emoji: "🥔", mejor: true,
        kcal: 93, carbs: 21, azucares: 1, proteinas: 2.1, grasas: 0.1, grasasSat: 0, fibra: 2.2, sodio: 6,
        porque: "Misma base (patata) pero sin fritura: una fracción de las calorías y la grasa, conservando la fibra de la piel."
      }
    ]
  },
  {
    id: "embutido",
    nombre: "Embutido curado (chorizo/salchichón)",
    aliases: ["chorizo", "salchichon", "embutido", "salami"],
    categorias: ["Cárnicos"],
    emoji: "🌭",
    rating: "E",
    kcal: 455, carbs: 2, azucares: 0.5, proteinas: 24, grasas: 38, grasasSat: 14, fibra: 0, sodio: 1200,
    motivo: "Carne procesada rica en grasas saturadas y sodio. La IARC (OMS) clasifica la carne procesada como carcinógena para las personas (grupo 1): hay evidencia suficiente de que causa cáncer colorrectal [1]. En los metaanálisis, un consumo alto se asocia con un 18 % más de cáncer colorrectal, un 21 % más de colon, un 22 % más de recto y un 12 % más de pulmón [2]. El riesgo aumenta con la cantidad y no se conoce un nivel de consumo sin riesgo. Por eso lo calificamos E: lo recomendable es no incluirlo en la alimentación habitual.",
    estudios: [
      {
        "pmid": "26514947",
        "titulo": "Carcinogenicity of consumption of red and processed meat.",
        "revista": "The Lancet. Oncology",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26514947/"
      },
      {
        "pmid": "34455534",
        "titulo": "Consumption of red meat and processed meat and cancer incidence: a systematic review and meta-analysis of prospective studies.",
        "revista": "European journal of epidemiology",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34455534/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pechuga de pavo o pollo a la plancha",
        emoji: "🍗", mejor: true,
        kcal: 135, carbs: 0, azucares: 0, proteinas: 29, grasas: 3, grasasSat: 1, fibra: 0, sodio: 70,
        porque: "Mismo aporte de proteína con muchísima menos grasa saturada y sodio."
      }
    ]
  },
  {
    id: "bacon",
    nombre: "Bacon / panceta",
    aliases: ["bacon", "panceta", "beicon"],
    categorias: ["Cárnicos"],
    emoji: "🥓",
    rating: "E",
    kcal: 541, carbs: 1.4, azucares: 0, proteinas: 37, grasas: 42, grasasSat: 14, fibra: 0, sodio: 1700,
    motivo: "Muy alto en grasas saturadas (14 g por 100 g) y en sodio (1.700 mg por 100 g), además de ser carne procesada. La IARC (OMS) clasifica la carne procesada como carcinógena para las personas (grupo 1): hay evidencia suficiente de que causa cáncer colorrectal [1]. En los metaanálisis, un consumo alto se asocia con un 18 % más de cáncer colorrectal, un 21 % más de colon, un 22 % más de recto y un 12 % más de pulmón [2]. El riesgo aumenta con la cantidad y no se conoce un nivel de consumo sin riesgo. Por eso lo calificamos E: lo recomendable es no incluirlo en la alimentación habitual.",
    estudios: [
      {
        "pmid": "26514947",
        "titulo": "Carcinogenicity of consumption of red and processed meat.",
        "revista": "The Lancet. Oncology",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26514947/"
      },
      {
        "pmid": "34455534",
        "titulo": "Consumption of red meat and processed meat and cancer incidence: a systematic review and meta-analysis of prospective studies.",
        "revista": "European journal of epidemiology",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34455534/"
      }
    ],
    sustitutos: [
      {
        nombre: "Jamón cocido bajo en sal o salmón ahumado (ración moderada)",
        emoji: "🍖", mejor: true,
        kcal: 145, carbs: 1.5, azucares: 0.5, proteinas: 21, grasas: 6, grasasSat: 2, fibra: 0, sodio: 650,
        porque: "Aporta el sabor ahumado/salado que se busca con bastante menos grasa saturada y sodio."
      }
    ]
  },
  {
    id: "jamon_serrano",
    nombre: "Jamón serrano",
    aliases: ["jamon serrano", "jamon curado"],
    categorias: ["Cárnicos", "Proteínas"],
    emoji: "🍖",
    rating: "E",
    kcal: 241, carbs: 0.4, azucares: 0, proteinas: 30, grasas: 14, grasasSat: 5, fibra: 0, sodio: 2200,
    motivo: "Buena fuente de proteína y grasa mayoritariamente insaturada (sobre todo el ibérico), pero es un curado, es decir, carne procesada, y muy rico en sodio (en torno a 2.200 mg por 100 g). La IARC (OMS) clasifica la carne procesada como carcinógena para las personas (grupo 1): hay evidencia suficiente de que causa cáncer colorrectal [1]. En los metaanálisis, un consumo alto se asocia con un 18 % más de cáncer colorrectal, un 21 % más de colon, un 22 % más de recto y un 12 % más de pulmón [2]. El riesgo aumenta con la cantidad y no se conoce un nivel de consumo sin riesgo. Por eso lo calificamos E: lo recomendable es no incluirlo en la alimentación habitual.",
    estudios: [
      {
        "pmid": "26514947",
        "titulo": "Carcinogenicity of consumption of red and processed meat.",
        "revista": "The Lancet. Oncology",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26514947/"
      },
      {
        "pmid": "34455534",
        "titulo": "Consumption of red meat and processed meat and cancer incidence: a systematic review and meta-analysis of prospective studies.",
        "revista": "European journal of epidemiology",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34455534/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pechuga de pollo",
        emoji: "🍗", mejor: true,
        kcal: 165, carbs: 0, azucares: 0, proteinas: 31, grasas: 3.6, grasasSat: 1, fibra: 0, sodio: 74,
        porque: "Carne blanca magra, fresca y sin curar: sin el sodio ni los nitritos de los embutidos."
      }
    ]
  },
  {
    id: "huevo",
    nombre: "Huevo",
    aliases: ["huevo", "huevos"],
    categorias: ["Proteínas"],
    emoji: "🥚",
    rating: "B",
    kcal: 155, carbs: 1.1, azucares: 1.1, proteinas: 13, grasas: 11, grasasSat: 3.3, fibra: 0, sodio: 124,
    motivo: "El huevo aporta proteína de alto valor biológico (unos 8 g en un huevo de 60 g), vitaminas B12 y D, colina y luteína. Su colesterol preocupó durante años, pero en tres grandes cohortes y en un metaanálisis con 1,7 millones de personas, comer hasta un huevo al día no se asoció con más enfermedad cardiovascular [1]. Un metaanálisis anterior sí apuntó a una posible relación con más diabetes tipo 2 y, en quienes ya tienen diabetes, con más riesgo cardiovascular [2]. Por eso lo calificamos B: una buena opción dentro de una dieta variada, mejor cocido, a la plancha o en tortilla con poco aceite, y con más moderación si tienes diabetes.",
    estudios: [
      {
        "pmid": "32132002",
        "titulo": "Egg consumption and risk of cardiovascular disease: three large prospective US cohort studies, systematic review, and updated meta-analysis.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32132002/"
      },
      {
        "pmid": "23676423",
        "titulo": "Egg consumption in relation to risk of cardiovascular disease and diabetes: a systematic review and meta-analysis.",
        "revista": "The American journal of clinical nutrition",
        "anio": "2013",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23676423/"
      }
    ],
    sustitutos: []
  },
  {
    id: "chocolate_leche",
    nombre: "Chocolate con leche",
    aliases: ["chocolate con leche", "chocolate"],
    categorias: ["Dulces"],
    emoji: "🍫",
    rating: "D",
    kcal: 535, carbs: 59, azucares: 51, proteinas: 7.6, grasas: 30, grasasSat: 18, fibra: 3.4, sodio: 79,
    motivo: "El chocolate con leche tiene mucho menos cacao que el negro y mucho más azúcar: más de la mitad de su peso (51 g por 100 g). Los efectos favorables del chocolate que se han visto en ensayos, en la función vascular y la tensión arterial, se deben a los flavanoles del cacao [1], que aquí están muy diluidos, mientras que tomar más azúcares libres se asocia con ganar peso [2]. Lo calificamos D: si te apetece chocolate, una onza de negro de 70-85 % satisface con menos cantidad y menos azúcar.",
    estudios: [
      {
        "pmid": "22301923",
        "titulo": "Effects of chocolate, cocoa, and flavan-3-ols on cardiovascular health: a systematic review and meta-analysis of randomized trials.",
        "revista": "The American journal of clinical nutrition",
        "anio": "2012",
        "url": "https://pubmed.ncbi.nlm.nih.gov/22301923/"
      },
      {
        "pmid": "23321486",
        "titulo": "Dietary sugars and body weight: systematic review and meta-analyses of randomised controlled trials and cohort studies.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2012",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23321486/"
      }
    ],
    sustitutos: [
      {
        nombre: "Chocolate negro ≥ 85% cacao",
        emoji: "🍫", mejor: true,
        kcal: 598, carbs: 22, azucares: 7, proteinas: 8, grasas: 43, grasasSat: 25, fibra: 11, sodio: 20,
        porque: "Mucho menos azúcar y más fibra y antioxidantes (flavonoides). Es igual de calórico, así que la clave es comer una porción pequeña (1-2 onzas)."
      }
    ]
  },
  {
    id: "chocolate_negro",
    nombre: "Chocolate negro ≥ 85%",
    aliases: ["chocolate negro", "chocolate 85", "chocolate amargo"],
    categorias: ["Dulces"],
    emoji: "🍫",
    rating: "B",
    kcal: 598, carbs: 22, azucares: 7, proteinas: 8, grasas: 43, grasasSat: 25, fibra: 11, sodio: 20,
    motivo: "El chocolate negro con 85 % de cacao o más tiene poco azúcar (7 g por 100 g) y mucho cacao, que es lo que aporta fibra, magnesio y flavanoles. En ensayos clínicos, el chocolate y el cacao ricos en flavanoles mejoraron la función de los vasos sanguíneos y la sensibilidad a la insulina y bajaron ligeramente la tensión arterial [1][2]. Pero es muy calórico (598 kcal por 100 g) y con mucha grasa saturada de la manteca de cacao, así que la ración sensata son 1-2 onzas. Lo calificamos B: un buen sustituto de otros dulces, en poca cantidad.",
    estudios: [
      {
        "pmid": "22301923",
        "titulo": "Effects of chocolate, cocoa, and flavan-3-ols on cardiovascular health: a systematic review and meta-analysis of randomized trials.",
        "revista": "The American journal of clinical nutrition",
        "anio": "2012",
        "url": "https://pubmed.ncbi.nlm.nih.gov/22301923/"
      },
      {
        "pmid": "19289648",
        "titulo": "Cocoa and cardiovascular health.",
        "revista": "Circulation",
        "anio": "2009",
        "url": "https://pubmed.ncbi.nlm.nih.gov/19289648/"
      }
    ],
    sustitutos: []
  },
  {
    id: "galletas",
    nombre: "Galletas tipo María / rellenas",
    aliases: ["galletas", "galletas maria", "galletas rellenas"],
    categorias: ["Dulces"],
    emoji: "🍪",
    rating: "D",
    kcal: 480, carbs: 65, azucares: 25, proteinas: 6.5, grasas: 20, grasasSat: 9, fibra: 2, sodio: 400,
    motivo: "Las galletas tipo María o rellenas combinan harina refinada, azúcar (25 g por 100 g) y grasas, a menudo de palma, con unas 480 kcal por 100 g y poca fibra: cuatro galletas apenas sacian. Son ultraprocesados: su consumo elevado se asocia con más diabetes tipo 2, mortalidad cardiovascular y trastornos mentales comunes [1], y con más sobrepeso y obesidad [2]. Las calificamos D: si las tomas, que sea de forma ocasional; para desayunar o merendar, mejor pan integral, fruta, yogur natural o un puñado de frutos secos.",
    estudios: [
      {
        "pmid": "38418082",
        "titulo": "Ultra-processed food exposure and adverse health outcomes: umbrella review of epidemiological meta-analyses.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38418082/"
      },
      {
        "pmid": "32796919",
        "titulo": "Ultra-processed food and the risk of overweight and obesity: a systematic review and meta-analysis of observational studies.",
        "revista": "International journal of obesity (2005)",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32796919/"
      }
    ],
    sustitutos: [
      {
        nombre: "Avena + fruta + un poco de canela",
        emoji: "🥣", mejor: true,
        kcal: 200, carbs: 34, azucares: 8, proteinas: 6, grasas: 4, grasasSat: 0.6, fibra: 5, sodio: 5,
        porque: "Mucha más fibra y menos azúcar añadido, con un efecto saciante muy superior."
      }
    ]
  },
  {
    id: "cereales_azucarados",
    nombre: "Cereales de desayuno azucarados",
    aliases: ["cereales azucarados", "cereales de desayuno", "cereales infantiles"],
    categorias: ["Cereales"],
    emoji: "🥣",
    rating: "E",
    kcal: 380, carbs: 84, azucares: 37, proteinas: 6, grasas: 3, grasasSat: 1, fibra: 3, sodio: 500,
    motivo: "Muchos cereales de desayuno de chocolate, miel o «para niños» llevan más de un 30 % de azúcar (37 g por 100 g en nuestra ficha) y poca fibra, aunque el envase destaque el cereal o las vitaminas añadidas. Son ultraprocesados, y su consumo elevado se asocia con más diabetes tipo 2, mortalidad cardiovascular y otros problemas de salud [1]; además, tomar más azúcares libres se asocia con ganar peso [2]. Los calificamos E: para desayunar, mejor copos de avena, muesli sin azúcar o pan integral, que sí aportan cereal integral, cuyo consumo se asocia con menos enfermedad cardiovascular y mortalidad [3].",
    estudios: [
      {
        "pmid": "38418082",
        "titulo": "Ultra-processed food exposure and adverse health outcomes: umbrella review of epidemiological meta-analyses.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38418082/"
      },
      {
        "pmid": "23321486",
        "titulo": "Dietary sugars and body weight: systematic review and meta-analyses of randomised controlled trials and cohort studies.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2012",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23321486/"
      },
      {
        "pmid": "27301975",
        "titulo": "Whole grain consumption and risk of cardiovascular disease, cancer, and all cause and cause specific mortality: systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27301975/"
      }
    ],
    sustitutos: [
      {
        nombre: "Avena integral sin azúcar",
        emoji: "🌾", mejor: true,
        kcal: 389, carbs: 66, azucares: 0.8, proteinas: 17, grasas: 7, grasasSat: 1.2, fibra: 10, sodio: 2,
        porque: "Muchísima más fibra y proteína, sin azúcares añadidos; endulza con fruta fresca si lo necesitas."
      }
    ]
  },
  {
    id: "avena",
    nombre: "Avena integral",
    aliases: ["avena", "copos de avena", "copos de avena integrales", "avena integral", "avena integral sin azucar"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "A",
    kcal: 389, carbs: 66, azucares: 0.8, proteinas: 17, grasas: 7, grasasSat: 1.2, fibra: 10, sodio: 2,
    motivo: "La avena integral aporta fibra (10 g por 100 g), proteína vegetal (17 g) y, sobre todo, betaglucano, una fibra soluble y viscosa. Los ensayos clínicos muestran que tomar al menos 3 g de betaglucano de avena al día baja el colesterol LDL y el total [1], y también el colesterol no-HDL y la apoB, otros marcadores de riesgo cardiovascular [2]. Para llegar a esos 3 g hacen falta unos 70-80 g de copos; una ración habitual (40 g) aporta aproximadamente la mitad. Mejor en copos, gachas o tortitas caseras sin azúcar que en galletas o barritas «de avena» con azúcar añadido.",
    estudios: [
      {
        "pmid": "25411276",
        "titulo": "Cholesterol-lowering effects of oat β-glucan: a meta-analysis of randomized controlled trials.",
        "revista": "The American journal of clinical nutrition",
        "anio": "2014",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25411276/"
      },
      {
        "pmid": "27724985",
        "titulo": "The effect of oat β-glucan on LDL-cholesterol, non-HDL-cholesterol and apoB for CVD risk reduction: a systematic review and meta-analysis of randomised-controlled trials.",
        "revista": "The British journal of nutrition",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27724985/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ketchup",
    nombre: "Kétchup",
    aliases: ["ketchup", "catsup"],
    categorias: ["Salsas"],
    emoji: "🍅",
    rating: "D",
    kcal: 112, carbs: 27, azucares: 22, proteinas: 1.2, grasas: 0.2, grasasSat: 0, fibra: 0.4, sodio: 900,
    motivo: "El kétchup comercial lleva tomate, vinagre y mucho azúcar añadido: 22 g por 100 g, casi una cuarta parte de su peso, y 900 mg de sodio. Una cucharada no es gran cosa, pero se suma con facilidad varias veces al día. Tomar más azúcares libres se asocia con ganar peso [1], y reducir la sal baja la tensión arterial [2]. Lo calificamos D: mejor tomate triturado o una salsa de tomate casera, o un kétchup sin azúcar añadido mirando también la sal.",
    estudios: [
      {
        "pmid": "23321486",
        "titulo": "Dietary sugars and body weight: systematic review and meta-analyses of randomised controlled trials and cohort studies.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2012",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23321486/"
      },
      {
        "pmid": "23558162",
        "titulo": "Effect of longer term modest salt reduction on blood pressure: Cochrane systematic review and meta-analysis of randomised trials.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2013",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23558162/"
      }
    ],
    sustitutos: [
      {
        nombre: "Salsa de tomate casera sin azúcar añadido",
        emoji: "🍅", mejor: true,
        kcal: 32, carbs: 6, azucares: 3.9, proteinas: 1.3, grasas: 0.4, grasasSat: 0.1, fibra: 1.4, sodio: 50,
        porque: "Conserva el sabor a tomate con una fracción del azúcar y el sodio."
      }
    ]
  },
  {
    id: "crema_cacahuete_azucarada",
    nombre: "Crema de cacao y avellanas azucarada",
    aliases: ["nutella", "crema de cacao", "crema de cacao y avellanas"],
    categorias: ["Dulces", "Untables"],
    emoji: "🍫",
    rating: "E",
    kcal: 539, carbs: 57, azucares: 56.8, proteinas: 6, grasas: 31, grasasSat: 10.6, fibra: 3.4, sodio: 40,
    motivo: "Las cremas de cacao y avellanas comerciales tienen el azúcar como primer ingrediente (57 g por 100 g, más de la mitad del peso), seguido de aceite, a menudo de palma, y poco cacao y avellana. El aceite de palma, rico en grasa saturada, sube el colesterol LDL frente a otros aceites vegetales [1], y tomar más azúcares libres se asocia con ganar peso [2]. La calificamos E: como alternativa, crema de cacahuete o de avellana 100 % natural con un poco de cacao puro.",
    estudios: [
      {
        "pmid": "25995283",
        "titulo": "Palm Oil Consumption Increases LDL Cholesterol Compared with Vegetable Oils Low in Saturated Fat in a Meta-Analysis of Clinical Trials.",
        "revista": "The Journal of nutrition",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25995283/"
      },
      {
        "pmid": "23321486",
        "titulo": "Dietary sugars and body weight: systematic review and meta-analyses of randomised controlled trials and cohort studies.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2012",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23321486/"
      }
    ],
    sustitutos: [
      {
        nombre: "Crema de cacahuete 100% natural",
        emoji: "🥜", mejor: true,
        kcal: 588, carbs: 20, azucares: 4.5, proteinas: 25, grasas: 50, grasasSat: 9, fibra: 8, sodio: 5,
        porque: "Sin azúcares añadidos ni aceite de palma, con mucha más proteína y fibra. Sigue siendo calórica: usa una cucharada, no un bote."
      }
    ]
  },
  {
    id: "frutos_secos_salados",
    nombre: "Frutos secos fritos y salados",
    aliases: ["frutos secos fritos", "frutos secos salados", "cacahuetes fritos"],
    categorias: ["Frutos Secos"],
    emoji: "🥜",
    rating: "C",
    kcal: 607, carbs: 19, azucares: 3, proteinas: 22, grasas: 52, grasasSat: 8, fibra: 6, sodio: 500,
    motivo: "Los frutos secos son de los alimentos con mejor evidencia: un puñado al día se asocia con menos enfermedad cardiovascular, cáncer y mortalidad [1]. Pero fritos y salados pierden parte de esa ventaja: la fritura añade aceite y calorías, y la sal suma sodio (500 mg por 100 g), y reducir la sal baja la tensión arterial [2]. Los calificamos C: elige frutos secos naturales o tostados sin sal; si te gustan salados, mézclalos con otros al natural.",
    estudios: [
      {
        "pmid": "27916000",
        "titulo": "Nut consumption and risk of cardiovascular disease, total cancer, all-cause and cause-specific mortality: a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "BMC medicine",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27916000/"
      },
      {
        "pmid": "23558162",
        "titulo": "Effect of longer term modest salt reduction on blood pressure: Cochrane systematic review and meta-analysis of randomised trials.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2013",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23558162/"
      }
    ],
    sustitutos: [
      {
        nombre: "Frutos secos crudos o tostados sin sal",
        emoji: "🌰", mejor: true,
        kcal: 580, carbs: 16, azucares: 4, proteinas: 21, grasas: 50, grasasSat: 5, fibra: 8, sodio: 3,
        porque: "Mismo aperitivo saciante y rico en grasas saludables, sin el exceso de sodio ni el aceite de fritura."
      }
    ]
  },
  {
    id: "helado",
    nombre: "Helado de crema",
    aliases: ["helado", "helado de crema", "helado de vainilla"],
    categorias: ["Dulces"],
    emoji: "🍨",
    rating: "D",
    kcal: 207, carbs: 24, azucares: 21, proteinas: 3.5, grasas: 11, grasasSat: 7, fibra: 0.7, sodio: 80,
    motivo: "El helado de crema combina azúcar añadido (21 g por 100 g) y grasa láctea, sobre todo saturada, con unas 207 kcal por 100 g, y la mayoría de los industriales son ultraprocesados. El consumo elevado de ultraprocesados se asocia con más mortalidad cardiovascular, diabetes tipo 2 y otros problemas de salud [1], y reducir la grasa saturada de la dieta disminuye los eventos cardiovasculares [2]. Lo calificamos D: una bola de vez en cuando no es un problema; como hábito, mejor yogur natural con fruta o un sorbete de fruta casero.",
    estudios: [
      {
        "pmid": "38418082",
        "titulo": "Ultra-processed food exposure and adverse health outcomes: umbrella review of epidemiological meta-analyses.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38418082/"
      },
      {
        "pmid": "32428300",
        "titulo": "Reduction in saturated fat intake for cardiovascular disease.",
        "revista": "The Cochrane database of systematic reviews",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32428300/"
      }
    ],
    sustitutos: [
      {
        nombre: "Yogur griego helado con fruta congelada",
        emoji: "🍧", mejor: true,
        kcal: 100, carbs: 12, azucares: 9, proteinas: 8, grasas: 2, grasasSat: 1, fibra: 1.5, sodio: 40,
        porque: "Textura cremosa similar, con más proteína y menos grasa saturada y azúcar."
      }
    ]
  },
  {
    id: "harina_blanca",
    nombre: "Harina de trigo blanca",
    aliases: ["harina blanca", "harina de trigo", "harina refinada"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "C",
    kcal: 364, carbs: 76, azucares: 0.3, proteinas: 10, grasas: 1, grasasSat: 0.2, fibra: 2.7, sodio: 2,
    motivo: "La harina de trigo blanca se obtiene solo del interior del grano, sin el salvado ni el germen, así que pierde la mayor parte de la fibra, los minerales y las vitaminas del grupo B. El consumo de cereales integrales se asocia con menos enfermedad cardiovascular, cáncer y mortalidad [1] y con menos diabetes tipo 2, mientras que el de cereales refinados no muestra esa protección [2]. La calificamos C: para cocinar y hornear, la harina integral o las mezclas con harina de avena o de garbanzo aportan más fibra.",
    estudios: [
      {
        "pmid": "27301975",
        "titulo": "Whole grain consumption and risk of cardiovascular disease, cancer, and all cause and cause specific mortality: systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27301975/"
      },
      {
        "pmid": "24158434",
        "titulo": "Whole grain and refined grain consumption and the risk of type 2 diabetes: a systematic review and dose-response meta-analysis of cohort studies.",
        "revista": "European journal of epidemiology",
        "anio": "2013",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24158434/"
      }
    ],
    sustitutos: [
      {
        nombre: "Harina integral",
        emoji: "🌾", mejor: true,
        kcal: 340, carbs: 72, azucares: 0.4, proteinas: 13, grasas: 2.5, grasasSat: 0.4, fibra: 10.7, sodio: 2,
        porque: "Cuatro veces más fibra que la harina blanca, con más proteína y micronutrientes, para el mismo tipo de recetas."
      }
    ]
  },
  {
    id: "mermelada",
    nombre: "Mermelada azucarada",
    aliases: ["mermelada", "confitura"],
    categorias: ["Dulces"],
    emoji: "🍓",
    rating: "D",
    kcal: 278, carbs: 69, azucares: 65, proteinas: 0.4, grasas: 0.1, grasasSat: 0, fibra: 1, sodio: 20,
    motivo: "La mermelada convencional tiene alrededor de un 65 % de azúcar, muchísimo más que la fruta de la que procede, y pierde parte de la vitamina C al cocerse. Tomar más azúcares libres se asocia con ganar peso [1], y el azúcar favorece la caries, sobre todo cuando se toma antes de dormir en los niños [2]. La calificamos D: una cucharada de vez en cuando no es un problema, pero para el día a día es mejor fruta aplastada, compota sin azúcar o crema de frutos secos natural.",
    estudios: [
      {
        "pmid": "23321486",
        "titulo": "Dietary sugars and body weight: systematic review and meta-analyses of randomised controlled trials and cohort studies.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2012",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23321486/"
      },
      {
        "pmid": "30931774",
        "titulo": "Free Sugars Consumption around Bedtime and Dental Caries in Children: A Systematic Review.",
        "revista": "JDR clinical and translational research",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30931774/"
      }
    ],
    sustitutos: [
      {
        nombre: "Mermelada 100% fruta sin azúcar añadido",
        emoji: "🍓", mejor: true,
        kcal: 120, carbs: 27, azucares: 20, proteinas: 0.6, grasas: 0.1, grasasSat: 0, fibra: 1.8, sodio: 5,
        porque: "El dulzor viene solo de la fruta: menos de la mitad de azúcar que la versión convencional."
      }
    ]
  },
  {
    id: "salmon",
    nombre: "Salmón (pescado azul)",
    aliases: ["salmon", "pescado azul", "salmon fresco"],
    categorias: ["Proteínas"],
    emoji: "🐟",
    rating: "A",
    kcal: 208, carbs: 0, azucares: 0, proteinas: 20, grasas: 13, grasasSat: 3.1, fibra: 0, sodio: 59,
    motivo: "El salmón es un pescado azul: 20 g de proteína por 100 g y una de las mejores fuentes de omega-3 de cadena larga (EPA y DHA), además de vitamina D. Comer pescado se asocia con mejor salud en numerosos estudios observacionales [1], y un metaanálisis reciente indica que ese beneficio viene sobre todo del pescado azul: se asoció con menos enfermedad coronaria y menor mortalidad, algo que no se vio con el pescado blanco [2]. Los suplementos de aceite de pescado, en cambio, solo tienen una recomendación razonable en algunas personas con enfermedad coronaria [3]: para el resto, mejor el pescado en el plato. Al horno, a la plancha o en papillote, una o dos veces por semana.",
    estudios: [
      {
        "pmid": "35758202",
        "titulo": "Fish and human health: an umbrella review of observational studies.",
        "revista": "International journal of food sciences and nutrition",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35758202/"
      },
      {
        "pmid": "35108375",
        "titulo": "Relations between the Consumption of Fatty or Lean Fish and Risk of Cardiovascular Disease and All-Cause Mortality: A Systematic Review and Meta-Analysis.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35108375/"
      },
      {
        "pmid": "28289069",
        "titulo": "Omega-3 Polyunsaturated Fatty Acid (Fish Oil) Supplementation and the Prevention of Clinical Cardiovascular Disease: A Science Advisory From the American Heart Association.",
        "revista": "Circulation",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28289069/"
      }
    ],
    sustitutos: []
  },
  {
    id: "aguacate",
    nombre: "Aguacate",
    aliases: ["aguacate", "palta"],
    categorias: ["Grasas", "Frutas"],
    emoji: "🥑",
    rating: "A",
    kcal: 160, carbs: 8.5, azucares: 0.7, proteinas: 2, grasas: 15, grasasSat: 2.1, fibra: 6.7, sodio: 7,
    motivo: "El aguacate es una fruta grasa, pero la mayor parte de su grasa es monoinsaturada, como la del aceite de oliva, y viene acompañada de mucha fibra (6,7 g por 100 g), potasio, folato, vitamina E y luteína [1]. En los ensayos clínicos, comer aguacate de forma habitual bajó ligeramente el colesterol total, con una bajada del LDL en las personas con colesterol alto, y no hizo ganar peso [2]. Es calórico (160 kcal por 100 g), así que la ración razonable es medio aguacate. Lo calificamos A: una grasa saludable que mejora el plato cuando sustituye a la mantequilla, los embutidos o las salsas.",
    estudios: [
      {
        "pmid": "23638933",
        "titulo": "Hass avocado composition and potential health effects.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2013",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23638933/"
      },
      {
        "pmid": "36565850",
        "titulo": "Avocado Consumption and Cardiometabolic Health: A Systematic Review and Meta-Analysis.",
        "revista": "Journal of the Academy of Nutrition and Dietetics",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36565850/"
      }
    ],
    sustitutos: []
  },
  {
    id: "bebida_energetica",
    nombre: "Bebida energética",
    aliases: ["bebida energetica", "energy drink"],
    categorias: ["Bebidas"],
    emoji: "⚡",
    rating: "E",
    kcal: 45, carbs: 11, azucares: 11, proteinas: 0.4, grasas: 0, grasasSat: 0, fibra: 0, sodio: 20,
    motivo: "Las bebidas energéticas combinan mucho azúcar (11 g por 100 ml, unos 27 g en una lata de 250 ml) con dosis altas de cafeína y otros estimulantes. En niños, adolescentes y jóvenes se han descrito efectos adversos graves, sobre todo en quienes tienen problemas cardiacos, convulsiones o diabetes [1], y su consumo se asocia con insomnio, nerviosismo, temblores y molestias digestivas, más aún mezcladas con alcohol [2]. Las calificamos E: no son recomendables para menores ni para el día a día, y nunca con alcohol.",
    estudios: [
      {
        "pmid": "21321035",
        "titulo": "Health effects of energy drinks on children, adolescents, and young adults.",
        "revista": "Pediatrics",
        "anio": "2011",
        "url": "https://pubmed.ncbi.nlm.nih.gov/21321035/"
      },
      {
        "pmid": "33211984",
        "titulo": "Energy Drinks and Their Adverse Health Effects: A Systematic Review and Meta-analysis.",
        "revista": "Sports health",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33211984/"
      }
    ],
    sustitutos: [
      {
        nombre: "Café solo o té verde",
        emoji: "☕", mejor: true,
        kcal: 1, carbs: 0, azucares: 0, proteinas: 0.1, grasas: 0, grasasSat: 0, fibra: 0, sodio: 2,
        porque: "Aporta el efecto estimulante de la cafeína sin azúcar ni calorías añadidas."
      }
    ]
  },
  {
    id: "remolacha",
    nombre: "Remolacha",
    aliases: ["remolacha", "remolachas"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🫜",
    rating: "A",
    kcal: 43, carbs: 9.6, azucares: 6.8, proteinas: 1.6, grasas: 0.2, grasasSat: 0.03, fibra: 2.8, sodio: 78,
    motivo: "Raíz muy baja en calorías y rica en fibra, con un contenido natural de nitratos dietéticos asociado a la mejora de la función vascular y la presión arterial, y de betalaínas —los pigmentos responsables de su color— con capacidad antioxidante. Su azúcar es propio de la hortaliza, no añadido, y va acompañado de fibra que modera su absorción.",
    sustitutos: []
  },
  {
    id: "arandanos",
    nombre: "Arándanos",
    aliases: ["arandanos", "arándano", "arandano"],
    categorias: ["Frutas"],
    emoji: "🫐",
    rating: "A",
    kcal: 57, carbs: 14.5, azucares: 10, proteinas: 0.7, grasas: 0.3, grasasSat: 0.03, fibra: 2.4, sodio: 1,
    motivo: "Los arándanos son de las frutas más ricas en antocianinas, los polifenoles que les dan el color, y se estudian por sus efectos en la salud cardiovascular y cognitiva [1]. En un ensayo de seis meses con personas con síndrome metabólico, una taza diaria de arándanos mejoró la función vascular y el perfil de lípidos [2]. Su azúcar es el propio de la fruta y viene con fibra. Los calificamos A: frescos o congelados, en el desayuno o como tentempié.",
    estudios: [
      {
        "pmid": "31329250",
        "titulo": "Recent Research on the Health Benefits of Blueberries and Their Anthocyanins.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31329250/"
      },
      {
        "pmid": "31136659",
        "titulo": "Blueberries improve biomarkers of cardiometabolic function in participants with metabolic syndrome-results from a 6-month, double-blind, randomized controlled trial.",
        "revista": "The American journal of clinical nutrition",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31136659/"
      }
    ],
    sustitutos: []
  },
  {
    id: "fresas",
    nombre: "Fresas",
    aliases: ["fresas", "fresa", "frutillas"],
    categorias: ["Frutas"],
    emoji: "🍓",
    rating: "A",
    kcal: 32, carbs: 7.7, azucares: 4.9, proteinas: 0.7, grasas: 0.3, grasasSat: 0.02, fibra: 2, sodio: 1,
    motivo: "Las fresas tienen muy pocas calorías (32 kcal por 100 g) y poco azúcar para ser fruta, con mucha vitamina C, folato y polifenoles como las antocianinas [1]. Comer más fruta y verdura se asocia con menos enfermedad cardiovascular, cáncer y mortalidad [2]. Las calificamos A: frescas, con yogur natural o en batidos caseros, son una alternativa excelente a los postres con azúcar añadido.",
    estudios: [
      {
        "pmid": "22153122",
        "titulo": "The strawberry: composition, nutritional quality, and impact on human health.",
        "revista": "Nutrition (Burbank, Los Angeles County, Calif.)",
        "anio": "2012",
        "url": "https://pubmed.ncbi.nlm.nih.gov/22153122/"
      },
      {
        "pmid": "28338764",
        "titulo": "Fruit and vegetable intake and the risk of cardiovascular disease, total cancer and all-cause mortality-a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "International journal of epidemiology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28338764/"
      }
    ],
    sustitutos: []
  },
  {
    id: "frambuesas",
    nombre: "Frambuesas",
    aliases: ["frambuesas", "frambuesa"],
    categorias: ["Frutas"],
    emoji: "🍒",
    rating: "A",
    kcal: 52, carbs: 11.9, azucares: 4.4, proteinas: 1.2, grasas: 0.7, grasasSat: 0.02, fibra: 6.5, sodio: 1,
    motivo: "Las frambuesas son una de las frutas con más fibra (6,5 g por 100 g) y menos azúcar, con vitamina C y polifenoles como los elagitaninos y las antocianinas, que se estudian por su posible efecto cardiometabólico, sobre todo en laboratorio [1]. Comer más fruta y verdura se asocia con menos enfermedad cardiovascular, cáncer y mortalidad [2]. Las calificamos A: frescas o congeladas, en el yogur, la avena o tal cual.",
    estudios: [
      {
        "pmid": "26773014",
        "titulo": "Red Raspberries and Their Bioactive Polyphenols: Cardiometabolic and Neuronal Health Links.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26773014/"
      },
      {
        "pmid": "28338764",
        "titulo": "Fruit and vegetable intake and the risk of cardiovascular disease, total cancer and all-cause mortality-a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "International journal of epidemiology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28338764/"
      }
    ],
    sustitutos: []
  },
  {
    id: "cacao_puro",
    nombre: "Cacao puro en polvo",
    aliases: ["cacao puro", "cacao en polvo", "cacao puro en polvo", "cacao desgrasado"],
    categorias: ["Dulces"],
    emoji: "🍫",
    rating: "A",
    kcal: 228, carbs: 58, azucares: 1.8, proteinas: 19.6, grasas: 13.7, grasasSat: 8.1, fibra: 33, sodio: 21,
    motivo: "Sin azúcar añadido (a diferencia de los cacaos solubles comerciales) y con una cantidad de fibra excepcional para cualquier alimento, no solo para un dulce. Es muy rico en flavonoides, unos antioxidantes asociados a la salud cardiovascular, y aporta hierro y magnesio en cantidades destacables.",
    sustitutos: []
  },
  {
    id: "lechuga",
    nombre: "Lechuga",
    aliases: ["lechuga", "lechuga romana", "lechuga iceberg"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🥬",
    rating: "A",
    kcal: 15, carbs: 2.9, azucares: 1.2, proteinas: 1.4, grasas: 0.2, grasasSat: 0.03, fibra: 1.3, sodio: 8,
    motivo: "La lechuga es casi toda agua (15 kcal por 100 g), con fibra, folato, vitamina K y polifenoles que abundan más en las variedades de hoja oscura o roja [1]. Aporta volumen y frescor al plato sin apenas calorías; lo que más suma en una ensalada es el aliño. Comer más fruta y verdura se asocia con menos enfermedad cardiovascular, cáncer y mortalidad [2]. La calificamos A.",
    estudios: [
      {
        "pmid": "35740055",
        "titulo": "Phytochemicals, Nutrition, Metabolism, Bioavailability, and Health Benefits in Lettuce-A Comprehensive Review.",
        "revista": "Antioxidants (Basel, Switzerland)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35740055/"
      },
      {
        "pmid": "28338764",
        "titulo": "Fruit and vegetable intake and the risk of cardiovascular disease, total cancer and all-cause mortality-a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "International journal of epidemiology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28338764/"
      }
    ],
    sustitutos: []
  },
  {
    id: "levadura_panaderia",
    nombre: "Levadura de panadería",
    aliases: ["levadura de panaderia", "levadura fresca", "levadura seca de panaderia", "levadura de pan"],
    categorias: ["Cereales"],
    emoji: "🍞",
    rating: "A",
    kcal: 325, carbs: 41, azucares: 0, proteinas: 40, grasas: 7.6, grasasSat: 1.5, fibra: 27, sodio: 51,
    motivo: "Se usa en cantidades tan pequeñas (unos pocos gramos por receta) que su aporte real de calorías y nutrientes es insignificante frente al resto de ingredientes; su función aquí es fermentar la masa, no nutrir.",
    sustitutos: []
  },
  {
    id: "edamame",
    nombre: "Edamame",
    aliases: ["edamame", "soja verde", "habas de soja"],
    categorias: ["Proteína vegetal"],
    emoji: "🫛",
    rating: "A",
    kcal: 121, carbs: 10, azucares: 2.2, proteinas: 12, grasas: 5, grasasSat: 0.6, fibra: 5, sodio: 6,
    motivo: "El edamame son vainas de soja verde: una legumbre con 12 g de proteína y 5 g de fibra por 100 g, folato y grasas mayoritariamente insaturadas. La proteína de soja baja el colesterol LDL alrededor de un 3-4 % en los ensayos [1], y el consumo de soja y derivados se asocia con menor mortalidad por cáncer y por enfermedad cardiovascular [2]. Cocido al vapor o hervido con una pizca de sal, es un buen aperitivo o guarnición rica en proteína vegetal.",
    estudios: [
      {
        "pmid": "31006811",
        "titulo": "A Meta-Analysis of 46 Studies Identified by the FDA Demonstrates that Soy Protein Decreases Circulating LDL and Total Cholesterol Concentrations in Adults.",
        "revista": "The Journal of nutrition",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31006811/"
      },
      {
        "pmid": "31278047",
        "titulo": "Soy, Soy Isoflavones, and Protein Intake in Relation to Mortality from All Causes, Cancers, and Cardiovascular Diseases: A Systematic Review and Dose-Response Meta-Analysis of Prospective Cohort Studies.",
        "revista": "Journal of the Academy of Nutrition and Dietetics",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31278047/"
      }
    ],
    sustitutos: []
  },
  {
    id: "pepino",
    nombre: "Pepino",
    aliases: ["pepino", "pepinos"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🥒",
    rating: "A",
    kcal: 15, carbs: 3.6, azucares: 1.7, proteinas: 0.7, grasas: 0.1, grasasSat: 0.02, fibra: 0.5, sodio: 2,
    motivo: "El pepino es casi todo agua, con solo 15 kcal por 100 g, y aporta algo de vitamina K, potasio y compuestos fenólicos y cucurbitacinas que se estudian sobre todo en laboratorio [1]. Su valor está en hidratar y dar volumen y frescor a ensaladas, gazpachos o tentempiés sin apenas calorías. Lo calificamos A: mejor con piel, bien lavado, que es donde está la mayor parte de la fibra.",
    estudios: [
      {
        "pmid": "23098877",
        "titulo": "Phytochemical and therapeutic potential of cucumber.",
        "revista": "Fitoterapia",
        "anio": "2013",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23098877/"
      }
    ],
    sustitutos: []
  },
  {
    id: "salsa_soja_baja_sodio",
    nombre: "Salsa de soja (baja en sodio)",
    aliases: ["salsa de soja baja en sodio", "salsa soja light", "soja baja en sodio"],
    categorias: ["Salsas"],
    emoji: "🍶",
    rating: "B",
    kcal: 53, carbs: 4.9, azucares: 0.4, proteinas: 8, grasas: 0.1, grasasSat: 0, fibra: 0.8, sodio: 3300,
    motivo: "Incluso en su versión \"baja en sodio\", la salsa de soja sigue siendo uno de los condimentos más concentrados en sodio que existen, así que un poco da mucho sabor: se usa en cantidades pequeñas (una cucharada aporta ya un tercio de su sodio por 100 g). Preferible siempre a la versión normal, que puede duplicar esa cifra.",
    sustitutos: []
  },
  {
    id: "matcha",
    nombre: "Matcha en polvo",
    aliases: ["matcha", "te matcha", "té matcha en polvo"],
    categorias: ["Bebidas"],
    emoji: "🍵",
    rating: "A",
    kcal: 324, carbs: 39, azucares: 0, proteinas: 30, grasas: 5, grasasSat: 1, fibra: 38, sodio: 6,
    motivo: "El matcha es hoja de té verde molida: al tomarse la hoja entera, concentra más cafeína y catequinas (sobre todo EGCG) que un té verde infusionado, compuestos con capacidad antioxidante y antiinflamatoria que se estudian por sus efectos en la salud y la función cognitiva [1]. Se usa en cantidades muy pequeñas (1-2 g por taza), así que aporta muy pocas calorías. Lo calificamos A, pero mira la cafeína si eres sensible a ella o estás embarazada, y desconfía de los «matcha latte» con azúcar añadido.",
    estudios: [
      {
        "pmid": "33375458",
        "titulo": "Health Benefits and Chemical Composition of Matcha Green Tea: A Review.",
        "revista": "Molecules (Basel, Switzerland)",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33375458/"
      }
    ],
    sustitutos: []
  },
  {
    id: "pistachos",
    nombre: "Pistachos",
    aliases: ["pistachos", "pistacho"],
    categorias: ["Frutos Secos"],
    emoji: "🥜",
    rating: "A",
    kcal: 560, carbs: 28, azucares: 7.7, proteinas: 20, grasas: 45, grasasSat: 5.4, fibra: 10, sodio: 1,
    motivo: "Los pistachos aportan grasas mayoritariamente insaturadas, 20 g de proteína y 10 g de fibra por 100 g, potasio y luteína. Un metaanálisis de ensayos clínicos concluye que comerlos mejora algunos factores de riesgo cardiometabólico [1], y en general un puñado diario de frutos secos se asocia con menos enfermedad cardiovascular y mortalidad [2]. Son calóricos (560 kcal por 100 g), así que la ración es un puñado (unos 30 g), mejor sin sal.",
    estudios: [
      {
        "pmid": "32951758",
        "titulo": "Pistachios and cardiometabolic risk factors: A systematic review and meta-analysis of randomized controlled clinical trials.",
        "revista": "Complementary therapies in medicine",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32951758/"
      },
      {
        "pmid": "27916000",
        "titulo": "Nut consumption and risk of cardiovascular disease, total cancer, all-cause and cause-specific mortality: a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "BMC medicine",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27916000/"
      }
    ],
    sustitutos: []
  },
  {
    id: "kataifi",
    nombre: "Kataifi (pasta filo en hebras)",
    aliases: ["kataifi", "kadayif", "cabello de angel pasta filo"],
    categorias: ["Cereales"],
    emoji: "🍜",
    rating: "B",
    kcal: 356, carbs: 58, azucares: 2, proteinas: 9, grasas: 9, grasasSat: 2, fibra: 2, sodio: 540,
    motivo: "Es esencialmente harina de trigo en hebras muy finas, similar a la pasta filo: no aporta nada nutricionalmente destacable por sí sola, y concentra bastante sodio propio de la masa. Su papel aquí es dar textura crujiente, no nutrir; se usa en poca cantidad y siempre tostada con muy poco aceite en vez de la mantequilla abundante habitual.",
    sustitutos: []
  },
  {
    id: "tortilla_maiz",
    nombre: "Tortilla de maíz",
    aliases: ["tortilla de maiz", "tortillas de maiz", "tortita de maiz"],
    categorias: ["Cereales"],
    emoji: "🌽",
    rating: "A",
    kcal: 218, carbs: 44.6, azucares: 0.9, proteinas: 5.7, grasas: 2.9, grasasSat: 0.4, fibra: 6.4, sodio: 15,
    motivo: "Al ser de maíz entero nixtamalizado y no de trigo refinado, no contiene gluten de forma natural y aporta más fibra que una tortilla de trigo blanca. Es también mucho más baja en sodio que la mayoría de panes y tortillas de trigo comerciales.",
    sustitutos: []
  },
  {
    id: "lima",
    nombre: "Lima",
    aliases: ["lima", "limas", "zumo de lima"],
    categorias: ["Frutas"],
    emoji: "🍋",
    rating: "A",
    kcal: 30, carbs: 10.5, azucares: 1.7, proteinas: 0.7, grasas: 0.2, grasasSat: 0.02, fibra: 2.8, sodio: 2,
    motivo: "La lima, como el resto de cítricos, apenas aporta calorías y tiene vitamina C, flavonoides y limonoides, compuestos que se estudian por sus efectos antioxidantes y cardiometabólicos [1]. En la cocina da acidez y aroma a pescados, ensaladas o guacamole sin necesidad de añadir sal ni azúcar. La calificamos A.",
    estudios: [
      {
        "pmid": "35204122",
        "titulo": "Bioactive Compounds of Citrus Fruits: A Review of Composition and Health Benefits of Carotenoids, Flavonoids, Limonoids, and Terpenes.",
        "revista": "Antioxidants (Basel, Switzerland)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35204122/"
      }
    ],
    sustitutos: []
  },
  {
    id: "cilantro",
    nombre: "Cilantro",
    aliases: ["cilantro", "culantro"],
    categorias: ["Condimentos y Aditivos", "Verduras y Hortalizas"],
    emoji: "🌿",
    rating: "A",
    kcal: 23, carbs: 3.7, azucares: 0.9, proteinas: 2.1, grasas: 0.5, grasasSat: 0.01, fibra: 2.8, sodio: 46,
    motivo: "Hierba aromática muy baja en calorías, con vitaminas A, C y K, y compuestos antioxidantes. Se usa en cantidades pequeñas como toque final de sabor, no como fuente relevante de nutrientes.",
    sustitutos: []
  },
  {
    id: "calabacin",
    nombre: "Calabacín",
    aliases: ["calabacin", "calabacines"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🥒",
    rating: "A",
    kcal: 17, carbs: 3.1, azucares: 2.5, proteinas: 1.2, grasas: 0.3, grasasSat: 0.1, fibra: 1, sodio: 8,
    motivo: "Hortaliza muy baja en calorías, compuesta mayoritariamente por agua, con un aporte destacable de vitamina C y potasio. Aporta volumen y textura a guisos y cremas sin apenas impacto calórico.",
    sustitutos: []
  },
  {
    id: "puerro",
    nombre: "Puerro",
    aliases: ["puerro", "puerros"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🧅",
    rating: "A",
    kcal: 61, carbs: 14.2, azucares: 3.9, proteinas: 1.5, grasas: 0.3, grasasSat: 0.04, fibra: 1.8, sodio: 20,
    motivo: "De la misma familia que la cebolla y el ajo, aporta compuestos organosulfurados y flavonoides con propiedades antioxidantes, junto con vitamina K y folato. Da mucho sabor de base a sofritos, caldos y cremas.",
    sustitutos: []
  },
  {
    id: "curcuma",
    nombre: "Cúrcuma",
    aliases: ["curcuma", "cúrcuma en polvo"],
    categorias: ["Condimentos y Aditivos"],
    emoji: "🌕",
    rating: "A",
    kcal: 312, carbs: 67, azucares: 3.2, proteinas: 9.7, grasas: 3.3, grasasSat: 2.1, fibra: 23, sodio: 27,
    motivo: "Debe su color y buena parte de sus propiedades a la curcumina, un compuesto con potencial antiinflamatorio y antioxidante ampliamente estudiado. Su absorción mejora notablemente cuando se combina con pimienta negra, por la piperina que esta contiene. Se usa en cantidades muy pequeñas, así que su aporte calórico real en un plato es insignificante.",
    sustitutos: []
  },
  {
    id: "pimienta_negra",
    nombre: "Pimienta negra",
    aliases: ["pimienta negra", "pimienta molida", "pimienta"],
    categorias: ["Condimentos y Aditivos"],
    emoji: "🌶️",
    rating: "A",
    kcal: 251, carbs: 64, azucares: 0.6, proteinas: 10, grasas: 3.3, grasasSat: 1.4, fibra: 25, sodio: 20,
    motivo: "La pimienta negra aporta piperina, un compuesto que en un estudio clásico multiplicó la absorción de la curcumina de la cúrcuma cuando se tomaron juntas [1]. Se usa en cantidades tan pequeñas que su aporte nutricional real es insignificante: su papel es dar sabor y, de paso, ayudar a absorber otros compuestos. La calificamos A.",
    estudios: [
      {
        "pmid": "9619120",
        "titulo": "Influence of piperine on the pharmacokinetics of curcumin in animals and human volunteers.",
        "revista": "Planta medica",
        "anio": "1998",
        "url": "https://pubmed.ncbi.nlm.nih.gov/9619120/"
      }
    ],
    sustitutos: []
  },
  {
    id: "tahini",
    nombre: "Tahini (pasta de sésamo)",
    aliases: ["tahini", "pasta de sesamo", "tahina"],
    categorias: ["Untables"],
    emoji: "🌰",
    rating: "B",
    kcal: 595, carbs: 18, azucares: 0.5, proteinas: 17, grasas: 54, grasasSat: 7.5, fibra: 9.3, sodio: 115,
    motivo: "El tahini es sésamo molido, sin más: grasas mayoritariamente insaturadas, 17 g de proteína por 100 g, fibra, calcio, hierro y lignanos como la sesamina [1]. En los ensayos, el sésamo redujo los triglicéridos, pero no hay pruebas suficientes de que baje el colesterol [2]. Es muy calórico (595 kcal por 100 g), así que conviene medirlo: una cucharada basta para un hummus o un aliño. Lo calificamos B.",
    estudios: [
      {
        "pmid": "36235731",
        "titulo": "Sesame (Sesamum indicum L.): A Comprehensive Review of Nutritional Value, Phytochemical Composition, Health Benefits, Development of Food, and Industrial Applications.",
        "revista": "Nutrients",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36235731/"
      },
      {
        "pmid": "26758593",
        "titulo": "Sesame fractions and lipid profiles: a systematic review and meta-analysis of controlled trials.",
        "revista": "The British journal of nutrition",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26758593/"
      }
    ],
    sustitutos: []
  },
  {
    id: "limon",
    nombre: "Limón",
    aliases: ["limon", "limones", "zumo de limon"],
    categorias: ["Frutas"],
    emoji: "🍋",
    rating: "A",
    kcal: 29, carbs: 9.3, azucares: 2.5, proteinas: 1.1, grasas: 0.3, grasasSat: 0.03, fibra: 2.8, sodio: 2,
    motivo: "El limón apenas aporta calorías y tiene vitamina C y compuestos como los flavonoides, los carotenoides y los limonoides, que se estudian por sus efectos antioxidantes y cardiometabólicos [1]. Su principal ventaja en la cocina es dar sabor y acidez a ensaladas, pescados o verduras sin necesidad de añadir sal ni azúcar. Comer más fruta y verdura se asocia con menos enfermedad cardiovascular, cáncer y mortalidad [2]. Lo calificamos A.",
    estudios: [
      {
        "pmid": "35204122",
        "titulo": "Bioactive Compounds of Citrus Fruits: A Review of Composition and Health Benefits of Carotenoids, Flavonoids, Limonoids, and Terpenes.",
        "revista": "Antioxidants (Basel, Switzerland)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35204122/"
      },
      {
        "pmid": "28338764",
        "titulo": "Fruit and vegetable intake and the risk of cardiovascular disease, total cancer and all-cause mortality-a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "International journal of epidemiology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28338764/"
      }
    ],
    sustitutos: []
  },
  {
    id: "comino",
    nombre: "Comino",
    aliases: ["comino", "comino molido"],
    categorias: ["Condimentos y Aditivos"],
    emoji: "🌿",
    rating: "A",
    kcal: 375, carbs: 44, azucares: 2.3, proteinas: 18, grasas: 22, grasasSat: 1.5, fibra: 11, sodio: 168,
    motivo: "Especia con compuestos bioactivos (cuminaldehído) estudiados por su posible efecto beneficioso sobre la digestión y el control de la glucemia. Se usa en cantidades muy pequeñas, así que su aporte calórico real en un plato es insignificante.",
    sustitutos: []
  },
  {
    id: "laurel",
    nombre: "Laurel",
    aliases: ["laurel", "hojas de laurel", "hoja de laurel"],
    categorias: ["Condimentos y Aditivos"],
    emoji: "🌿",
    rating: "A",
    kcal: 313, carbs: 75, azucares: 0, proteinas: 7.6, grasas: 8.4, grasasSat: 2.3, fibra: 26, sodio: 23,
    motivo: "Se usa entera (1-2 hojas) solo para aromatizar durante la cocción y luego se retira, así que su aporte nutricional real en el plato es prácticamente nulo.",
    sustitutos: []
  },
  {
    id: "pimenton",
    nombre: "Pimentón",
    aliases: ["pimenton", "pimentón dulce", "pimentón de la vera", "paprika"],
    categorias: ["Condimentos y Aditivos"],
    emoji: "🌶️",
    rating: "A",
    kcal: 282, carbs: 54, azucares: 10, proteinas: 14, grasas: 13, grasasSat: 2, fibra: 35, sodio: 68,
    motivo: "Elaborado a partir de pimientos secos y molidos, conserva buena parte de los carotenoides y la capsantina responsables de su color, con capacidad antioxidante. Se usa en cantidades muy pequeñas, así que su aporte calórico real en un plato es insignificante.",
    sustitutos: []
  },
  {
    id: "soja_texturizada",
    nombre: "Soja texturizada (deshidratada)",
    aliases: ["soja texturizada", "proteina de soja texturizada", "tvp"],
    categorias: ["Proteína vegetal"],
    emoji: "🫘",
    rating: "A",
    kcal: 337, carbs: 30, azucares: 8, proteinas: 52, grasas: 1, grasasSat: 0.1, fibra: 18, sodio: 8,
    motivo: "La soja texturizada se obtiene de la harina de soja desgrasada: 52 g de proteína y 18 g de fibra por 100 g en seco, con muy poca grasa. Se rehidrata en agua o caldo, donde absorbe varias veces su peso, así que un puñado en seco da para un plato de «picada» vegetal. La proteína de soja baja el colesterol LDL alrededor de un 3-4 % en ensayos controlados [1], y otros componentes de la soja, como la fibra o las isoflavonas, podrían mejorar otros marcadores cardiovasculares [2]. Útil para sustituir la carne picada en boloñesas, tacos o rellenos.",
    estudios: [
      {
        "pmid": "31006811",
        "titulo": "A Meta-Analysis of 46 Studies Identified by the FDA Demonstrates that Soy Protein Decreases Circulating LDL and Total Cholesterol Concentrations in Adults.",
        "revista": "The Journal of nutrition",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31006811/"
      },
      {
        "pmid": "28338639",
        "titulo": "Beyond the Cholesterol-Lowering Effect of Soy Protein: A Review of the Effects of Dietary Soy and Its Constituents on Risk Factors for Cardiovascular Disease.",
        "revista": "Nutrients",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28338639/"
      }
    ],
    sustitutos: []
  },
  {
    id: "apio",
    nombre: "Apio",
    aliases: ["apio", "apios"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🥬",
    rating: "A",
    kcal: 16, carbs: 3, azucares: 1.8, proteinas: 0.7, grasas: 0.2, grasasSat: 0.04, fibra: 1.6, sodio: 80,
    motivo: "Hortaliza muy baja en calorías, compuesta mayoritariamente por agua. Es uno de los tres ingredientes clásicos del sofrito base (junto con cebolla y zanahoria) en muchas cocinas, aportando un sabor característico.",
    sustitutos: []
  },
  {
    id: "oregano",
    nombre: "Orégano",
    aliases: ["oregano", "oregano seco"],
    categorias: ["Condimentos y Aditivos"],
    emoji: "🌿",
    rating: "A",
    kcal: 265, carbs: 69, azucares: 4.1, proteinas: 9, grasas: 4.3, grasasSat: 1.6, fibra: 42.5, sodio: 25,
    motivo: "Hierba aromática con compuestos fenólicos (como el carvacrol) de capacidad antioxidante. Se usa en cantidades muy pequeñas, así que su aporte calórico real en un plato es insignificante.",
    sustitutos: []
  },
  {
    id: "setas",
    nombre: "Setas",
    aliases: ["setas", "champiñones", "champinones", "champiñon"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🍄",
    rating: "A",
    kcal: 22, carbs: 3.3, azucares: 2, proteinas: 3.1, grasas: 0.3, grasasSat: 0.05, fibra: 1, sodio: 5,
    motivo: "Las setas tienen muy pocas calorías (22 kcal por 100 g), algo de proteína, fibra (incluidos betaglucanos), vitaminas del grupo B y minerales como el selenio y el potasio, además de compuestos bioactivos que se estudian por sus posibles efectos sobre la inmunidad y el metabolismo [1]. En la cocina dan mucho sabor a guisos, arroces y salteados con muy poca grasa. Las calificamos A. Solo setas compradas o identificadas por expertos: algunas silvestres son tóxicas.",
    estudios: [
      {
        "pmid": "34945547",
        "titulo": "Edible Mushrooms: A Comprehensive Review on Bioactive Compounds with Health Benefits and Processing Aspects.",
        "revista": "Foods (Basel, Switzerland)",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34945547/"
      }
    ],
    sustitutos: []
  },
  {
    id: "espinacas",
    nombre: "Espinacas",
    aliases: ["espinacas", "espinaca"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🥬",
    rating: "A",
    kcal: 23, carbs: 3.6, azucares: 0.4, proteinas: 2.9, grasas: 0.4, grasasSat: 0.06, fibra: 2.2, sodio: 79,
    motivo: "Las espinacas tienen muy pocas calorías (23 kcal por 100 g) y mucho folato, vitaminas A y K, luteína y nitratos. Las verduras de hoja son ricas en nitratos, que en ensayos clínicos (con zumo de remolacha) bajaron la tensión arterial [1], y comer más fruta y verdura se asocia con menos enfermedad cardiovascular, cáncer y mortalidad [2]. Aunque tienen hierro, es de origen vegetal y se absorbe peor que el de la carne: acompañarlas de vitamina C (limón, pimiento) ayuda. Las calificamos A.",
    estudios: [
      {
        "pmid": "18250365",
        "titulo": "Acute blood pressure lowering, vasoprotective, and antiplatelet properties of dietary nitrate via bioconversion to nitrite.",
        "revista": "Hypertension (Dallas, Tex. : 1979)",
        "anio": "2008",
        "url": "https://pubmed.ncbi.nlm.nih.gov/18250365/"
      },
      {
        "pmid": "28338764",
        "titulo": "Fruit and vegetable intake and the risk of cardiovascular disease, total cancer and all-cause mortality-a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "International journal of epidemiology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28338764/"
      }
    ],
    sustitutos: []
  },
  {
    id: "nuez_moscada",
    nombre: "Nuez moscada",
    aliases: ["nuez moscada", "nuez moscada molida"],
    categorias: ["Condimentos y Aditivos"],
    emoji: "🌰",
    rating: "A",
    kcal: 525, carbs: 49, azucares: 28, proteinas: 5.8, grasas: 36, grasasSat: 26, fibra: 21, sodio: 16,
    motivo: "Se usa siempre en cantidades mínimas (una pizca), así que su aporte nutricional real en un plato es insignificante; su función aquí es aromatizar salsas cremosas con verduras de hoja verde, un maridaje clásico.",
    sustitutos: []
  },
  {
    id: "yogur_soja",
    nombre: "Yogur de soja",
    aliases: ["yogur de soja", "yogur soja sin azucar", "yogur vegetal de soja"],
    categorias: ["Bebidas"],
    emoji: "🥛",
    rating: "A",
    kcal: 51, carbs: 3.4, azucares: 2.8, proteinas: 3.9, grasas: 2.1, grasasSat: 0.3, fibra: 0.5, sodio: 40,
    motivo: "Alternativa vegetal al yogur natural, elaborada a partir de bebida de soja fermentada. Aporta proteína vegetal completa y probióticos, con menos grasa saturada que un yogur de leche entera. Elige siempre la versión sin azúcares añadidos.",
    sustitutos: []
  },
  {
    id: "manzana",
    nombre: "Manzana",
    aliases: ["manzana", "manzanas"],
    categorias: ["Frutas"],
    emoji: "🍎",
    rating: "A",
    kcal: 52, carbs: 13.8, azucares: 10.4, proteinas: 0.3, grasas: 0.2, grasasSat: 0.03, fibra: 2.4, sodio: 1,
    motivo: "La manzana aporta fibra, en buena parte soluble (pectina), y polifenoles que se concentran en la piel, por lo que conviene comerla sin pelar [1]. En un ensayo, comer dos manzanas al día bajó el colesterol y mejoró marcadores cardiometabólicos en personas con el colesterol algo alto [2]. Con 52 kcal por 100 g, una pieza mediana es un tentempié saciante. La calificamos A: mejor entera que en zumo, que pierde la fibra.",
    estudios: [
      {
        "pmid": "22332082",
        "titulo": "A comprehensive review of apples and apple components and their relationship to human health.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2011",
        "url": "https://pubmed.ncbi.nlm.nih.gov/22332082/"
      },
      {
        "pmid": "31840162",
        "titulo": "Two apples a day lower serum cholesterol and improve cardiometabolic biomarkers in mildly hypercholesterolemic adults: a randomized, controlled, crossover trial.",
        "revista": "The American journal of clinical nutrition",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31840162/"
      }
    ],
    sustitutos: []
  },
  {
    id: "mango",
    nombre: "Mango",
    aliases: ["mango", "mangos"],
    categorias: ["Frutas"],
    emoji: "🥭",
    rating: "A",
    kcal: 60, carbs: 15, azucares: 13.7, proteinas: 0.8, grasas: 0.4, grasasSat: 0.1, fibra: 1.6, sodio: 1,
    motivo: "El mango aporta vitamina C, carotenoides (precursores de la vitamina A) y polifenoles como la mangiferina [1]. Tiene algo más de azúcar que otras frutas (13,7 g por 100 g), pero es el propio de la fruta y viene con fibra y agua. Comer más fruta y verdura se asocia con menos enfermedad cardiovascular, cáncer y mortalidad [2]. Lo calificamos A: mejor entero o troceado que en zumo o en almíbar.",
    estudios: [
      {
        "pmid": "33467139",
        "titulo": "Nutritional Composition and Bioactive Compounds in Three Different Parts of Mango Fruit.",
        "revista": "International journal of environmental research and public health",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33467139/"
      },
      {
        "pmid": "28338764",
        "titulo": "Fruit and vegetable intake and the risk of cardiovascular disease, total cancer and all-cause mortality-a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "International journal of epidemiology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28338764/"
      }
    ],
    sustitutos: []
  },
  {
    id: "pina",
    nombre: "Piña",
    aliases: ["piña", "pina", "pinas"],
    categorias: ["Frutas"],
    emoji: "🍍",
    rating: "A",
    kcal: 50, carbs: 13.1, azucares: 9.9, proteinas: 0.5, grasas: 0.1, grasasSat: 0.01, fibra: 1.4, sodio: 1,
    motivo: "La piña aporta vitamina C, manganeso y bromelina, con solo 50 kcal por 100 g [1]. La bromelina es una mezcla de enzimas que se estudia por sus posibles efectos antiinflamatorios, aunque esos efectos se han visto con extractos concentrados, no comiendo la fruta [2]. La calificamos A: natural, mejor que en almíbar (con azúcar añadido) o en zumo.",
    estudios: [
      {
        "pmid": "33233252",
        "titulo": "Pineapple (Ananas comosus): A comprehensive review of nutritional values, volatile compounds, health benefits, and potential food products.",
        "revista": "Food research international (Ottawa, Ont.)",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33233252/"
      },
      {
        "pmid": "34681298",
        "titulo": "Bromelain, a Group of Pineapple Proteolytic Complex Enzymes (Ananas comosus) and Their Possible Therapeutic and Clinical Effects. A Summary.",
        "revista": "Foods (Basel, Switzerland)",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34681298/"
      }
    ],
    sustitutos: []
  },
  {
    id: "papaya",
    nombre: "Papaya",
    aliases: ["papaya", "papayas", "lechosa"],
    categorias: ["Frutas"],
    emoji: "🍈",
    rating: "A",
    kcal: 43, carbs: 10.8, azucares: 7.8, proteinas: 0.5, grasas: 0.3, grasasSat: 0.1, fibra: 1.7, sodio: 8,
    motivo: "La papaya tiene pocas calorías (43 kcal por 100 g) y mucha vitamina C, además de betacarotenos y papaína, una enzima que ayuda a digerir las proteínas. Comer más fruta y verdura se asocia con menos enfermedad cardiovascular, cáncer y mortalidad [1]. La calificamos A: fresca, sola o con yogur natural; en almíbar o deshidratada con azúcar pierde buena parte de su ventaja.",
    estudios: [
      {
        "pmid": "28338764",
        "titulo": "Fruit and vegetable intake and the risk of cardiovascular disease, total cancer and all-cause mortality-a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "International journal of epidemiology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28338764/"
      }
    ],
    sustitutos: []
  },
  {
    id: "cafe",
    nombre: "Café solo",
    aliases: ["cafe", "cafe solo", "cafe negro", "espresso", "cafe americano"],
    categorias: ["Bebidas"],
    emoji: "☕",
    rating: "A",
    kcal: 1, carbs: 0, azucares: 0, proteinas: 0.1, grasas: 0, grasasSat: 0, fibra: 0, sodio: 2,
    motivo: "El café solo apenas tiene calorías y aporta cafeína y polifenoles como los ácidos clorogénicos. La revisión paraguas más amplia, con más de 200 metaanálisis, encontró que el café se asocia más a beneficios que a perjuicios, con el mayor descenso de riesgo hacia 3-4 tazas al día, incluida menor mortalidad y menos enfermedad cardiovascular [1]. La excepción es el embarazo, en el que un consumo alto se asoció con bajo peso al nacer y parto prematuro [1], así que entonces conviene limitar la cafeína. Lo calificamos A, sin azúcar: el azúcar y los siropes cambian por completo su perfil.",
    estudios: [
      {
        "pmid": "29167102",
        "titulo": "Coffee consumption and health: umbrella review of meta-analyses of multiple health outcomes.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29167102/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_aceite_de_coco",
    nombre: "Aceite de coco",
    aliases: ["aceite de coco"],
    categorias: ["Grasas"],
    emoji: "🥥",
    rating: "D",
    kcal: 862, carbs: 0, azucares: 0, proteinas: 0, grasas: 100, grasasSat: 82.5, fibra: 0, sodio: 0,
    motivo: "El aceite de coco contiene más de un 80% de grasas saturadas. Aunque incluye ácidos grasos de cadena media, las revisiones científicas sobre el impacto de los aceites vegetales en la salud [1][2] y el riesgo cardiovascular [3][4] muestran que eleva el colesterol LDL en comparación con las grasas insaturadas, por lo que se recomienda limitar su uso culinario habitual.",
    estudios: [
      {
        "pmid": "39053603",
        "titulo": "Health Effects of Various Edible Vegetable Oil: An Umbrella Review.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39053603/"
      },
      {
        "pmid": "33022082",
        "titulo": "Chemical composition and health benefits of coconut oil: an overview.",
        "revista": "Journal of the science of food and agriculture",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33022082/"
      },
      {
        "pmid": "30395784",
        "titulo": "Health Effects of Coconut Oil-A Narrative Review of Current Evidence.",
        "revista": "Journal of the American College of Nutrition",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30395784/"
      },
      {
        "pmid": "33945244",
        "titulo": "The Effect of Diet on Cardiovascular Disease and Lipid and Lipoprotein Levels.",
        "revista": "",
        "anio": "2000",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33945244/"
      }
    ],
    sustitutos: [
      {
        nombre: "Aceite de oliva virgen extra (AOVE)",
        emoji: "🫒", mejor: true,
        kcal: 884, carbs: 0, azucares: 0, proteinas: 0, grasas: 100, grasasSat: 14, fibra: 0, sodio: 0,
        porque: "El AOVE es rico en grasas monoinsaturadas (ácido oleico) y polifenoles antioxidantes, ofreciendo una sólida protección cardiovascular y reduciendo el colesterol LDL en comparación con las grasas saturadas del aceite de coco."
      }
    ]
  },
  {
    id: "ia_aceite_de_nabina",
    nombre: "Aceite de nabina",
    aliases: ["aceite de nabina"],
    categorias: ["Grasas"],
    emoji: "🌱",
    rating: "B",
    kcal: 884, carbs: 0, azucares: 0, proteinas: 0, grasas: 100, grasasSat: 7, fibra: 0, sodio: 0,
    motivo: "El aceite de nabina (o canola) tiene un perfil lipídico cardiosaludable, destacando por su muy bajo nivel de grasas saturadas y un buen aporte de omega-3 y grasas monoinsaturadas. Diversos análisis respaldan sus beneficios sobre los factores de riesgo cardiovascular [1] y la salud lipídica [2], [3]. No obstante, al ser generalmente un aceite refinado, carece de la elevada cantidad de polifenoles y antioxidantes presentes en aceites virgen extra.",
    estudios: [
      {
        "pmid": "33127255",
        "titulo": "The effects of Canola oil on cardiovascular risk factors: A systematic review and meta-analysis with dose-response analysis of controlled clinical trials.",
        "revista": "Nutrition, metabolism, and cardiovascular diseases : NMCD",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33127255/"
      },
      {
        "pmid": "23731447",
        "titulo": "Evidence of health benefits of canola oil.",
        "revista": "Nutrition reviews",
        "anio": "2013",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23731447/"
      },
      {
        "pmid": "38999751",
        "titulo": "The Lipid-Metabolism-Associated Anti-Obesity Properties of Rapeseed Diacylglycerol Oil.",
        "revista": "Nutrients",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38999751/"
      }
    ],
    sustitutos: [
      {
        nombre: "Aceite de oliva virgen extra (AOVE)",
        emoji: "🫒", mejor: true,
        kcal: 884, carbs: 0, azucares: 0, proteinas: 0, grasas: 100, grasasSat: 14, fibra: 0, sodio: 0,
        porque: "Es la opción de grasa principal de elección por su riqueza en polifenoles, vitamina E y antioxidantes bioactivos, además de ofrecer una mayor resistencia a la oxidación durante el cocinado."
      }
    ]
  },
  {
    id: "ia_aceite_de_palma",
    nombre: "Aceite de palma",
    aliases: ["aceite de palma"],
    categorias: ["Grasas"],
    emoji: "🌴",
    rating: "D",
    kcal: 884, carbs: 0, azucares: 0, proteinas: 0, grasas: 100, grasasSat: 49.3, fibra: 0, sodio: 0,
    motivo: "Contiene aproximadamente un 50% de ácidos grasos saturados (principalmente ácido palmítico), cuyo consumo habitual está ligado al incremento del colesterol LDL y al riesgo cardiovascular [1]. Aunque existen investigaciones acerca de los efectos metabólicos de diferentes aceites vegetales [2], el refinado habitual y el perfil lipídico del aceite de palma lo hacen poco aconsejable en el marco de una alimentación equilibrada [3].",
    estudios: [
      {
        "pmid": "26393565",
        "titulo": "Biological and Nutritional Properties of Palm Oil and Palmitic Acid: Effects on Health.",
        "revista": "Molecules (Basel, Switzerland)",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26393565/"
      },
      {
        "pmid": "24111621",
        "titulo": "Antidiabetic oils.",
        "revista": "Current diabetes reviews",
        "anio": "2013",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24111621/"
      },
      {
        "pmid": "31454938",
        "titulo": "Palm Oil on the Edge.",
        "revista": "Nutrients",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31454938/"
      }
    ],
    sustitutos: [
      {
        nombre: "Aceite de oliva virgen extra (AOVE)",
        emoji: "🫒", mejor: true,
        kcal: 884, carbs: 0, azucares: 0, proteinas: 0, grasas: 100, grasasSat: 14, fibra: 0, sodio: 0,
        porque: "Es rico en ácidos grasos monoinsaturados (ácido oleico) y antioxidantes como los polifenoles, promoviendo la salud cardiovascular frente al alto contenido de saturadas del aceite de palma."
      },
      {
        nombre: "Aceite de girasol alto oleico",
        emoji: "🌻", mejor: true,
        kcal: 884, carbs: 0, azucares: 0, proteinas: 0, grasas: 100, grasasSat: 10, fibra: 0, sodio: 0,
        porque: "Aporta una proporción significativamente menor de grasas saturadas y un mayor porcentaje de grasas monoinsaturadas saludables para el corazón."
      }
    ]
  },
  {
    id: "ia_agave",
    nombre: "Agave",
    aliases: ["agave"],
    categorias: ["Dulces"],
    emoji: "🍯",
    rating: "D",
    kcal: 310, carbs: 76, azucares: 68, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 0,
    motivo: "El sirope de agave es un edulcorante concentrado, compuesto principalmente por fructosa (a menudo en proporciones superiores al 70%). Aunque se comercializa como una alternativa 'natural' al azúcar, su alto contenido de azúcares libres, especialmente fructosa, lo equipara a otros edulcorantes concentrados en cuanto a su impacto metabólico. El consumo excesivo de fructosa se ha asociado con potenciales efectos negativos para la salud, como la resistencia a la insulina, dislipidemia y el hígado graso no alcohólico. Además, debido a su alto contenido en fructanos y fructosa, es considerado un alimento alto en FODMAP, lo que lo hace inadecuado para personas con síndrome del intestino irritable (SII) [1]. Su valor nutricional es prácticamente nulo más allá de las calorías.",
    estudios: [
      {
        "pmid": "38337655",
        "titulo": "The Role of the FODMAP Diet in IBS.",
        "revista": "Nutrients",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38337655/"
      }
    ],
    sustitutos: [
      {
        nombre: "Dátiles (frescos o secos)",
        emoji: "🌴", mejor: true,
        kcal: 280, carbs: 75, azucares: 63, proteinas: 2.5, grasas: 0.4, grasasSat: 0, fibra: 8, sodio: 2,
        porque: "Aportan dulzor natural junto con fibra dietética, vitaminas y minerales (como potasio y magnesio), lo que los convierte en una opción más nutritiva y de digestión más lenta que los azúcares concentrados como el agave. Su fibra ayuda a moderar la absorción de azúcares."
      },
      {
        nombre: "Eritritol (edulcorante)",
        emoji: "🍬", mejor: true,
        kcal: 20, carbs: 100, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 0,
        porque: "Es un polialcohol con un sabor dulce muy similar al azúcar, pero prácticamente sin calorías y no eleva los niveles de glucosa ni insulina en sangre, siendo una excelente opción para reducir drásticamente la ingesta de azúcares libres sin aportar calorías."
      }
    ]
  },
  {
    id: "ia_agua",
    nombre: "Agua",
    aliases: ["agua"],
    categorias: ["Bebidas"],
    emoji: "💧",
    rating: "A",
    kcal: 0, carbs: 0, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 5,
    motivo: "El agua es el pilar fundamental de la hidratación y es esencial para el correcto funcionamiento de todos los procesos fisiológicos del organismo [1]. Mantener un estado de hidratación óptimo es vital para preservar el rendimiento cognitivo y físico, mientras que la deshidratación, incluso leve, se ha asociado con un impacto negativo en la salud y la función cardiovascular [2]. Carece de calorías, grasas y azúcares, por lo que es la bebida más saludable disponible.",
    estudios: [
      {
        "pmid": "20646222",
        "titulo": "Water, hydration, and health.",
        "revista": "Nutrition reviews",
        "anio": "2010",
        "url": "https://pubmed.ncbi.nlm.nih.gov/20646222/"
      },
      {
        "pmid": "31405195",
        "titulo": "Hydration Status and Cardiovascular Function.",
        "revista": "Nutrients",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31405195/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_ajo",
    nombre: "Ajo",
    aliases: ["ajo"],
    categorias: ["Verduras y Hortalizas", "Condimentos y Aditivos"],
    emoji: "🧄",
    rating: "A",
    kcal: 149, carbs: 33, azucares: 1, proteinas: 6.36, grasas: 0.5, grasasSat: 0.1, fibra: 2.1, sodio: 17,
    motivo: "El ajo es un alimento excepcionalmente saludable con propiedades cardioprotectoras e inmunomoduladoras demostradas. Su consumo regular contribuye de forma significativa a reducir la presión arterial en personas con hipertensión y a regular el colesterol sérico [1][2]. Asimismo, se asocia positivamente con la reducción del colesterol LDL [3]. Dado que ya representa una de las opciones más saludables y nutritivas en su categoría, no requiere de sustitutos.",
    estudios: [
      {
        "pmid": "26764326",
        "titulo": "Garlic Lowers Blood Pressure in Hypertensive Individuals, Regulates Serum Cholesterol, and Stimulates Immunity: An Updated Meta-analysis and Review.",
        "revista": "The Journal of nutrition",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26764326/"
      },
      {
        "pmid": "35193446",
        "titulo": "Garlic: A systematic review of the effects on cardiovascular diseases.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35193446/"
      },
      {
        "pmid": "39203947",
        "titulo": "LDL-Cholesterol-Lowering Effects of a Dietary Supplement Containing Onion and Garlic Extract Used in Healthy Volunteers.",
        "revista": "Nutrients",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39203947/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_albahaca",
    nombre: "Albahaca",
    aliases: ["albahaca"],
    categorias: ["Condimentos y Aditivos", "Verduras y Hortalizas"],
    emoji: "🌿",
    rating: "A",
    kcal: 23, carbs: 2.65, azucares: 0.3, proteinas: 3.15, grasas: 0.64, grasasSat: 0.04, fibra: 1.6, sodio: 4,
    motivo: "La albahaca es una hierba aromática excepcionalmente saludable, muy baja en calorías, carbohidratos, azúcares, grasas y sodio. Es una fuente notable de vitaminas K y A, así como de antioxidantes y compuestos con propiedades antiinflamatorias. Su consumo regular en la dieta mediterránea se asocia con beneficios para la salud. Estudios han indicado que las hierbas aromáticas y especias pueden tener un efecto positivo en el perfil glucémico en sujetos con diabetes tipo 2 [1]. Aunque se refiere a una especie diferente (albahaca santa), se han investigado propiedades adaptogénicas en el género Ocimum, que pueden influir positivamente en el estrés y el estado de ánimo [2], lo que refuerza el valor de estas plantas para el bienestar.",
    estudios: [
      {
        "pmid": "38542668",
        "titulo": "Effect of Aromatic Herbs and Spices Present in the Mediterranean Diet on the Glycemic Profile in Type 2 Diabetes Subjects: A Systematic Review and Meta-Analysis.",
        "revista": "Nutrients",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38542668/"
      },
      {
        "pmid": "36185698",
        "titulo": "A randomized, double-blind, placebo-controlled trial investigating the effects of an Ocimum tenuiflorum (Holy Basil) extract (Holixer(TM)) on stress, mood, and sleep in adults experiencing stress.",
        "revista": "Frontiers in nutrition",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36185698/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_almendras",
    nombre: "Almendras",
    aliases: ["almendras"],
    categorias: ["Frutos Secos", "Grasas"],
    emoji: "🌰",
    rating: "A",
    kcal: 579, carbs: 21.55, azucares: 4.35, proteinas: 21.22, grasas: 49.93, grasasSat: 3.8, fibra: 12.5, sodio: 1,
    motivo: "Las almendras son un alimento de alta densidad nutricional, ricas en grasas saludables (principalmente monoinsaturadas y poliinsaturadas), fibra y proteína vegetal. Contribuyen positivamente a la salud cardiovascular al ayudar a reducir los niveles de colesterol LDL [1] y se asocian con un menor riesgo de enfermedades cardiovasculares cuando se incluyen como parte de patrones dietéticos saludables, como la Dieta Portfolio [2] y la Dieta Mediterránea [3]. Su alto contenido de fibra favorece la saciedad, la salud digestiva y ayuda a mantener estables los niveles de glucosa en sangre. Además, son una excelente fuente de vitamina E, magnesio y otros antioxidantes.",
    estudios: [
      {
        "pmid": "33762150",
        "titulo": "The effects of foods on LDL cholesterol levels: A systematic review of the accumulated evidence from systematic reviews and meta-analyses of randomized controlled trials.",
        "revista": "Nutrition, metabolism, and cardiovascular diseases : NMCD",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33762150/"
      },
      {
        "pmid": "37877288",
        "titulo": "Portfolio Diet Score and Risk of Cardiovascular Disease: Findings From 3 Prospective Cohort Studies.",
        "revista": "Circulation",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37877288/"
      },
      {
        "pmid": "37775736",
        "titulo": "Yearly attained adherence to Mediterranean diet and incidence of diabetes in a large randomized trial.",
        "revista": "Cardiovascular diabetology",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37775736/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_alubias",
    nombre: "Alubias",
    aliases: ["alubias"],
    categorias: ["Proteína vegetal"],
    emoji: "🫘",
    rating: "A",
    kcal: 307, carbs: 34.7, azucares: 2.5, proteinas: 21.1, grasas: 1.6, grasasSat: 0.2, fibra: 25.4, sodio: 12,
    motivo: "Las alubias son una legumbre con un perfil nutricional excelente, destacando por su alto contenido en fibra y proteínas de origen vegetal, y su bajo aporte de grasas saturadas. Además, se ha evidenciado que compuestos presentes en la alubia blanca (como los inhibidores de la alfa-amilasa) pueden tener efectos beneficiosos en el control de peso y la reducción de grasa corporal [1].",
    estudios: [
      {
        "pmid": "38830962",
        "titulo": "Proprietary alpha-amylase inhibitor formulation from white kidney bean (Phaseolus vulgaris L.) promotes weight and fat loss: a 12-week, double-blind, placebo-controlled, randomized trial.",
        "revista": "Scientific reports",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38830962/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_anacardo",
    nombre: "Anacardo",
    aliases: ["anacardo"],
    categorias: ["Frutos Secos"],
    emoji: "🌰",
    rating: "A",
    kcal: 553, carbs: 30.2, azucares: 5.9, proteinas: 18.2, grasas: 43.8, grasasSat: 7.8, fibra: 3.3, sodio: 12,
    motivo: "El anacardo es un alimento altamente nutritivo que califica con una 'A' debido a su excelente perfil de grasas saludables, predominantemente monoinsaturadas, que son beneficiosas para la salud cardiovascular. Es una buena fuente de proteína vegetal, fibra, y una gran variedad de minerales esenciales como el magnesio, cobre, zinc, hierro y selenio, así como vitaminas del grupo B. Estos nutrientes contribuyen al bienestar general y al funcionamiento óptimo del organismo. Aunque son calóricos, su densidad nutricional los convierte en una opción muy saludable cuando se consumen en porciones adecuadas. Es crucial tener en cuenta que los anacardos son un alérgeno alimentario común y pueden provocar reacciones alérgicas IgE-mediadas en individuos sensibles [1], [2]. Para maximizar sus beneficios, se recomienda elegir versiones naturales, sin tostar y sin sal añadida, para evitar un exceso de sodio.",
    estudios: [
      {
        "pmid": "37815205",
        "titulo": "EAACI guidelines on the diagnosis of IgE-mediated food allergy.",
        "revista": "Allergy",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37815205/"
      },
      {
        "pmid": "34658691",
        "titulo": "Tree nut allergy.",
        "revista": "Postepy dermatologii i alergologii",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34658691/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_aroma_de_vainilla",
    nombre: "Aroma de vainilla",
    aliases: ["aroma de vainilla"],
    categorias: ["Condimentos y Aditivos"],
    emoji: "🌿",
    rating: "B",
    kcal: 288, carbs: 14, azucares: 14, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 1,
    motivo: "El aroma de vainilla se utiliza en cantidades muy pequeñas (gotas), por lo que su aporte nutricional al plato final es prácticamente nulo. Aunque 100g de un extracto o aroma de vainilla estándar puede contener alcohol y algo de azúcar, su rol principal es potenciar el sabor y la percepción de dulzor, permitiendo reducir azúcares añadidos en recetas sin sacrificar el gusto. La vanilina es el compuesto clave para su sabor y aroma, cuya biosíntesis en plantas ha sido objeto de estudio [1, 2]. Por esta capacidad de realzar el sabor sin añadir calorías significativas en su uso práctico, se considera una opción saludable para aromatizar.",
    estudios: [
      {
        "pmid": "12809710",
        "titulo": "Vanillin.",
        "revista": "Phytochemistry",
        "anio": "2003",
        "url": "https://pubmed.ncbi.nlm.nih.gov/12809710/"
      },
      {
        "pmid": "28357540",
        "titulo": "Vanillin biosynthetic pathways in plants.",
        "revista": "Planta",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28357540/"
      }
    ],
    sustitutos: [
      {
        nombre: "Vaina de Vainilla Natural",
        emoji: "🌿", mejor: true,
        kcal: 287, carbs: 65, azucares: 3, proteinas: 1.2, grasas: 3.2, grasasSat: 0.8, fibra: 12, sodio: 9,
        porque: "La vaina de vainilla natural ofrece un sabor más complejo y auténtico. Al ser la fuente original de la vanilina y otros compuestos aromáticos [4], no contiene alcohol ni aditivos artificiales que a veces se encuentran en los aromas comerciales. Aunque sus valores nutricionales por 100g son más altos, se utiliza en cantidades aún menores que el extracto, y aporta una pequeña cantidad de fibra y micronutrientes inherentes a la vaina."
      }
    ]
  },
  {
    id: "ia_atun",
    nombre: "Atún",
    aliases: ["atún"],
    categorias: ["Proteínas"],
    emoji: "🐟",
    rating: "C",
    kcal: 130, carbs: 0, azucares: 0, proteinas: 23, grasas: 3.3, grasasSat: 0.9, fibra: 0, sodio: 47,
    motivo: "El atún aporta proteína de alto valor biológico y omega-3 (DHA) con poca grasa saturada [1], pero es un pez grande y longevo que acumula metilmercurio: las evaluaciones de riesgo del atún, fresco y en conserva, lo señalan como una fuente relevante de mercurio y otros metales en la dieta [2][3], y por eso las autoridades sanitarias aconsejan limitarlo en el embarazo, la lactancia y la infancia. Además contiene colesterol (alrededor de 40-50 mg por 100 g), una cantidad moderada que cuenta dentro de la ingesta diaria [4]. Por eso lo calificamos C: mejor de forma ocasional y alternándolo con pescados pequeños.",
    estudios: [
      {
        "pmid": "29494205",
        "titulo": "How does high DHA fish oil affect health? A systematic review of evidence.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29494205/"
      },
      {
        "pmid": "31756789",
        "titulo": "Selenium intake from tuna in Galicia (Spain): Health risk assessment and protective role against exposure to mercury and inorganic arsenic.",
        "revista": "The Science of the total environment",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31756789/"
      },
      {
        "pmid": "29913231",
        "titulo": "A systematic review and meta-analysis of metal concentrations in canned tuna fish in Iran and human health risk assessment.",
        "revista": "Food and chemical toxicology : an international journal published for the British Industrial Biological Research Association",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29913231/"
      },
      {
        "pmid": "31838890",
        "titulo": "Dietary Cholesterol and Cardiovascular Risk: A Science Advisory From the American Heart Association.",
        "revista": "Circulation",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31838890/"
      }
    ],
    sustitutos: [
      {
        nombre: "Sardina",
        emoji: "🐟", mejor: true,
        kcal: 208, carbs: 0, azucares: 0, proteinas: 24.6, grasas: 11.5, grasasSat: 2.3, fibra: 0, sodio: 387,
        porque: "Pescado azul pequeño con omega-3 y mucho menos mercurio que el atún."
      }
    ]
  },
  {
    id: "ia_avellanas",
    nombre: "Avellanas",
    aliases: ["avellanas"],
    categorias: ["Frutos Secos", "Grasas"],
    emoji: "🌰",
    rating: "A",
    kcal: 628, carbs: 16.7, azucares: 4.3, proteinas: 15, grasas: 60.8, grasasSat: 4.5, fibra: 9.7, sodio: 1,
    motivo: "Las avellanas son un alimento altamente nutritivo y denso en energía. Destacan por su elevado contenido en ácidos grasos monoinsaturados, fibra, proteína vegetal de calidad, vitamina E y fitosteroles. Su consumo favorece la fisiología metabólica y vascular, atenuando el riesgo cardiovascular [1]. Su perfil fitoquímico y antioxidante apoya la salud cardiovascular y metabólica integral [2].",
    estudios: [
      {
        "pmid": "34579146",
        "titulo": "Nuts: Natural Pleiotropic Nutraceuticals.",
        "revista": "Nutrients",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34579146/"
      },
      {
        "pmid": "18296370",
        "titulo": "Phytochemical composition of nuts.",
        "revista": "Asia Pacific journal of clinical nutrition",
        "anio": "2008",
        "url": "https://pubmed.ncbi.nlm.nih.gov/18296370/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_bebida_de_almendras",
    nombre: "Bebida de almendras (sin azúcares añadidos)",
    aliases: ["bebida de almendras", "bebida de almendras (sin azúcares añadidos)"],
    categorias: ["Bebidas vegetales"],
    emoji: "🥛",
    rating: "B",
    kcal: 13, carbs: 0.1, azucares: 0, proteinas: 0.4, grasas: 1.1, grasasSat: 0.1, fibra: 0.3, sodio: 50,
    motivo: "La bebida de almendras sin azúcares añadidos es una opción baja en calorías y grasas saturadas. Es una alternativa adecuada para personas con intolerancia a la lactosa o que siguen dietas veganas, y presenta un menor impacto ambiental en comparación con la leche de vaca [1]. Sin embargo, su contenido proteico es significativamente bajo en comparación con la leche de vaca o la bebida de soja [1]. Su perfil nutricional mejora considerablemente cuando está fortificada con calcio y vitaminas como la D y B12.",
    estudios: [
      {
        "pmid": "37300651",
        "titulo": "Dairy and Plant-Based Milks: Implications for Nutrition and Planetary Health.",
        "revista": "Current environmental health reports",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37300651/"
      }
    ],
    sustitutos: [
      {
        nombre: "Bebida de soja (sin azúcares añadidos)",
        emoji: "🥛", mejor: true,
        kcal: 38, carbs: 1.5, azucares: 0, proteinas: 3.3, grasas: 1.8, grasasSat: 0.2, fibra: 0.6, sodio: 45,
        porque: "Aporta un contenido significativamente mayor de proteínas de alto valor biológico, comparable a la leche de vaca en este aspecto, y es rica en isoflavonas. Suele estar fortificada con calcio y vitaminas, ofreciendo un perfil nutricional más completo para la ingesta diaria de macronutrientes esenciales [1]."
      },
      {
        nombre: "Bebida de avena (sin azúcares añadidos)",
        emoji: "🥛", mejor: true,
        kcal: 48, carbs: 6.5, azucares: 0, proteinas: 1, grasas: 1.5, grasasSat: 0.2, fibra: 0.8, sodio: 50,
        porque: "Contiene beta-glucanos, un tipo de fibra soluble que contribuye a mantener niveles normales de colesterol sanguíneo y a una mejor salud intestinal. Aunque su contenido proteico es moderado, es superior al de la bebida de almendras y aporta más hidratos de carbono complejos."
      }
    ]
  },
  {
    id: "ia_bebida_de_avena",
    nombre: "Bebida de avena",
    aliases: ["bebida de avena"],
    categorias: ["Bebidas vegetales"],
    emoji: "🥛",
    rating: "A",
    kcal: 45, carbs: 6.5, azucares: 0.5, proteinas: 1, grasas: 1.5, grasasSat: 0.2, fibra: 0.8, sodio: 0.04,
    motivo: "La bebida de avena, en su versión sin azúcares añadidos y fortificada, es una alternativa vegetal con poca grasa saturada, naturalmente libre de colesterol y con un menor impacto ambiental que la leche de origen animal [1]. Aporta menos proteína que la leche de vaca o la bebida de soja [1], algo a tener en cuenta en la infancia y la adolescencia [2], pero eso no la hace peor opción: es una muy buena elección para quien la toma como bebida o en recetas, siempre que elijas productos sin azúcares añadidos y enriquecidos con calcio, vitamina D y vitamina B12, especialmente en dietas vegetarianas o veganas.",
    estudios: [
      {
        "pmid": "37300651",
        "titulo": "Dairy and Plant-Based Milks: Implications for Nutrition and Planetary Health.",
        "revista": "Current environmental health reports",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37300651/"
      },
      {
        "pmid": "39332772",
        "titulo": "A Systematic Review on the Impact of Plant-Based Milk Consumption on Growth and Nutrition in Children and Adolescents.",
        "revista": "The Journal of nutrition",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39332772/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_bebida_de_soja",
    nombre: "Bebida de soja (sin azúcares añadidos)",
    aliases: ["bebida de soja", "bebida de soja (sin azúcares añadidos)"],
    categorias: ["Bebidas vegetales"],
    emoji: "🥛",
    rating: "A",
    kcal: 33, carbs: 1.6, azucares: 0.5, proteinas: 3.3, grasas: 1.8, grasasSat: 0.3, fibra: 0.6, sodio: 40,
    motivo: "La bebida de soja sin azúcares añadidos es una excelente alternativa vegetal a la leche de vaca, valorada por su buen aporte proteico y un perfil lipídico favorable, con bajo contenido en grasas saturadas y sin colesterol. Estudios recientes, como una revisión sistemática y metaanálisis [1], sugieren beneficios cardiometabólicos al sustituir la leche de vaca por bebida de soja. Además, es frecuentemente fortificada con vitaminas (como D y B12) y minerales (como calcio), lo que mejora su perfil nutricional. Es fundamental elegir siempre la versión sin azúcares añadidos para mantenerla como una opción muy saludable.",
    estudios: [
      {
        "pmid": "39169353",
        "titulo": "A systematic review and meta-analysis of randomized trials of substituting soymilk for cow's milk and intermediate cardiometabolic outcomes: understanding the impact of dairy alternatives in the transition to plant-based diets on cardiometabolic health.",
        "revista": "BMC medicine",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39169353/"
      }
    ],
    sustitutos: [
      {
        nombre: "Agua",
        emoji: "💧", mejor: true,
        kcal: 0, carbs: 0, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 5,
        porque: "La opción más saludable y esencial para la hidratación diaria, sin aporte calórico, azúcares ni grasas. Es la bebida por excelencia."
      },
      {
        nombre: "Bebida de Almendras (sin azúcares añadidos)",
        emoji: "🥛", mejor: true,
        kcal: 13, carbs: 0.1, azucares: 0, proteinas: 0.4, grasas: 1.1, grasasSat: 0.1, fibra: 0.3, sodio: 45,
        porque: "Aunque con menor aporte proteico que la bebida de soja, es una alternativa con un contenido calórico y de carbohidratos aún más bajo, ideal para quienes buscan reducir calorías o una opción con menos impacto en los niveles de azúcar en sangre. A menudo está fortificada con vitaminas y minerales."
      }
    ]
  },
  {
    id: "ia_bebida_de_soja_sin_azucar",
    nombre: "Bebida de soja sin azúcar",
    aliases: ["bebida de soja sin azucar", "bebida de soja sin azúcar"],
    categorias: ["Bebidas vegetales"],
    emoji: "🥛",
    rating: "A",
    kcal: 35, carbs: 1.6, azucares: 0.2, proteinas: 3.3, grasas: 1.8, grasasSat: 0.2, fibra: 0.6, sodio: 45,
    motivo: "Calificación A debido a su excelente perfil nutricional. Es una fuente vegetal de proteínas de alta calidad, con un contenido de grasas bajo y, al ser sin azúcares añadidos, evita el aporte de azúcares libres. Su bajo contenido en grasas saturadas contribuye a la salud cardiovascular [1]. Además, su consumo se asocia con una respuesta glucémica e insulinémica favorable [2]. Es una excelente alternativa a la leche de vaca, especialmente para dietas plant-based o personas con intolerancia a la lactosa, y suele estar fortificada con calcio y vitamina D.",
    estudios: [
      {
        "pmid": "39169353",
        "titulo": "A systematic review and meta-analysis of randomized trials of substituting soymilk for cow's milk and intermediate cardiometabolic outcomes: understanding the impact of dairy alternatives in the transition to plant-based diets on cardiometabolic health.",
        "revista": "BMC medicine",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39169353/"
      },
      {
        "pmid": "29617350",
        "titulo": "Co-Ingestion of Rice Bran Soymilk or Plain Soymilk with White Bread: Effects on the Glycemic and Insulinemic Response.",
        "revista": "Nutrients",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29617350/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_bicarbonato",
    nombre: "Bicarbonato de sodio",
    aliases: ["bicarbonato", "bicarbonato de sodio"],
    categorias: ["Condimentos y Aditivos"],
    emoji: "🧪",
    rating: "D",
    kcal: 0, carbs: 0, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 27360,
    motivo: "No aporta calorías ni macronutrientes, pero su contenido de sodio es extremadamente elevado (más de 27 g por 100 g). Aunque es un aditivo útil en cocina y un agente terapéutico clave para el equilibrio ácido-base [1] y la acidosis metabólica en el ámbito clínico [2][3], su consumo habitual o excesivo conlleva riesgos importantes de sobrecarga de sodio y complicaciones cardiovasculares o renales [4].",
    estudios: [
      {
        "pmid": "33039418",
        "titulo": "The therapeutic importance of acid-base balance.",
        "revista": "Biochemical pharmacology",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33039418/"
      },
      {
        "pmid": "40493225",
        "titulo": "Sodium bicarbonate administration for metabolic acidosis in the intensive care unit: a target trial emulation.",
        "revista": "Intensive care medicine",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40493225/"
      },
      {
        "pmid": "37442665",
        "titulo": "A Review of Bicarbonate Use in Common Clinical Scenarios.",
        "revista": "The Journal of emergency medicine",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37442665/"
      },
      {
        "pmid": "39768744",
        "titulo": "Complexities, Benefits, Risks, and Clinical Implications of Sodium Bicarbonate Administration in Critically Ill Patients: A State-of-the-Art Review.",
        "revista": "Journal of clinical medicine",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39768744/"
      }
    ],
    sustitutos: [
      {
        nombre: "Bicarbonato de potasio",
        emoji: "🧂", mejor: true,
        kcal: 0, carbs: 0, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 0,
        porque: "Actúa de manera equivalente como gasificante en recetas de repostería, pero sustituye el sodio por potasio, ayudando a reducir la presión arterial y evitar la retención de líquidos."
      }
    ]
  },
  {
    id: "ia_boniato",
    nombre: "Boniato",
    aliases: ["boniato"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🍠",
    rating: "A",
    kcal: 86, carbs: 20.1, azucares: 4.2, proteinas: 1.6, grasas: 0.1, grasasSat: 0.02, fibra: 3, sodio: 55,
    motivo: "El boniato es una hortaliza excepcionalmente nutritiva, calificada con una 'A' por su sobresaliente perfil. Es una excelente fuente de carbohidratos complejos y fibra dietética, lo que contribuye a la saciedad, la regulación del tránsito intestinal y el mantenimiento de niveles estables de glucosa en sangre. Es notablemente rico en provitamina A (betacarotenos), vitamina C y varias vitaminas del grupo B, además de minerales esenciales como el potasio. Contiene diversos compuestos bioactivos, como carotenoides, antocianinas y ácidos fenólicos, que le otorgan propiedades antioxidantes y beneficios funcionales significativos para la salud [1]. Su impacto en la gestión de la diabetes tipo 2 también ha sido objeto de estudios y revisiones sistemáticas [2, 3], destacando su potencial en dietas para esta condición. Su bajo contenido en grasas y sodio complementa su perfil altamente saludable.",
    estudios: [
      {
        "pmid": "28460992",
        "titulo": "Chemical constituents and health effects of sweet potato.",
        "revista": "Food research international (Ottawa, Ont.)",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28460992/"
      },
      {
        "pmid": "24000051",
        "titulo": "Sweet potato for type 2 diabetes mellitus.",
        "revista": "The Cochrane database of systematic reviews",
        "anio": "2013",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24000051/"
      },
      {
        "pmid": "22336861",
        "titulo": "Sweet potato for type 2 diabetes mellitus.",
        "revista": "The Cochrane database of systematic reviews",
        "anio": "2012",
        "url": "https://pubmed.ncbi.nlm.nih.gov/22336861/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_cacahuetes",
    nombre: "Cacahuetes",
    aliases: ["cacahuetes"],
    categorias: ["Frutos Secos", "Proteína vegetal"],
    emoji: "🥜",
    rating: "A",
    kcal: 567, carbs: 16.1, azucares: 4.7, proteinas: 25.8, grasas: 49.2, grasasSat: 6.8, fibra: 8.5, sodio: 18,
    motivo: "Los cacahuetes son una excelente fuente de proteína vegetal, fibra y ácidos grasos saludables. Contienen fitonutrientes como el resveratrol, el cual ejerce efectos beneficiosos sobre el sistema vascular [1]. Asimismo, la inclusión de frutos secos en la alimentación habitual demuestra un papel protector frente a enfermedades cardiovasculares, diabetes tipo 2 y mortalidad general [2][3].",
    estudios: [
      {
        "pmid": "30934670",
        "titulo": "Resveratrol and Its Effects on the Vascular System.",
        "revista": "International journal of molecular sciences",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30934670/"
      },
      {
        "pmid": "36041171",
        "titulo": "Consumption of Nuts and Seeds and Health Outcomes Including Cardiovascular Disease, Diabetes and Metabolic Disease, Cancer, and Mortality: An Umbrella Review.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36041171/"
      },
      {
        "pmid": "30094487",
        "titulo": "Nuts and Cardiovascular Disease Prevention.",
        "revista": "Current atherosclerosis reports",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30094487/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_caldo_de_verduras",
    nombre: "Caldo de verduras",
    aliases: ["caldo de verduras"],
    categorias: ["Bebidas", "Condimentos y Aditivos"],
    emoji: "🥣",
    rating: "A",
    kcal: 7, carbs: 1, azucares: 0.5, proteinas: 0.5, grasas: 0.1, grasasSat: 0, fibra: 0.2, sodio: 30,
    motivo: "El caldo de verduras es una opción muy saludable, especialmente si es bajo en sodio o casero. Su alto contenido de agua lo convierte en una excelente fuente de hidratación y contribuye a la saciedad, lo que puede ser beneficioso en el manejo del peso y la salud metabólica general [1], [2]. Aunque los nutrientes están diluidos, aporta algunas vitaminas, minerales y compuestos bioactivos de origen vegetal que pueden apoyar la función intestinal [3]. Es bajo en calorías, grasas y azúcares, lo que lo hace ideal para diversas dietas. Es crucial optar por versiones con bajo contenido de sodio para evitar un consumo excesivo.",
    estudios: [
      {
        "pmid": "39270816",
        "titulo": "The role of dietary modification in the prevention and management of metabolic dysfunction-associated fatty liver disease: An international multidisciplinary expert consensus.",
        "revista": "Metabolism: clinical and experimental",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39270816/"
      },
      {
        "pmid": "34684528",
        "titulo": "Dietary Intake, Eating Behavior, Physical Activity, and Quality of Life in Infertile Women with PCOS and Obesity Compared with Non-PCOS Obese Controls.",
        "revista": "Nutrients",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34684528/"
      },
      {
        "pmid": "33105549",
        "titulo": "Dietary Plant-Origin Bio-Active Compounds, Intestinal Functionality, and Microbiome.",
        "revista": "Nutrients",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33105549/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_canela",
    nombre: "Canela",
    aliases: ["canela"],
    categorias: ["Condimentos y Aditivos"],
    emoji: "🌿",
    rating: "A",
    kcal: 247, carbs: 80.6, azucares: 2.2, proteinas: 4, grasas: 1.2, grasasSat: 0.3, fibra: 53.1, sodio: 0.01,
    motivo: "La canela es una especia excelente y muy saludable (Clasificación A). Numerosos estudios científicos demuestran su eficacia terapéutica complementaria, especialmente en la mejora del control de la glucemia y de los niveles de lípidos en personas con diabetes tipo 2 [1, 2, 3, 4]. Su uso como endulzante natural ayuda a reducir el consumo de azúcares añadidos, aportando además una gran cantidad de compuestos antioxidantes y fibra.",
    estudios: [
      {
        "pmid": "37818728",
        "titulo": "The effect of cinnamon supplementation on glycemic control in patients with type 2 diabetes mellitus: An updated systematic review and dose-response meta-analysis of randomized controlled trials.",
        "revista": "Phytotherapy research : PTR",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37818728/"
      },
      {
        "pmid": "35807953",
        "titulo": "Cinnamon as a Complementary Therapeutic Approach for Dysglycemia and Dyslipidemia Control in Type 2 Diabetes Mellitus and Its Molecular Mechanism of Action: A Review.",
        "revista": "Nutrients",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35807953/"
      },
      {
        "pmid": "14633804",
        "titulo": "Cinnamon improves glucose and lipids of people with type 2 diabetes.",
        "revista": "Diabetes care",
        "anio": "2003",
        "url": "https://pubmed.ncbi.nlm.nih.gov/14633804/"
      },
      {
        "pmid": "24019277",
        "titulo": "Cinnamon use in type 2 diabetes: an updated systematic review and meta-analysis.",
        "revista": "Annals of family medicine",
        "anio": "2013",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24019277/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_carne_de_cerdo",
    nombre: "Carne de cerdo",
    aliases: ["carne de cerdo"],
    categorias: ["Cárnicos", "Proteínas"],
    emoji: "🥩",
    rating: "C",
    kcal: 160, carbs: 0, azucares: 0, proteinas: 20, grasas: 8.5, grasasSat: 3, fibra: 0, sodio: 65,
    motivo: "La carne de cerdo está clasificada dentro de las carnes rojas. Aunque representa una fuente importante de proteínas de alto valor biológico, aminoácidos esenciales, vitaminas (como la B12) y minerales, un consumo elevado de carne roja se ha asociado de manera consistente con un incremento en el riesgo de padecer diversas enfermedades crónicas [1].",
    estudios: [
      {
        "pmid": "27597529",
        "titulo": "Potential health hazards of eating red meat.",
        "revista": "Journal of internal medicine",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27597529/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pechuga de pollo",
        emoji: "🐔", mejor: true,
        kcal: 110, carbs: 0, azucares: 0, proteinas: 23, grasas: 1.2, grasasSat: 0.3, fibra: 0, sodio: 65,
        porque: "Se trata de una carne blanca con un contenido lipídico y de grasas saturadas drásticamente inferior, lo que disminuye el riesgo cardiovascular asociado al consumo regular de carnes rojas [1]."
      },
      {
        nombre: "Lentejas cocidas",
        emoji: "🧆", mejor: true,
        kcal: 116, carbs: 20, azucares: 0.3, proteinas: 9, grasas: 0.4, grasasSat: 0.1, fibra: 7.9, sodio: 10,
        porque: "Aportan proteínas de origen vegetal y un alto contenido en fibra alimentaria, careciendo por completo de grasas saturadas y colesterol."
      }
    ]
  },
  {
    id: "ia_cebolla",
    nombre: "Cebolla",
    aliases: ["cebolla"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🧅",
    rating: "A",
    kcal: 40, carbs: 9.34, azucares: 4.24, proteinas: 1.1, grasas: 0.1, grasasSat: 0.04, fibra: 1.7, sodio: 4,
    motivo: "La cebolla es una hortaliza con un perfil nutricional excelente, caracterizada por su bajo aporte calórico y su riqueza en fibra, vitaminas (como la vitamina C y B6) y minerales (potasio, manganeso). Es especialmente valorada por su contenido en compuestos bioactivos, como los flavonoides (por ejemplo, la quercetina) y los compuestos azufrados, a los que se atribuyen gran parte de sus beneficios para la salud. Estudios sugieren que extractos de cebolla pueden contribuir a la reducción del colesterol LDL en voluntarios sanos [1]. Además, es una fuente rica en flavonoides, compuestos vegetales asociados con la salud cardiovascular [2]. Su perfil fitoquímico y farmacológico ha sido ampliamente revisado, destacando sus propiedades beneficiosas [3].",
    estudios: [
      {
        "pmid": "39203947",
        "titulo": "LDL-Cholesterol-Lowering Effects of a Dietary Supplement Containing Onion and Garlic Extract Used in Healthy Volunteers.",
        "revista": "Nutrients",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39203947/"
      },
      {
        "pmid": "18296359",
        "titulo": "Vegetable flavonoids and cardiovascular disease.",
        "revista": "Asia Pacific journal of clinical nutrition",
        "anio": "2008",
        "url": "https://pubmed.ncbi.nlm.nih.gov/18296359/"
      },
      {
        "pmid": "38262524",
        "titulo": "An ethnopharmacological, phytochemical, and pharmacological overview of onion (Allium cepa L.).",
        "revista": "Journal of ethnopharmacology",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38262524/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_cerezas",
    nombre: "Cerezas",
    aliases: ["cerezas"],
    categorias: ["Frutas"],
    emoji: "🍒",
    rating: "A",
    kcal: 63, carbs: 16, azucares: 12.8, proteinas: 1.1, grasas: 0.2, grasasSat: 0.04, fibra: 2.1, sodio: 1,
    motivo: "Las cerezas son una fruta con alta densidad nutricional, rica en fibra, potasio y antioxidantes como las antocianinas. Su consumo se asocia con una reducción del estrés oxidativo y la inflamación, e incluso contienen fitomelatonina que puede favorecer el descanso y la recuperación [1][2].",
    estudios: [
      {
        "pmid": "30979048",
        "titulo": "Sleep and Nutrition Interactions: Implications for Athletes.",
        "revista": "Nutrients",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30979048/"
      },
      {
        "pmid": "28696985",
        "titulo": "Tart Cherry Juice in Athletes: A Literature Review and Commentary.",
        "revista": "Current sports medicine reports",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28696985/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_chorizo",
    nombre: "Chorizo",
    aliases: ["chorizo"],
    categorias: ["Cárnicos", "Proteínas"],
    emoji: "🥓",
    rating: "E",
    kcal: 455, carbs: 1.9, azucares: 0.8, proteinas: 24.1, grasas: 38.3, grasasSat: 14.5, fibra: 0, sodio: 1600,
    motivo: "El chorizo es una carne procesada de alto valor calórico, rica en grasas saturadas y sodio. Su consumo habitual se enmarca en patrones de dieta occidental [1], y el consumo de carne procesada y roja está asociado a un mayor riesgo de enfermedades cardiovasculares y diabetes [2], además de otros riesgos para la salud [3]. La IARC (OMS) clasifica la carne procesada como carcinógena para las personas (grupo 1): hay evidencia suficiente de que causa cáncer colorrectal [4]. En los metaanálisis, un consumo alto se asocia con un 18 % más de cáncer colorrectal, un 21 % más de colon, un 22 % más de recto y un 12 % más de pulmón [5]. El riesgo aumenta con la cantidad y no se conoce un nivel de consumo sin riesgo. Por eso lo calificamos E: lo recomendable es no incluirlo en la alimentación habitual.",
    estudios: [
      {
        "pmid": "37375654",
        "titulo": "Global Impacts of Western Diet and Its Effects on Metabolism and Health: A Narrative Review.",
        "revista": "Nutrients",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37375654/"
      },
      {
        "pmid": "37264855",
        "titulo": "Red meat consumption, cardiovascular diseases, and diabetes: a systematic review and meta-analysis.",
        "revista": "European heart journal",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37264855/"
      },
      {
        "pmid": "26780279",
        "titulo": "Health Risks Associated with Meat Consumption: A Review of Epidemiological Studies.",
        "revista": "International journal for vitamin and nutrition research. Internationale Zeitschrift fur Vitamin- und Ernahrungsforschung. Journal international de vitaminologie et de nutrition",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26780279/"
      },
      {
        "pmid": "26514947",
        "titulo": "Carcinogenicity of consumption of red and processed meat.",
        "revista": "The Lancet. Oncology",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26514947/"
      },
      {
        "pmid": "34455534",
        "titulo": "Consumption of red meat and processed meat and cancer incidence: a systematic review and meta-analysis of prospective studies.",
        "revista": "European journal of epidemiology",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34455534/"
      }
    ],
    sustitutos: [
      {
        nombre: "Lomo embuchado",
        emoji: "🥩", mejor: true,
        kcal: 225, carbs: 0.8, azucares: 0.5, proteinas: 38, grasas: 8, grasasSat: 2.8, fibra: 0, sodio: 1200,
        porque: "Aporta un nivel de proteína significativamente mayor y casi un 80% menos de grasas totales y saturadas en comparación con el chorizo."
      },
      {
        nombre: "Pechuga de pavo extra",
        emoji: "🍗", mejor: true,
        kcal: 105, carbs: 1.2, azucares: 0.8, proteinas: 22, grasas: 1.5, grasasSat: 0.5, fibra: 0, sodio: 700,
        porque: "Es una opción cárnica magra, con mínimo aporte de grasas saturadas y la mitad de sodio que el chorizo."
      }
    ]
  },
  {
    id: "ia_coco",
    nombre: "Coco",
    aliases: ["coco"],
    categorias: ["Frutas", "Grasas"],
    emoji: "🥥",
    rating: "C",
    kcal: 354, carbs: 15.2, azucares: 6.2, proteinas: 3.3, grasas: 33.5, grasasSat: 29.7, fibra: 9, sodio: 20,
    motivo: "El coco fresco aporta un excelente contenido de fibra dietética y minerales, pero destaca por una densidad calórica muy alta y un contenido de grasas saturadas superior al 85% de su grasa total [1]. Aunque incluye triglicéridos de cadena media como el ácido láurico [1], la evidencia actual sugiere moderación en su consumo debido a sus potenciales efectos sobre el perfil lipídico cardiometabólico [2].",
    estudios: [
      {
        "pmid": "33022082",
        "titulo": "Chemical composition and health benefits of coconut oil: an overview.",
        "revista": "Journal of the science of food and agriculture",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33022082/"
      },
      {
        "pmid": "37364144",
        "titulo": "Coconut oil: an overview of cardiometabolic effects and the public health burden of misinformation.",
        "revista": "Archives of endocrinology and metabolism",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37364144/"
      }
    ],
    sustitutos: [
      {
        nombre: "Aguacate",
        emoji: "🥑", mejor: true,
        kcal: 160, carbs: 8.5, azucares: 0.7, proteinas: 2, grasas: 14.7, grasasSat: 2.1, fibra: 6.7, sodio: 7,
        porque: "Aporta grasas monoinsaturadas cardiosaludables, rica cantidad de fibra y un contenido de grasas saturadas sensiblemente menor."
      },
      {
        nombre: "Almendras",
        emoji: "🥜", mejor: true,
        kcal: 579, carbs: 21.6, azucares: 4.4, proteinas: 21.2, grasas: 49.9, grasasSat: 3.8, fibra: 12.5, sodio: 1,
        porque: "Ofrecen un perfil lipídico más favorable rico en grasas insaturadas, además de aportar mayor cantidad de proteínas y fibra."
      }
    ]
  },
  {
    id: "ia_crema_de_cacahuete",
    nombre: "Crema de cacahuete (100% cacahuete natural)",
    aliases: ["crema de cacahuete", "crema de cacahuete (100% cacahuete natural)", "crema de cacahuete 100% natural"],
    categorias: ["Untables"],
    emoji: "🥜",
    rating: "B",
    kcal: 588, carbs: 20, azucares: 5, proteinas: 25, grasas: 50, grasasSat: 10, fibra: 8, sodio: 5,
    motivo: "La crema de cacahuete natural (100% cacahuete, sin azúcares ni aceites añadidos) es una excelente fuente de proteínas vegetales [1], fibra dietética y grasas saludables, principalmente monoinsaturadas y poliinsaturadas, que son beneficiosas para la salud cardiovascular y el perfil lipídico [2]. Los cacahuetes, aunque legumbres, comparten muchas propiedades nutricionales con los frutos secos y poseen compuestos bioactivos con potencial nutracéutico [3]. Aporta vitaminas como la E y del grupo B, y minerales como el magnesio, fósforo y zinc. Sin embargo, su alta densidad calórica exige moderación en las porciones. Es crucial destacar que esta calificación se refiere a la crema de cacahuete 100% natural; las versiones comerciales con azúcares añadidos, aceites hidrogenados (como el de palma) o alto contenido de sodio verían su calificación reducida significativamente, ya que el consumo excesivo de azúcares y grasas de baja calidad puede tener efectos negativos en la salud metabólica [4, 2].",
    estudios: [
      {
        "pmid": "38626029",
        "titulo": "Common questions and misconceptions about protein supplementation: what does the scientific evidence really show?",
        "revista": "Journal of the International Society of Sports Nutrition",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38626029/"
      },
      {
        "pmid": "33945244",
        "titulo": "The Effect of Diet on Cardiovascular Disease and Lipid and Lipoprotein Levels.",
        "revista": "",
        "anio": "2000",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33945244/"
      },
      {
        "pmid": "34579146",
        "titulo": "Nuts: Natural Pleiotropic Nutraceuticals.",
        "revista": "Nutrients",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34579146/"
      },
      {
        "pmid": "30122560",
        "titulo": "Dietary carbohydrate intake and mortality: a prospective cohort study and meta-analysis.",
        "revista": "The Lancet. Public health",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30122560/"
      }
    ],
    sustitutos: [
      {
        nombre: "Aceite de Oliva Virgen Extra (AOVE)",
        emoji: "🫒", mejor: true,
        kcal: 884, carbs: 0, azucares: 0, proteinas: 0, grasas: 100, grasasSat: 14, fibra: 0, sodio: 0,
        porque: "Es una grasa monoinsaturada pura, pilar de la dieta mediterránea. Muy rico en ácido oleico y antioxidantes (polifenoles), con demostrados beneficios cardiovasculares y antiinflamatorios [2]. A diferencia de la crema de cacahuete, carece de azúcares y sodio. Si bien no es un sustituto directo en textura o sabor, es una opción superior para incorporar grasas saludables en la dieta como aderezo o para untar."
      },
      {
        nombre: "Crema de almendras natural (100% almendras)",
        emoji: "🌰", mejor: false,
        kcal: 600, carbs: 20, azucares: 5, proteinas: 21, grasas: 53, grasasSat: 4, fibra: 12, sodio: 5,
        porque: "Ofrece un perfil nutricional similar, pero a menudo con menos grasas saturadas y una mayor cantidad de fibra. Es rica en vitamina E y otros micronutrientes. Al igual que la crema de cacahuete, es una excelente fuente de grasas saludables, proteínas y fibra, y es fundamental elegir versiones 100% almendras sin aditivos."
      }
    ]
  },
  {
    id: "ia_curry_en_polvo",
    nombre: "Curry en polvo",
    aliases: ["curry en polvo"],
    categorias: ["Condimentos y Aditivos"],
    emoji: "🌶️",
    rating: "A",
    kcal: 325, carbs: 58, azucares: 3.1, proteinas: 12.7, grasas: 13.8, grasasSat: 2.3, fibra: 33.2, sodio: 52,
    motivo: "El curry en polvo es una mezcla de especias con un perfil nutricional muy interesante cuando se consume en las cantidades habituales. Aunque su valor calórico por 100g pueda parecer alto, se utiliza en pequeñas dosis. Destaca por su alto contenido en fibra. Uno de sus componentes principales es la cúrcuma, cuya sustancia activa, la curcumina, ha sido objeto de numerosos estudios por sus propiedades antioxidantes y antiinflamatorias, y su potencial en la prevención y tratamiento del cáncer en estudios de laboratorio [1], [2], [3], [4]. Sin embargo, sus efectos en humanos aún requieren confirmación en estudios clínicos [1]. Su bajo aporte de sodio (si no tiene sal añadida) y la riqueza en compuestos bioactivos lo convierten en un excelente condimento para mejorar el sabor y valor nutricional de las comidas.",
    estudios: [
      {
        "pmid": "27837604",
        "titulo": "Curcumin (Turmeric) and cancer.",
        "revista": "Journal of B.U.ON. : official journal of the Balkan Union of Oncology",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27837604/"
      },
      {
        "pmid": "20955148",
        "titulo": "The targets of curcumin.",
        "revista": "Current drug targets",
        "anio": "2011",
        "url": "https://pubmed.ncbi.nlm.nih.gov/20955148/"
      },
      {
        "pmid": "22566109",
        "titulo": "Curcumin--from molecule to biological function.",
        "revista": "Angewandte Chemie (International ed. in English)",
        "anio": "2012",
        "url": "https://pubmed.ncbi.nlm.nih.gov/22566109/"
      },
      {
        "pmid": "6993103",
        "titulo": "Turmeric--chemistry, technology, and quality.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "1980",
        "url": "https://pubmed.ncbi.nlm.nih.gov/6993103/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_datiles",
    nombre: "Dátiles",
    aliases: ["datiles", "dátiles"],
    categorias: ["Frutas"],
    emoji: "🌴",
    rating: "B",
    kcal: 282, carbs: 75, azucares: 66, proteinas: 2.5, grasas: 0.4, grasasSat: 0.04, fibra: 8, sodio: 2,
    motivo: "Los dátiles son una fuente natural de energía, ricos en azúcares naturales pero también en fibra dietética, lo que ayuda a moderar la absorción de dichos azúcares. Aportan vitaminas, minerales y son notablemente ricos en polifenoles, especialmente flavonoides, que pueden tener efectos beneficiosos sobre la salud vascular [1]. Su valor nutricional y potencial terapéutico son bien documentados [2, 3]. Dada su alta concentración de azúcares y calorías, se recomienda un consumo moderado, especialmente para personas con diabetes o aquellas que buscan controlar su ingesta calórica.",
    estudios: [
      {
        "pmid": "33925062",
        "titulo": "Date Palm Fruit (Phoenix dactylifera): Effects on Vascular Health and Future Research Directions.",
        "revista": "International journal of molecular sciences",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33925062/"
      },
      {
        "pmid": "38611330",
        "titulo": "An Overview of Date (Phoenix dactylifera) Fruits as an Important Global Food Resource.",
        "revista": "Foods (Basel, Switzerland)",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38611330/"
      },
      {
        "pmid": "42011224",
        "titulo": "Nutraceuticals of Phoenix dactylifera L.: Physicochemistry, Nutritional Value and Therapeutic Potential.",
        "revista": "Drug design, development and therapy",
        "anio": "2026",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42011224/"
      }
    ],
    sustitutos: [
      {
        nombre: "Manzana",
        emoji: "🍎", mejor: true,
        kcal: 52, carbs: 14, azucares: 10, proteinas: 0.3, grasas: 0.2, grasasSat: 0, fibra: 2.4, sodio: 1,
        porque: "Ofrece dulzor y fibra con un contenido calórico y de azúcares significativamente menor por cada 100g, contribuyendo a la saciedad. Es una excelente opción para quienes buscan reducir la ingesta de azúcares concentrados pero desean disfrutar de una fruta dulce y nutritiva."
      }
    ]
  },
  {
    id: "ia_garbanzos",
    nombre: "Garbanzos (cocidos)",
    aliases: ["garbanzos", "garbanzos (cocidos)"],
    categorias: ["Proteína vegetal"],
    emoji: "🫘",
    rating: "A",
    kcal: 164, carbs: 27.4, azucares: 4.8, proteinas: 8.9, grasas: 2.6, grasasSat: 0.3, fibra: 7.6, sodio: 0.01,
    motivo: "Los garbanzos son un alimento de perfil nutricional excelente (calificación A). Destacan por ser una gran fuente de proteínas de origen vegetal con un buen balance de aminoácidos esenciales, carbohidratos de absorción lenta y un alto contenido en fibra dietética [1]. Además, su contenido en grasas es bajo y consiste principalmente en ácidos grasos insaturados cardiosaludables [1].",
    estudios: [
      {
        "pmid": "22916806",
        "titulo": "Nutritional quality and health benefits of chickpea (Cicer arietinum L.): a review.",
        "revista": "The British journal of nutrition",
        "anio": "2012",
        "url": "https://pubmed.ncbi.nlm.nih.gov/22916806/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_granada",
    nombre: "Granada",
    aliases: ["granada"],
    categorias: ["Frutas"],
    emoji: "🍇",
    rating: "A",
    kcal: 83, carbs: 19, azucares: 14, proteinas: 1.7, grasas: 1.2, grasasSat: 0.1, fibra: 4, sodio: 3,
    motivo: "La granada es una fruta excepcionalmente saludable, rica en fibra, vitaminas (como la vitamina C y K), y minerales esenciales (potasio, fósforo, magnesio, calcio). Su alto contenido en polifenoles, incluyendo flavonoides, ácidos fenólicos y taninos, le confiere potentes propiedades antioxidantes y antiinflamatorias, contribuyendo a la categoría de 'alimento funcional' con efectos terapéuticos [1]. Estudios sugieren que su consumo puede ofrecer beneficios cardiovasculares, como la reducción del grosor de la íntima-media carotídea, la presión arterial y la oxidación del colesterol LDL [2]. Es una excelente opción para una dieta equilibrada y la prevención del envejecimiento inflamatorio [1].",
    estudios: [
      {
        "pmid": "39275022",
        "titulo": "Pomegranate (Punica granatum L.) Extract Effects on Inflammaging.",
        "revista": "Molecules (Basel, Switzerland)",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39275022/"
      },
      {
        "pmid": "15158307",
        "titulo": "Pomegranate juice consumption for 3 years by patients with carotid artery stenosis reduces common carotid intima-media thickness, blood pressure and LDL oxidation.",
        "revista": "Clinical nutrition (Edinburgh, Scotland)",
        "anio": "2004",
        "url": "https://pubmed.ncbi.nlm.nih.gov/15158307/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_harina_de_avena_integral",
    nombre: "Harina de avena integral",
    aliases: ["harina de avena integral"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "A",
    kcal: 361, carbs: 62, azucares: 1.1, proteinas: 13.5, grasas: 6.5, grasasSat: 1.2, fibra: 10, sodio: 0,
    motivo: "La harina de avena integral es un alimento de excelente calidad nutricional. Destaca por tener un bajo índice glucémico en comparación con otros cereales refinados, gracias a la presencia de fibra soluble (especialmente betaglucanos), proteínas y compuestos fenólicos que mitigan la respuesta glucémica [1]. Asimismo, la ingesta de betaglucanos procedentes de la avena está clínicamente respaldada por sus efectos beneficiosos en la salud cardiovascular y la regulación del colesterol [2].",
    estudios: [
      {
        "pmid": "34200160",
        "titulo": "Oat-Based Foods: Chemical Constituents, Glycemic Index, and the Effect of Processing.",
        "revista": "Foods (Basel, Switzerland)",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34200160/"
      },
      {
        "pmid": "32728751",
        "titulo": "Global review of heart health claims for oat beta-glucan products.",
        "revista": "Nutrition reviews",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32728751/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_harina_de_garbanzo",
    nombre: "Harina de garbanzo",
    aliases: ["harina de garbanzo"],
    categorias: ["Proteína vegetal"],
    emoji: "🧆",
    rating: "A",
    kcal: 367, carbs: 58, azucares: 10, proteinas: 22, grasas: 6, grasasSat: 0.6, fibra: 10, sodio: 0.06,
    motivo: "La harina de garbanzo es una excelente fuente de proteínas y fibra vegetal de alta calidad. Su consumo generalizado ha experimentado un notable aumento como reflejo de sus beneficios nutricionales [1]. Además, su adición o uso sustitutivo en productos horneados destaca por optimizar las propiedades glucémicas de las preparaciones en comparación con las harinas de cereales convencionales [2].",
    estudios: [
      {
        "pmid": "38004178",
        "titulo": "UK Chickpea Consumption Doubled from 2008/09-2018/19.",
        "revista": "Nutrients",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38004178/"
      },
      {
        "pmid": "25829607",
        "titulo": "Organoleptic and glycemic properties of chickpea-wheat composite breads.",
        "revista": "Journal of food science and technology",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25829607/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_harina_de_maiz",
    nombre: "Harina de maíz",
    aliases: ["harina de maíz"],
    categorias: ["Cereales"],
    emoji: "🌽",
    rating: "B",
    kcal: 361, carbs: 76.8, azucares: 0.6, proteinas: 6.9, grasas: 1.8, grasasSat: 0.3, fibra: 3.9, sodio: 5,
    motivo: "La harina de maíz es una fuente básica de energía a base de carbohidratos complejos y es naturalmente libre de gluten [1]. Aunque el procesamiento tradicional o refinado reduce la fibra del grano entero [2], las políticas de fortificación de la harina de maíz con nutrientes esenciales como el ácido fólico son ampliamente reconocidas para prevenir defectos del tubo neural [3]. Mantiene un buen perfil nutricional por su reducido contenido de grasas saturadas, azúcares añadidos y sodio.",
    estudios: [
      {
        "pmid": "24650320",
        "titulo": "Global maize production, utilization, and consumption.",
        "revista": "Annals of the New York Academy of Sciences",
        "anio": "2014",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24650320/"
      },
      {
        "pmid": "24329576",
        "titulo": "Processing maize flour and corn meal food products.",
        "revista": "Annals of the New York Academy of Sciences",
        "anio": "2014",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24329576/"
      },
      {
        "pmid": "36882610",
        "titulo": "Neural tube defects: a review of global prevalence, causes, and primary prevention.",
        "revista": "Child's nervous system : ChNS : official journal of the International Society for Pediatric Neurosurgery",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36882610/"
      }
    ],
    sustitutos: [
      {
        nombre: "Harina de avena integral",
        emoji: "🌾", mejor: true,
        kcal: 370, carbs: 60, azucares: 1.1, proteinas: 14, grasas: 6.9, grasasSat: 1.2, fibra: 10, sodio: 2,
        porque: "Aporta un mayor contenido de fibra soluble (beta-glucanos) y casi el doble de proteína, favoreciendo un mejor control del índice glucémico y la saciedad."
      },
      {
        nombre: "Harina de garbanzo",
        emoji: "🧆", mejor: true,
        kcal: 387, carbs: 58, azucares: 10.7, proteinas: 22, grasas: 6.7, grasasSat: 0.7, fibra: 10, sodio: 6,
        porque: "Proporciona una cantidad considerablemente superior de proteína vegetal y fibra, ideal para enriquecer nutricionalmente las elaboraciones y mantener niveles estables de glucosa."
      }
    ]
  },
  {
    id: "ia_harina_de_trigo",
    nombre: "Harina de trigo",
    aliases: ["harina de trigo"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "C",
    kcal: 364, carbs: 76.3, azucares: 0.3, proteinas: 10.3, grasas: 1, grasasSat: 0.2, fibra: 2.7, sodio: 2,
    motivo: "La harina de trigo refinada es una fuente concentrada de carbohidratos, pero su proceso de molienda elimina gran parte de la fibra, vitaminas y minerales presentes en el grano entero. Esto resulta en un menor aporte de fibra y un índice glucémico más elevado en comparación con las opciones integrales. Aunque puede estar fortificada con nutrientes como el ácido fólico, importante para la prevención de defectos del tubo neural [1, 2], carece de los beneficios digestivos y de saciedad que ofrece la fibra presente en las harinas integrales [3].",
    estudios: [
      {
        "pmid": "36882610",
        "titulo": "Neural tube defects: a review of global prevalence, causes, and primary prevention.",
        "revista": "Child's nervous system : ChNS : official journal of the International Society for Pediatric Neurosurgery",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36882610/"
      },
      {
        "pmid": "31554122",
        "titulo": "Flour fortification for nutritional and health improvement: A review.",
        "revista": "Food research international (Ottawa, Ont.)",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31554122/"
      },
      {
        "pmid": "33337058",
        "titulo": "Understanding whole-wheat flour and its effect in breads: A review.",
        "revista": "Comprehensive reviews in food science and food safety",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33337058/"
      }
    ],
    sustitutos: [
      {
        nombre: "Harina integral de trigo",
        emoji: "🌾", mejor: true,
        kcal: 340, carbs: 70, azucares: 0.4, proteinas: 13, grasas: 2.5, grasasSat: 0.4, fibra: 12, sodio: 2,
        porque: "Contiene el grano de trigo completo, lo que significa que aporta significativamente más fibra dietética, vitaminas del grupo B, antioxidantes y minerales como hierro y magnesio. Esto mejora la digestión, prolonga la saciedad y ayuda a mantener niveles de glucosa en sangre más estables en comparación con la harina refinada [3]."
      },
      {
        nombre: "Harina de avena",
        emoji: "🥣", mejor: true,
        kcal: 389, carbs: 68, azucares: 1.1, proteinas: 13.5, grasas: 7, grasasSat: 1.2, fibra: 10, sodio: 3,
        porque: "Es rica en fibra soluble, especialmente betaglucanos, que contribuyen a reducir el colesterol LDL y a regular los niveles de azúcar en sangre. Además, ofrece un mayor aporte de proteínas y grasas saludables que la harina de trigo refinada, y es una buena opción para aquellos que buscan alternativas sin gluten (si está certificada)."
      }
    ]
  },
  {
    id: "ia_harina_de_trigo_integral",
    nombre: "Harina de trigo integral",
    aliases: ["harina de trigo integral", "harina integral"],
    categorias: ["Cereales", "Proteína vegetal"],
    emoji: "🌾",
    rating: "A",
    kcal: 340, carbs: 65, azucares: 1, proteinas: 13, grasas: 2.5, grasasSat: 0.4, fibra: 12, sodio: 3,
    motivo: "La harina de trigo integral es una excelente fuente de fibra dietética, que es crucial para la salud digestiva, el control del azúcar en sangre y la sensación de saciedad. A diferencia de la harina refinada, conserva el salvado y el germen, lo que la hace rica en vitaminas del grupo B, minerales como hierro, magnesio y zinc, y antioxidantes. Su consumo se asocia con un patrón dietético más saludable y se alinea con dietas con efectos antiinflamatorios y beneficios para la salud cardiovascular [1, 2]. Además, su perfil nutricional es beneficioso para la nutrición general, incluyendo periodos como el embarazo y la lactancia, donde los cereales integrales son recomendados [3].",
    estudios: [
      {
        "pmid": "39411832",
        "titulo": "Overview of anti-inflammatory diets and their promising effects on non-communicable diseases.",
        "revista": "The British journal of nutrition",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39411832/"
      },
      {
        "pmid": "29496410",
        "titulo": "Plant-based diets and cardiovascular health.",
        "revista": "Trends in cardiovascular medicine",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29496410/"
      },
      {
        "pmid": "34968458",
        "titulo": "The importance of nutrition in pregnancy and lactation: lifelong consequences.",
        "revista": "American journal of obstetrics and gynecology",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34968458/"
      }
    ],
    sustitutos: [
      {
        nombre: "Harina de avena integral",
        emoji: "🥣", mejor: true,
        kcal: 389, carbs: 66, azucares: 1.7, proteinas: 16.9, grasas: 6.9, grasasSat: 1.2, fibra: 10.6, sodio: 4,
        porque: "La harina de avena integral es otra excelente opción de cereal completo, conocida por su alto contenido de beta-glucanos, un tipo de fibra soluble que contribuye a la salud cardiovascular y a la regulación del colesterol. Ofrece un perfil nutricional similar al trigo integral, siendo una buena fuente de proteínas, vitaminas y minerales."
      },
      {
        nombre: "Harina de espelta integral",
        emoji: "🍞", mejor: true,
        kcal: 338, carbs: 63, azucares: 1, proteinas: 14.6, grasas: 2.4, grasasSat: 0.4, fibra: 10.7, sodio: 5,
        porque: "La espelta es un grano antiguo con un perfil nutricional muy similar al trigo, pero a menudo se percibe como más fácil de digerir para algunas personas. Como harina integral, mantiene todos sus nutrientes, incluyendo fibra, proteínas y micronutrientes, siendo una alternativa muy saludable para la panificación y otras preparaciones."
      }
    ]
  },
  {
    id: "ia_huevo_de_codorniz",
    nombre: "Huevo de codorniz",
    aliases: ["huevo de codorniz"],
    categorias: ["Proteínas"],
    emoji: "🥚",
    rating: "B",
    kcal: 158, carbs: 0.4, azucares: 0.4, proteinas: 13.1, grasas: 11.1, grasasSat: 3.6, fibra: 0, sodio: 0.14,
    motivo: "El huevo de codorniz es un alimento de buena calidad nutricional gracias a su aporte de proteínas de alto valor biológico y ácidos grasos esenciales, con un elevado potencial nutricional y funcional descrito en la literatura [1]. Lo calificamos B por el colesterol: por 100 g concentra en torno a 840 mg (un huevo de unos 10 g aporta unos 85 mg), más que el huevo de gallina, y el colesterol dietético cuenta dentro de la ingesta diaria [2] y se ha relacionado con la mortalidad en los metaanálisis más recientes [3]. Con moderación, como parte de una alimentación equilibrada.",
    estudios: [
      {
        "pmid": "36564868",
        "titulo": "Characterization of quail egg powders obtained by liquid egg drying and foam-mat drying.",
        "revista": "Journal of the science of food and agriculture",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36564868/"
      },
      {
        "pmid": "31838890",
        "titulo": "Dietary Cholesterol and Cardiovascular Risk: A Science Advisory From the American Heart Association.",
        "revista": "Circulation",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31838890/"
      },
      {
        "pmid": "35360933",
        "titulo": "Associations of Dietary Cholesterol, Serum Cholesterol, and Egg Consumption With Overall and Cause-Specific Mortality: Systematic Review and Updated Meta-Analysis.",
        "revista": "Circulation",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35360933/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_jamon_cocido",
    nombre: "Jamón cocido",
    aliases: ["jamón cocido"],
    categorias: ["Cárnicos", "Proteínas"],
    emoji: "🥓",
    rating: "E",
    kcal: 105, carbs: 1.5, azucares: 1, proteinas: 17.5, grasas: 3, grasasSat: 1.1, fibra: 0, sodio: 900,
    motivo: "Aunque aporta proteínas de buen valor biológico y un nivel moderado de calorías y grasas, el jamón cocido es carne procesada: suele contener mucho sodio y aditivos como nitritos y fosfatos, cuyo consumo habitual se vincula con diversos riesgos para la salud [1][2]. La IARC (OMS) clasifica la carne procesada como carcinógena para las personas (grupo 1): hay evidencia suficiente de que causa cáncer colorrectal [4]. En los metaanálisis, un consumo alto se asocia con un 18 % más de cáncer colorrectal, un 21 % más de colon, un 22 % más de recto y un 12 % más de pulmón [5]. El riesgo aumenta con la cantidad y no se conoce un nivel de consumo sin riesgo. Por eso lo calificamos E: lo recomendable es no incluirlo en la alimentación habitual, y la calidad global de la dieta pesa más que cualquier alimento aislado [3].",
    estudios: [
      {
        "pmid": "27597529",
        "titulo": "Potential health hazards of eating red meat.",
        "revista": "Journal of internal medicine",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27597529/"
      },
      {
        "pmid": "26621069",
        "titulo": "Processed meat: the real villain?",
        "revista": "The Proceedings of the Nutrition Society",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26621069/"
      },
      {
        "pmid": "34836809",
        "titulo": "Review: Quality of animal-source foods.",
        "revista": "Animal : an international journal of animal bioscience",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34836809/"
      },
      {
        "pmid": "26514947",
        "titulo": "Carcinogenicity of consumption of red and processed meat.",
        "revista": "The Lancet. Oncology",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26514947/"
      },
      {
        "pmid": "34455534",
        "titulo": "Consumption of red meat and processed meat and cancer incidence: a systematic review and meta-analysis of prospective studies.",
        "revista": "European journal of epidemiology",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34455534/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pechuga de pollo a la plancha",
        emoji: "🍗", mejor: true,
        kcal: 120, carbs: 0, azucares: 0, proteinas: 23, grasas: 2.5, grasasSat: 0.7, fibra: 0, sodio: 70,
        porque: "Es una carne fresca y magra con un aporte proteico superior, totalmente libre de aditivos nitrificantes y con un contenido de sodio notablemente menor."
      },
      {
        nombre: "Lomo de cerdo a la plancha",
        emoji: "🥩", mejor: true,
        kcal: 140, carbs: 0, azucares: 0, proteinas: 22, grasas: 5, grasasSat: 1.8, fibra: 0, sodio: 65,
        porque: "Proporciona la misma fuente de proteína animal que el jamón cocido pero en su forma fresca y no procesada, evitando conservantes, azúcares añadidos y exceso de sal."
      }
    ]
  },
  {
    id: "ia_jengibre",
    nombre: "Jengibre",
    aliases: ["jengibre"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🫚",
    rating: "A",
    kcal: 80, carbs: 18, azucares: 1.7, proteinas: 1.8, grasas: 0.8, grasasSat: 0.2, fibra: 2, sodio: 13,
    motivo: "El jengibre es un alimento de calificación A por su excepcional perfil nutricional y sus múltiples beneficios para la salud. Es bajo en calorías y grasas, y aporta una cantidad moderada de fibra. Su principal valor reside en sus compuestos bioactivos, como los gingeroles y shogaoles [1], responsables de sus potentes propiedades antioxidantes y antiinflamatorias [2]. Estudios demuestran su potencial para mejorar la calidad de vida en pacientes con enfermedades inflamatorias como la colitis ulcerosa, la enfermedad de Crohn y la artritis reumatoide [2]. Además, se le reconoce como una fuente prometedora de agentes beneficiosos para la salud [3] y se ha investigado su uso en el manejo de la diabetes mellitus [4].",
    estudios: [
      {
        "pmid": "26228533",
        "titulo": "Gingerols and shogaols: Important nutraceutical principles from ginger.",
        "revista": "Phytochemistry",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26228533/"
      },
      {
        "pmid": "36364048",
        "titulo": "Effect of Ginger on Inflammatory Diseases.",
        "revista": "Molecules (Basel, Switzerland)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36364048/"
      },
      {
        "pmid": "32954562",
        "titulo": "Ginger (Zingiber officinale Rosc.) and its bioactive components are potential resources for health beneficial agents.",
        "revista": "Phytotherapy research : PTR",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32954562/"
      },
      {
        "pmid": "37240430",
        "titulo": "The Management of Diabetes Mellitus Using Medicinal Plants and Vitamins.",
        "revista": "International journal of molecular sciences",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37240430/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_lentejas",
    nombre: "Lentejas",
    aliases: ["lentejas"],
    categorias: ["Proteína vegetal"],
    emoji: "🫘",
    rating: "A",
    kcal: 352, carbs: 63.4, azucares: 2, proteinas: 24.6, grasas: 1.1, grasasSat: 0.2, fibra: 10.7, sodio: 0.01,
    motivo: "Las lentejas son un alimento excelente de origen vegetal, con un perfil nutricional excepcional rico en proteínas y fibra. Destacan por su gran aporte de fitoquímicos como polifenoles, saponinas y fitosteroles con amplios beneficios para la salud [1]. Además, se ha demostrado que poseen efectos antiinflamatorios y antimicrobianos [2], siendo una de las legumbres clave en las estrategias de biofortificación proteica para mejorar la salud humana global [3].",
    estudios: [
      {
        "pmid": "36297337",
        "titulo": "Polyphenols, Saponins and Phytosterols in Lentils and Their Health Benefits: An Overview.",
        "revista": "Pharmaceuticals (Basel, Switzerland)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36297337/"
      },
      {
        "pmid": "38501131",
        "titulo": "Health-promoting benefits of lentils: Anti-inflammatory and anti-microbial effects.",
        "revista": "Current research in physiology",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38501131/"
      },
      {
        "pmid": "35449893",
        "titulo": "Protein Biofortification in Lentils (Lens culinaris Medik.) Toward Human Health.",
        "revista": "Frontiers in plant science",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35449893/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_levadura",
    nombre: "Levadura nutricional",
    aliases: ["levadura", "levadura nutricional"],
    categorias: ["Suplemento Alimenticio"],
    emoji: "🌱",
    rating: "A",
    kcal: 370, carbs: 38, azucares: 0, proteinas: 50, grasas: 4, grasasSat: 1, fibra: 23, sodio: 50,
    motivo: "La levadura nutricional es una fuente excepcional de nutrientes, lo que le otorga una calificación 'A'. Destaca por su alto contenido de proteínas completas, esenciales para la reparación y crecimiento muscular, y su elevado aporte de fibra, que favorece la salud digestiva y la saciedad. Es particularmente valorada por ser una excelente fuente de vitaminas del grupo B, incluyendo la vitamina B12 (a menudo fortificada), crucial para dietas veganas y vegetarianas. Es baja en grasas saturadas y azúcares. Sin embargo, es importante señalar que la levadura es una fuente significativa de purinas [1], por lo que su consumo debe ser moderado o evitado por personas con gota o hiperuricemia, bajo la supervisión de un profesional de la salud. Para la población general, es un alimento altamente nutritivo y versátil.",
    estudios: [
      {
        "pmid": "24553148",
        "titulo": "Total purine and purine base content of common foodstuffs for facilitating nutritional therapy for gout and hyperuricemia.",
        "revista": "Biological & pharmaceutical bulletin",
        "anio": "2014",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24553148/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_levadura_quimica",
    nombre: "Levadura química",
    aliases: ["levadura química"],
    categorias: ["Condimentos y Aditivos"],
    emoji: "🥐",
    rating: "E",
    kcal: 98, carbs: 23.5, azucares: 0, proteinas: 0.1, grasas: 0.1, grasasSat: 0, fibra: 0, sodio: 10400,
    motivo: "La levadura química es un ingrediente que, por cada 100g, presenta un contenido extremadamente alto de sodio (aproximadamente 10,400 mg), lo cual excede con creces las recomendaciones diarias de ingesta y representa un riesgo para la salud cardiovascular al contribuir a la hipertensión arterial. Aunque se utiliza en pequeñas cantidades en la cocina, su perfil nutricional por 100g es muy desfavorable. Algunas formulaciones pueden incluir bitartrato de potasio (cremor tártaro), aportando potasio, un mineral vital para la salud cardiovascular, con una ingesta recomendada por la OMS de al menos 3,510 mg al día [1]. No obstante, el aporte de potasio en la levadura química tradicional es generalmente inferior al de sodio, y el alto contenido de este último es la principal preocupación nutricional. Mantener un equilibrio adecuado de electrolitos como el potasio es crucial, ya que tanto la deficiencia (hipopotasemia) como el exceso (hiperpotasemia) pueden tener graves consecuencias para la salud [1].",
    estudios: [
      {
        "pmid": "36689973",
        "titulo": "Potassium Disorders: Hypokalemia and Hyperkalemia.",
        "revista": "American family physician",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36689973/"
      }
    ],
    sustitutos: [
      {
        nombre: "Levadura química baja en sodio",
        emoji: "🧂⬇️", mejor: true,
        kcal: 50, carbs: 20, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 500,
        porque: "Reduce drásticamente el contenido de sodio, un factor de riesgo para la hipertensión y enfermedades cardiovasculares, mientras mantiene la capacidad de leudado. Algunas versiones reemplazan parte del sodio con potasio, un mineral esencial para la salud cardiovascular [1]."
      },
      {
        nombre: "Mezcla casera de cremor tártaro, bicarbonato de sodio y maicena",
        emoji: "🥣", mejor: true,
        kcal: 220, carbs: 53, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 6700,
        porque: "Permite un control preciso sobre los ingredientes y las proporciones. Al usar cremor tártaro (bitartrato de potasio), se introduce un aporte significativo de potasio (aproximadamente 8,000 mg por 100g), un electrolito crucial para la salud cardiovascular y el equilibrio hídrico, conforme a las recomendaciones de la OMS [1], a la vez que se puede ajustar la cantidad de sodio."
      }
    ]
  },
  {
    id: "ia_lichi",
    nombre: "Lichi",
    aliases: ["lichi"],
    categorias: ["Frutas"],
    emoji: "🍒",
    rating: "A",
    kcal: 66, carbs: 16.5, azucares: 15.2, proteinas: 0.8, grasas: 0.4, grasasSat: 0.1, fibra: 1.3, sodio: 1,
    motivo: "El lichi es una fruta tropical con un alto valor nutritivo y rica en compuestos bioactivos con propiedades medicinales y antioxidantes [1]. Diversas revisiones científicas destacan sus potenciales beneficios en el control glucémico [2] y en la prevención de enfermedades crónicas como el cáncer [3]. Dado que es una fruta fresca y natural rica en vitamina C, constituye una opción excelente y muy saludable dentro de una dieta equilibrada.",
    estudios: [
      {
        "pmid": "33337091",
        "titulo": "Nutrient components, health benefits, and safety of litchi (Litchi chinensis Sonn.): A review.",
        "revista": "Comprehensive reviews in food science and food safety",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33337091/"
      },
      {
        "pmid": "34874786",
        "titulo": "Chemical Characterization and Evaluation of the Antihyperglycemic Effect of Lychee (Litchi chinensis Sonn.) cv. Brewster.",
        "revista": "Journal of medicinal food",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34874786/"
      },
      {
        "pmid": "38936122",
        "titulo": "Litchi (Litchi chinensis Sonn.): A comprehensive and critical review on cancer prevention and intervention.",
        "revista": "Food chemistry",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38936122/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_margarina_100_vegetal",
    nombre: "Margarina 100% vegetal",
    aliases: ["margarina 100% vegetal"],
    categorias: ["Grasas", "Untables"],
    emoji: "🧈",
    rating: "C",
    kcal: 717, carbs: 0.5, azucares: 0.5, proteinas: 0.5, grasas: 80, grasasSat: 18, fibra: 0, sodio: 380,
    motivo: "La margarina 100% vegetal, aunque a menudo se presenta como una alternativa más saludable a la mantequilla por su origen vegetal y, en ocasiones, por su menor contenido en grasas saturadas, es un producto ultraprocesado [1]. A pesar de que las formulaciones modernas han reducido o eliminado las grasas trans industriales, los aceites vegetales que la componen suelen estar refinados e hidrogenados o interesterificados, lo que afecta su perfil lipídico y la convierte en una opción menos ideal que las grasas sin procesar. Un análisis comparativo de la margarina con otras grasas destaca la importancia de elegir opciones más saludables [2]. Las dietas cardiosaludables, como la mediterránea, priorizan grasas monoinsaturadas de fuentes enteras y sin procesar como el aceite de oliva virgen extra [3], [4].",
    estudios: [
      {
        "pmid": "41129036",
        "titulo": "Ultra-processed Plant Foods: Are They Worse than their Unprocessed Animal-Based Counterparts?",
        "revista": "Current nutrition reports",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41129036/"
      },
      {
        "pmid": "39723069",
        "titulo": "A Comparative Analysis of Butter, Ghee, and Margarine and Its Implications for Healthier Fat and Oil Group Choices: SWOT Analysis.",
        "revista": "Food science & nutrition",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39723069/"
      },
      {
        "pmid": "30864165",
        "titulo": "Mediterranean-style diet for the primary and secondary prevention of cardiovascular disease.",
        "revista": "The Cochrane database of systematic reviews",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30864165/"
      },
      {
        "pmid": "32883047",
        "titulo": "The Role of Specific Components of a Plant-Based Diet in Management of Dyslipidemia and the Impact on Cardiovascular Risk.",
        "revista": "Nutrients",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32883047/"
      }
    ],
    sustitutos: [
      {
        nombre: "Aceite de Oliva Virgen Extra (AOVE)",
        emoji: "🫒", mejor: true,
        kcal: 884, carbs: 0, azucares: 0, proteinas: 0, grasas: 100, grasasSat: 14, fibra: 0, sodio: 0,
        porque: "Es una grasa virgen, pilar de la dieta mediterránea [1], rico en grasas monoinsaturadas y antioxidantes, sin procesar. Ideal para cocinar y como aderezo, ofreciendo beneficios cardiovasculares."
      },
      {
        nombre: "Aguacate",
        emoji: "🥑", mejor: true,
        kcal: 160, carbs: 8.5, azucares: 0.7, proteinas: 2, grasas: 14.6, grasasSat: 2.1, fibra: 6.7, sodio: 7,
        porque: "Es una fruta entera, fuente de grasas monoinsaturadas saludables, fibra y una amplia gama de vitaminas y minerales. Es un alimento mínimamente procesado, ideal para untar y añadir a ensaladas."
      }
    ]
  },
  {
    id: "ia_margarina_vegetal_sin_grasas_trans",
    nombre: "Margarina vegetal sin grasas trans",
    aliases: ["margarina vegetal sin grasas trans"],
    categorias: ["Grasas", "Untables"],
    emoji: "🧈",
    rating: "C",
    kcal: 720, carbs: 0.5, azucares: 0, proteinas: 0.5, grasas: 80, grasasSat: 18, fibra: 0, sodio: 500,
    motivo: "La margarina vegetal sin grasas trans es una opción mejorada respecto a las margarinas tradicionales con alto contenido de grasas trans, que han demostrado ser perjudiciales para la salud cardiovascular [1]. Sin embargo, sigue siendo un producto procesado a base de aceites vegetales. Aunque la ausencia de grasas trans es positiva, su perfil lipídico puede variar significativamente, conteniendo aún grasas saturadas, que deben consumirse con moderación para prevenir enfermedades cardiometabólicas [2, 3]. El proceso de interesterificación enzimática [4], común en la fabricación de estas margarinas, busca mejorar su textura sin crear grasas trans, pero no la convierte en una opción tan beneficiosa como las grasas insaturadas presentes en alimentos mínimamente procesados.",
    estudios: [
      {
        "pmid": "10983247",
        "titulo": "Trans fatty acid isomers in human health and in the food industry.",
        "revista": "Biological research",
        "anio": "1999",
        "url": "https://pubmed.ncbi.nlm.nih.gov/10983247/"
      },
      {
        "pmid": "19032965",
        "titulo": "Dietary fats and prevention of type 2 diabetes.",
        "revista": "Progress in lipid research",
        "anio": "2009",
        "url": "https://pubmed.ncbi.nlm.nih.gov/19032965/"
      },
      {
        "pmid": "33853582",
        "titulo": "Cooking oil/fat consumption and deaths from cardiometabolic diseases and other causes: prospective analysis of 521,120 individuals.",
        "revista": "BMC medicine",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33853582/"
      },
      {
        "pmid": "36336342",
        "titulo": "Enzymatic Interesterification of Vegetable Oil:A Review on Physicochemical and Functional Properties, and Its Health Effects.",
        "revista": "Journal of oleo science",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36336342/"
      }
    ],
    sustitutos: [
      {
        nombre: "Aceite de Oliva Virgen Extra",
        emoji: "🫒", mejor: true,
        kcal: 900, carbs: 0, azucares: 0, proteinas: 0, grasas: 100, grasasSat: 14, fibra: 0, sodio: 0,
        porque: "Es la mejor opción para cocinar y untar debido a su alto contenido de grasas monoinsaturadas (especialmente ácido oleico), polifenoles y antioxidantes. Su consumo se asocia con numerosos beneficios para la salud cardiovascular y un menor riesgo de enfermedades crónicas [2]. Es una grasa mínimamente procesada."
      },
      {
        nombre: "Aguacate",
        emoji: "🥑", mejor: true,
        kcal: 160, carbs: 8.5, azucares: 0.7, proteinas: 2, grasas: 14.7, grasasSat: 2.1, fibra: 6.7, sodio: 7,
        porque: "Una fruta rica en grasas monoinsaturadas saludables, fibra y una variedad de vitaminas y minerales. Ofrece saciedad y beneficios cardiovasculares, además de ser un alimento integral y no procesado que puede usarse como untable."
      }
    ]
  },
  {
    id: "ia_maiz",
    nombre: "Maíz",
    aliases: ["maíz"],
    categorias: ["Cereales", "Verduras y Hortalizas"],
    emoji: "🌽",
    rating: "A",
    kcal: 86, carbs: 19, azucares: 3.2, proteinas: 3.2, grasas: 1.2, grasasSat: 0.2, fibra: 2.7, sodio: 15,
    motivo: "El maíz es un alimento muy completo e integral, considerado tanto cereal como hortaliza. Aporta energía mediante carbohidratos de absorción compleja, fibra dietética y antioxidantes como la luteína y zeaxantina. Además de su alta calidad nutricional, constituye una fuente clave de biomasa para la alimentación global [1].",
    estudios: [
      {
        "pmid": "28349257",
        "titulo": "Corn-based vaccines: current status and prospects.",
        "revista": "Planta",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28349257/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_nueces",
    nombre: "Nueces",
    aliases: ["nueces"],
    categorias: ["Frutos Secos", "Grasas"],
    emoji: "🥜",
    rating: "A",
    kcal: 654, carbs: 13.7, azucares: 2.6, proteinas: 15.2, grasas: 65.2, grasasSat: 6.1, fibra: 6.7, sodio: 2,
    motivo: "Las nueces destacan por su elevado perfil nutricional y son una de las mejores fuentes vegetales de ácido alfa-linolénico (ALA), un omega-3 beneficioso para la salud cardiovascular y cognitiva [1]. Además, la evidencia científica respalda que su consumo ayuda a reducir el colesterol LDL [2], convirtiéndolas en un alimento altamente saludable.",
    estudios: [
      {
        "pmid": "35170723",
        "titulo": "Impact of α-Linolenic Acid, the Vegetable ω-3 Fatty Acid, on Cardiovascular Disease and Cognition.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35170723/"
      },
      {
        "pmid": "33762150",
        "titulo": "The effects of foods on LDL cholesterol levels: A systematic review of the accumulated evidence from systematic reviews and meta-analyses of randomized controlled trials.",
        "revista": "Nutrition, metabolism, and cardiovascular diseases : NMCD",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33762150/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_pan_rallado_integral",
    nombre: "Pan rallado integral",
    aliases: ["pan rallado integral"],
    categorias: ["Cereales"],
    emoji: "🍞",
    rating: "A",
    kcal: 360, carbs: 65, azucares: 4, proteinas: 13, grasas: 3.5, grasasSat: 0.7, fibra: 9, sodio: 450,
    motivo: "El pan rallado integral es una excelente opción debido a su alto contenido de fibra dietética, que contribuye a la salud digestiva, la saciedad y la regulación del azúcar en sangre. Al estar elaborado con grano entero, aporta más vitaminas, minerales y fitoquímicos en comparación con el pan rallado blanco. Su perfil nutricional lo convierte en una alternativa saludable para dar textura y volumen a diversos platos [1].",
    estudios: [
      {
        "pmid": "30200180",
        "titulo": "Evaluation of Nutritional and Technological Attributes of Whole Wheat Based Bread Fortified with Chia Flour.",
        "revista": "Foods (Basel, Switzerland)",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30200180/"
      }
    ],
    sustitutos: [
      {
        nombre: "copos de avena triturados",
        emoji: "🥣", mejor: true,
        kcal: 370, carbs: 60, azucares: 1, proteinas: 13, grasas: 7, grasasSat: 1.2, fibra: 10, sodio: 2,
        porque: "Aportan una cantidad similar de calorías pero con un perfil de fibra aún más alto (especialmente beta-glucanos), grasas saludables y un contenido de sodio significativamente menor. Son ideales para rebozados y añaden un toque crujiente."
      },
      {
        nombre: "pan rallado integral casero con semillas de lino y chía",
        emoji: "🍞", mejor: true,
        kcal: 390, carbs: 59, azucares: 3.4, proteinas: 13.9, grasas: 10.1, grasasSat: 1.3, fibra: 13.3, sodio: 360,
        porque: "Al añadir semillas de lino y chía al pan rallado integral casero, se potencia considerablemente el aporte de fibra y se añaden ácidos grasos omega-3 esenciales, mejorando el perfil nutricional y la densidad de nutrientes de forma similar a como se ha explorado en estudios para panes integrales [1]."
      }
    ]
  },
  {
    id: "ia_patata",
    nombre: "Patata",
    aliases: ["patata"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🥔",
    rating: "B",
    kcal: 87, carbs: 20.13, azucares: 0.82, proteinas: 1.87, grasas: 0.1, grasasSat: 0.03, fibra: 2.2, sodio: 6,
    motivo: "La patata es un tubérculo nutritivo, fuente de carbohidratos complejos, potasio y vitamina C, y bajo en grasas cuando se cocina de forma saludable (hervida o al vapor). Sin embargo, su índice glucémico puede ser elevado, afectando la respuesta de glucosa en sangre [1]. Estudios sugieren una asociación entre el consumo de patatas y el riesgo de diabetes tipo 2, especialmente en preparaciones menos saludables como las fritas [2]. Es importante controlar el tamaño de la porción y priorizar métodos de cocción saludables para maximizar sus beneficios y minimizar riesgos. No se ha encontrado evidencia directa en los estudios proporcionados sobre su relación con la prevención de endometriosis [3] o la mortalidad general [4].",
    estudios: [
      {
        "pmid": "40467897",
        "titulo": "Individual variations in glycemic responses to carbohydrates and underlying metabolic physiology.",
        "revista": "Nature medicine",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40467897/"
      },
      {
        "pmid": "40769531",
        "titulo": "Total and specific potato intake and risk of type 2 diabetes: results from three US cohort studies and a substitution meta-analysis of prospective cohorts.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40769531/"
      },
      {
        "pmid": "38047410",
        "titulo": "[The importance of nutrition in the prevention of endometriosis - Systematic review].",
        "revista": "Nutricion hospitalaria",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38047410/"
      },
      {
        "pmid": "32076944",
        "titulo": "Dietary protein intake and all-cause and cause-specific mortality: results from the Rotterdam Study and a meta-analysis of prospective cohort studies.",
        "revista": "European journal of epidemiology",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32076944/"
      }
    ],
    sustitutos: [
      {
        nombre: "Boniato",
        emoji: "🍠", mejor: true,
        kcal: 76, carbs: 17.7, azucares: 3.3, proteinas: 1.6, grasas: 0.1, grasasSat: 0, fibra: 2.5, sodio: 10,
        porque: "El boniato tiene un índice glucémico generalmente más bajo que la patata, un mayor contenido de fibra y es una excelente fuente de betacarotenos (precursor de vitamina A), lo que lo convierte en una opción más favorable para el control de la glucemia."
      },
      {
        nombre: "Lentejas",
        emoji: "🥣", mejor: true,
        kcal: 116, carbs: 20.1, azucares: 0.3, proteinas: 9, grasas: 0.4, grasasSat: 0.1, fibra: 7.9, sodio: 2,
        porque: "Las lentejas son una legumbre con un índice glucémico muy bajo, un contenido significativamente mayor de proteínas y fibra, lo que contribuye a una mayor saciedad, un mejor control de la glucosa en sangre y un aporte nutricional más completo."
      }
    ]
  },
  {
    id: "ia_patata_cocida",
    nombre: "Patata cocida",
    aliases: ["patata cocida"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🥔",
    rating: "A",
    kcal: 77, carbs: 17.5, azucares: 0.8, proteinas: 2, grasas: 0.1, grasasSat: 0.03, fibra: 2, sodio: 6,
    motivo: "La patata cocida es una excelente fuente de carbohidratos complejos, fibra, vitaminas (como la C y B6) y minerales (especialmente potasio), siendo naturalmente baja en grasas y sodio. Contribuye a la saciedad y aporta energía sostenida. Además, es una fuente importante de antioxidantes, como se ha investigado en relación con sus beneficios para la salud humana [1]. El método de cocción, como el hervido, es una forma saludable de prepararla, preservando sus nutrientes y beneficios, a diferencia de otras preparaciones con grasas añadidas [2].",
    estudios: [
      {
        "pmid": "25674927",
        "titulo": "Metabolic Biosynthesis of Potato (Solanum tuberosum l.) Antioxidants and Implications for Human Health.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25674927/"
      },
      {
        "pmid": "26920281",
        "titulo": "Health benefits of the potato affected by domestic cooking: A review.",
        "revista": "Food chemistry",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26920281/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_pavo",
    nombre: "Pavo",
    aliases: ["pavo"],
    categorias: ["Cárnicos", "Proteínas"],
    emoji: "🦃",
    rating: "B",
    kcal: 114, carbs: 0, azucares: 0, proteinas: 24.1, grasas: 1.5, grasasSat: 0.4, fibra: 0, sodio: 60,
    motivo: "La carne fresca de pavo es una buena fuente de proteínas de alto valor biológico, con poca grasa total y saturada y sin carbohidratos, idónea para la preservación de la masa muscular y el control calórico. Lo calificamos B y no A porque aporta colesterol dietético (en torno a 70 mg por 100 g) [3], y los ensayos que comparan carne blanca y roja no encuentran una diferencia clara en su efecto sobre el colesterol LDL cuando la grasa saturada es la misma [1][2].",
    estudios: [
      {
        "pmid": "22836072",
        "titulo": "A meta-analysis of randomized controlled trials that compare the lipid effects of beef versus poultry and/or fish consumption.",
        "revista": "Journal of clinical lipidology",
        "anio": "2012",
        "url": "https://pubmed.ncbi.nlm.nih.gov/22836072/"
      },
      {
        "pmid": "31161217",
        "titulo": "Effects of red meat, white meat, and nonmeat protein sources on atherogenic lipoprotein measures in the context of low compared with high saturated fat intake: a randomized controlled trial.",
        "revista": "The American journal of clinical nutrition",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31161217/"
      },
      {
        "pmid": "31838890",
        "titulo": "Dietary Cholesterol and Cardiovascular Risk: A Science Advisory From the American Heart Association.",
        "revista": "Circulation",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31838890/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_pechuga_de_pollo",
    nombre: "Pechuga de pollo",
    aliases: ["pechuga de pollo", "pechuga de pollo a la plancha"],
    categorias: ["Cárnicos", "Proteínas"],
    emoji: "🍗",
    rating: "B",
    kcal: 165, carbs: 0, azucares: 0, proteinas: 31, grasas: 3.6, grasasSat: 1, fibra: 0, sodio: 74,
    motivo: "La pechuga de pollo, especialmente sin piel y cocinada de forma saludable (a la plancha, asada), es una excelente fuente de proteínas de alto valor biológico (aproximadamente 31 g por 100 g), esencial para el mantenimiento y crecimiento muscular, y para la saciedad. Es baja en grasas totales y saturadas, y buena fuente de vitaminas del grupo B (niacina y B6) y minerales como el fósforo y el selenio [3]. Lo calificamos B y no A porque contiene colesterol (en torno a 85 mg por 100 g) [1][2], y los ensayos que comparan carne blanca y roja no encuentran una diferencia clara en su efecto sobre el colesterol LDL cuando la grasa saturada es la misma [4][5].",
    estudios: [
      {
        "pmid": "9429649",
        "titulo": "[Cholesterol content in chicken meat and chicken products].",
        "revista": "Archivos latinoamericanos de nutricion",
        "anio": "1997",
        "url": "https://pubmed.ncbi.nlm.nih.gov/9429649/"
      },
      {
        "pmid": "37931395",
        "titulo": "Concentration of lipids, cholesterol, and fatty acid profile in chicken breast meat affected by wooden breast myopathy frozen for up to 12 mo.",
        "revista": "Poultry science",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37931395/"
      },
      {
        "pmid": "31508593",
        "titulo": "Comparison of Functional Compounds and Micronutrients of Chicken Breast Meat by Breeds.",
        "revista": "Food science of animal resources",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31508593/"
      },
      {
        "pmid": "22836072",
        "titulo": "A meta-analysis of randomized controlled trials that compare the lipid effects of beef versus poultry and/or fish consumption.",
        "revista": "Journal of clinical lipidology",
        "anio": "2012",
        "url": "https://pubmed.ncbi.nlm.nih.gov/22836072/"
      },
      {
        "pmid": "31161217",
        "titulo": "Effects of red meat, white meat, and nonmeat protein sources on atherogenic lipoprotein measures in the context of low compared with high saturated fat intake: a randomized controlled trial.",
        "revista": "The American journal of clinical nutrition",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31161217/"
      }
    ],
    sustitutos: [
      {
        nombre: "Bacalao (fresco, cocido)",
        emoji: "🐟", mejor: true,
        kcal: 82, carbs: 0, azucares: 0, proteinas: 18, grasas: 0.7, grasasSat: 0.1, fibra: 0, sodio: 54,
        porque: "El bacalao es un pescado blanco extremadamente magro, con un contenido calórico y graso significativamente menor que la pechuga de pollo. Aporta proteínas de alto valor biológico y, aunque en menor medida que los pescados azules, contiene ácidos grasos omega-3 beneficiosos para la salud cardiovascular."
      }
    ]
  },
  {
    id: "ia_pera",
    nombre: "Pera",
    aliases: ["pera"],
    categorias: ["Frutas"],
    emoji: "🍐",
    rating: "A",
    kcal: 57, carbs: 15.2, azucares: 9.8, proteinas: 0.4, grasas: 0.1, grasasSat: 0.02, fibra: 3.1, sodio: 0,
    motivo: "La pera es una fruta excelente gracias a su alto contenido de agua, potasio y fibra soluble como la pectina, ideal para la salud intestinal. El consumo regular de frutas frescas se asocia directamente con una disminución en el riesgo de enfermedades cardiovasculares y mortalidad general [1]. Al ser un alimento natural, denso en nutrientes y de baja densidad calórica, obtiene la máxima calificación.",
    estudios: [
      {
        "pmid": "28338764",
        "titulo": "Fruit and vegetable intake and the risk of cardiovascular disease, total cancer and all-cause mortality-a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "International journal of epidemiology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28338764/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_pimiento_rojo",
    nombre: "Pimiento rojo",
    aliases: ["pimiento rojo"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🫑",
    rating: "A",
    kcal: 31, carbs: 6, azucares: 4.2, proteinas: 1, grasas: 0.3, grasasSat: 0.05, fibra: 2.1, sodio: 4,
    motivo: "El pimiento rojo es una hortaliza con una densidad nutricional excepcional, muy baja en calorías y rica en fibra, vitamina C y potentes compuestos antioxidantes. La evidencia científica resalta sus efectos beneficiosos frente a factores del síndrome metabólico [1], sus elevadas potencialidades biomédicas y antioxidantes [2], sus cualidades para aliviar y prevenir diversas dolencias [3] y la actividad biológica de sus principios activos [4].",
    estudios: [
      {
        "pmid": "29922422",
        "titulo": "A review of the effects of Capsicum annuum L. and its constituent, capsaicin, in metabolic syndrome.",
        "revista": "Iranian journal of basic medical sciences",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29922422/"
      },
      {
        "pmid": "36234927",
        "titulo": "Biomedical and Antioxidant Potentialities in Chilli: Perspectives and Way Forward.",
        "revista": "Molecules (Basel, Switzerland)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36234927/"
      },
      {
        "pmid": "39346723",
        "titulo": "Sweet Bell Pepper: A Focus on Its Nutritional Qualities and Illness-Alleviated Properties.",
        "revista": "Indian journal of clinical biochemistry : IJCB",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39346723/"
      },
      {
        "pmid": "25675368",
        "titulo": "Biological Activities of Red Pepper (Capsicum annuum) and Its Pungent Principle Capsaicin: A Review.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25675368/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_pimiento_verde",
    nombre: "Pimiento verde",
    aliases: ["pimiento verde"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🫑",
    rating: "A",
    kcal: 20, carbs: 4.6, azucares: 2.4, proteinas: 0.9, grasas: 0.2, grasasSat: 0.05, fibra: 1.7, sodio: 3,
    motivo: "El pimiento verde obtiene la máxima calificación por su bajísimo aporte calórico y su alta densidad nutricional. Es una fuente excelente de agua, fibra, antioxidantes carotenoides y vitaminas esenciales como A, C y E [1].",
    estudios: [
      {
        "pmid": "29304200",
        "titulo": "Nitro-oxidative metabolism during fruit ripening.",
        "revista": "Journal of experimental botany",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29304200/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_pipas_de_calabaza",
    nombre: "Pipas de calabaza",
    aliases: ["pipas de calabaza"],
    categorias: ["Frutos Secos", "Snacks", "Proteína vegetal"],
    emoji: "🎃",
    rating: "A",
    kcal: 559, carbs: 10.7, azucares: 1.4, proteinas: 30.2, grasas: 49, grasasSat: 8.7, fibra: 6, sodio: 0.01,
    motivo: "Las pipas de calabaza son un excelente alimento (calificación A) gracias a su densidad nutricional, destacando por su alto contenido en proteínas vegetales, fibra y grasas insaturadas cardiosaludables. Además, son una fuente magnífica de minerales como el zinc y el magnesio. En el ámbito de la salud dermo-capilar, el aceite de semilla de calabaza y otros suplementos naturales han sido objeto de estudio como alternativas o complementos terapéuticos frente a la caída del cabello [1][2][3] y para el manejo de afecciones dermatológicas como la psoriasis [4].",
    estudios: [
      {
        "pmid": "36449274",
        "titulo": "Evaluation of the Safety and Effectiveness of Nutritional Supplements for Treating Hair Loss: A Systematic Review.",
        "revista": "JAMA dermatology",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36449274/"
      },
      {
        "pmid": "33544448",
        "titulo": "Pumpkin seed oil vs. minoxidil 5% topical foam for the treatment of female pattern hair loss: A randomized comparative trial.",
        "revista": "Journal of cosmetic dermatology",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33544448/"
      },
      {
        "pmid": "40654553",
        "titulo": "Topical Alternatives for Hair Loss: Beyond the Conventional.",
        "revista": "International journal of trichology",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40654553/"
      },
      {
        "pmid": "40210174",
        "titulo": "Herbal medicine for treating psoriasis: A systematic review.",
        "revista": "Complementary therapies in medicine",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40210174/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_pitaya",
    nombre: "Pitaya",
    aliases: ["pitaya"],
    categorias: ["Frutas"],
    emoji: "🐉",
    rating: "A",
    kcal: 60, carbs: 13, azucares: 7.7, proteinas: 1.2, grasas: 0.5, grasasSat: 0.1, fibra: 2.9, sodio: 1,
    motivo: "La pitaya es una fruta tropical de excelente calidad nutricional, baja en calorías y con un alto contenido de agua, fibra y fitoquímicos [1]. Cuenta con notables propiedades antioxidantes y antiinflamatorias que favorecen la salud metabólica y digestiva [1, 2]. Al ser una opción muy saludable, no necesita sustitutos.",
    estudios: [
      {
        "pmid": "37762287",
        "titulo": "Pitaya Nutrition, Biology, and Biotechnology: A Review.",
        "revista": "International journal of molecular sciences",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37762287/"
      },
      {
        "pmid": "36678789",
        "titulo": "Anti-Inflammatory, Antioxidant, and Other Health Effects of Dragon Fruit and Potential Delivery Systems for Its Bioactive Compounds.",
        "revista": "Pharmaceutics",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36678789/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_platano",
    nombre: "Plátano",
    aliases: ["plátano"],
    categorias: ["Frutas"],
    emoji: "🍌",
    rating: "A",
    kcal: 89, carbs: 22.84, azucares: 12.23, proteinas: 1.09, grasas: 0.33, grasasSat: 0.11, fibra: 2.6, sodio: 1,
    motivo: "El plátano es una fruta excepcional con un alto valor nutricional. Es una excelente fuente de carbohidratos complejos y azúcares naturales que proporcionan energía rápida y sostenida. Aporta una cantidad considerable de fibra dietética (2.6g/100g), lo que favorece la salud digestiva y ayuda a regular la absorción de azúcares. Es rico en potasio, esencial para la función muscular y el equilibrio de líquidos, y vitaminas como la B6 (clave en el metabolismo) y la C (antioxidante). Como alimento integral, se alinea con una dieta basada en alimentos vegetales, que ha demostrado beneficios en la gestión de condiciones como la obesidad, enfermedades cardíacas isquémicas y diabetes [1]. Aunque su contenido de azúcares es notable, su perfil nutricional denso y la presencia de fibra lo convierten en una opción muy saludable. Para personas con diabetes, se recomienda moderación y considerar el estado de madurez (los plátanos menos maduros tienen un índice glucémico más bajo debido a su mayor contenido de almidón resistente) [2, 3].",
    estudios: [
      {
        "pmid": "28319109",
        "titulo": "The BROAD study: A randomised controlled trial using a whole food plant-based diet in the community for obesity, ischaemic heart disease or diabetes.",
        "revista": "Nutrition & diabetes",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28319109/"
      },
      {
        "pmid": "31622319",
        "titulo": "Plantains: Gluco-friendly usage.",
        "revista": "JPMA. The Journal of the Pakistan Medical Association",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31622319/"
      },
      {
        "pmid": "11991041",
        "titulo": "Diabetes and diet.",
        "revista": "Tropical doctor",
        "anio": "2002",
        "url": "https://pubmed.ncbi.nlm.nih.gov/11991041/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_repollo",
    nombre: "Repollo",
    aliases: ["repollo"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🥬",
    rating: "A",
    kcal: 25, carbs: 5.8, azucares: 3.2, proteinas: 1.3, grasas: 0.1, grasasSat: 0.02, fibra: 2.5, sodio: 18,
    motivo: "El repollo es una hortaliza crucífera con un excelente perfil nutricional, muy bajo en calorías y rico en fibra. Pertenece al género Brassica, ampliamente respaldado por sus propiedades fitoterapéuticas y su papel activo en la prevención de enfermedades [1, 2]. Contiene glucosinolatos que se transforman en isotiocianatos como el sulforafano, un compuesto con potentes efectos antioxidantes y protectores celulares [3]. Además, sirve como base para alimentos fermentados como el kimchi, aportando excelentes propiedades probióticas para la salud digestiva [4].",
    estudios: [
      {
        "pmid": "33666283",
        "titulo": "Phytotherapy and food applications from Brassica genus.",
        "revista": "Phytotherapy research : PTR",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33666283/"
      },
      {
        "pmid": "10736624",
        "titulo": "Brassica vegetables and cancer prevention. Epidemiology and mechanisms.",
        "revista": "Advances in experimental medicine and biology",
        "anio": "1999",
        "url": "https://pubmed.ncbi.nlm.nih.gov/10736624/"
      },
      {
        "pmid": "30372361",
        "titulo": "Isothiocyanate from Broccoli, Sulforaphane, and Its Properties.",
        "revista": "Journal of medicinal food",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30372361/"
      },
      {
        "pmid": "24456350",
        "titulo": "Health benefits of kimchi (Korean fermented vegetables) as a probiotic food.",
        "revista": "Journal of medicinal food",
        "anio": "2014",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24456350/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_sacarina",
    nombre: "Sacarina",
    aliases: ["sacarina"],
    categorias: ["Condimentos y Aditivos"],
    emoji: "🧪",
    rating: "D",
    kcal: 0, carbs: 0, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 0,
    motivo: "Aunque la sacarina no aporta calorías ni azúcares, los edulcorantes artificiales pueden alterar la microbiota intestinal e inducir intolerancia a la glucosa [1]. Además, sus beneficios metabólicos y en personas con diabetes siguen siendo debatidos a largo plazo [2][3].",
    estudios: [
      {
        "pmid": "25231862",
        "titulo": "Artificial sweeteners induce glucose intolerance by altering the gut microbiota.",
        "revista": "Nature",
        "anio": "2014",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25231862/"
      },
      {
        "pmid": "36364710",
        "titulo": "Is the Use of Artificial Sweeteners Beneficial for Patients with Diabetes Mellitus? The Advantages and Disadvantages of Artificial Sweeteners.",
        "revista": "Nutrients",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36364710/"
      },
      {
        "pmid": "38977130",
        "titulo": "Long-term metabolic effects of non-nutritive sweeteners.",
        "revista": "Molecular metabolism",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38977130/"
      }
    ],
    sustitutos: [
      {
        nombre: "Stevia",
        emoji: "🌿", mejor: true,
        kcal: 0, carbs: 0, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 0,
        porque: "Es un edulcorante de origen natural sin calorías que altera en menor medida la microbiota intestinal en comparación con la sacarina sintética."
      },
      {
        nombre: "Canela en polvo",
        emoji: "🪵", mejor: true,
        kcal: 247, carbs: 81, azucares: 2.2, proteinas: 4, grasas: 1.2, grasasSat: 0.3, fibra: 53, sodio: 10,
        porque: "Aporta dulzor y aroma de forma totalmente natural, con un alto contenido en antioxidantes y fibra, evitando el uso de edulcorantes artificiales."
      }
    ]
  },
  {
    id: "ia_sal",
    nombre: "Sal",
    aliases: ["sal"],
    categorias: ["Condimentos y Aditivos"],
    emoji: "🧂",
    rating: "E",
    kcal: 0, carbs: 0, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 38750,
    motivo: "La sal de mesa es prácticamente cloruro de sodio puro, aportando una cantidad extremadamente alta de sodio (aproximadamente 38.750 mg por cada 100 g). Un consumo excesivo de sodio es un factor de riesgo principal para la hipertensión arterial, la cual es la principal causa de muertes prevenibles a nivel global [1]. Dietas ricas en sodio contribuyen a la presión arterial elevada y al riesgo de enfermedades cardiovasculares [2, 1, 3]. Además, en estudios prospectivos un consumo habitual alto de sal, frente a uno bajo, se asoció con un 68 % más de riesgo de cáncer de estómago [4]. La Organización Mundial de la Salud (OMS) recomienda reducir la ingesta media de sodio en la población para disminuir la carga de enfermedades asociadas a la hipertensión [1]. Aunque el sodio es un mineral esencial para el cuerpo, la mayoría de la población consume muy por encima de las recomendaciones diarias, lo que convierte a la sal en un ingrediente a limitar drásticamente en la dieta.",
    estudios: [
      {
        "pmid": "35944931",
        "titulo": "Replacing salt with low-sodium salt substitutes (LSSS) for cardiovascular health in adults, children and pregnant women.",
        "revista": "The Cochrane database of systematic reviews",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35944931/"
      },
      {
        "pmid": "35388704",
        "titulo": "Effect of sodium reduction based on the DASH diet on blood pressure in hypertensive patients with type 2 diabetes.",
        "revista": "Nutricion hospitalaria",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35388704/"
      },
      {
        "pmid": "11986896",
        "titulo": "Hypertension and diabetes.",
        "revista": "Journal of human hypertension",
        "anio": "2002",
        "url": "https://pubmed.ncbi.nlm.nih.gov/11986896/"
      },
      {
        "pmid": "22296873",
        "titulo": "Habitual salt intake and risk of gastric cancer: a meta-analysis of prospective studies.",
        "revista": "Clinical nutrition (Edinburgh, Scotland)",
        "anio": "2012",
        "url": "https://pubmed.ncbi.nlm.nih.gov/22296873/"
      }
    ],
    sustitutos: [
      {
        nombre: "Sustituto de sal bajo en sodio",
        emoji: "🧂", mejor: true,
        kcal: 0, carbs: 0, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 20000,
        porque: "Estos sustitutos reemplazan una parte del cloruro de sodio con otros compuestos, como el cloruro de potasio, reduciendo significativamente el contenido de sodio (aproximadamente a la mitad). Son reconocidos como una estrategia efectiva para la reducción de sodio y la mejora de la salud cardiovascular [2]."
      },
      {
        nombre: "Mezcla de hierbas y especias sin sal",
        emoji: "🌿🌶️", mejor: true,
        kcal: 0, carbs: 0, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 0,
        porque: "Aportan una gran variedad de sabores y aromas intensos a los alimentos sin añadir nada de sodio, lo que permite disfrutar de comidas sabrosas mientras se reduce drásticamente la ingesta de sal, contribuyendo a una dieta más saludable."
      }
    ]
  },
  {
    id: "ia_sal_baja_en_sodio",
    nombre: "Sal baja en sodio",
    aliases: ["sal baja en sodio"],
    categorias: ["Condimentos y Aditivos"],
    emoji: "🧂",
    rating: "B",
    kcal: 0, carbs: 0, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 25000,
    motivo: "La sal baja en sodio es una alternativa más saludable a la sal común, ya que reduce significativamente el aporte de sodio. La disminución del consumo de sodio es una estrategia clave para la prevención y el manejo de la hipertensión arterial y enfermedades cardiovasculares, como demuestran varios estudios [1, 2, 3, 4]. Al reemplazar parte del cloruro de sodio por otros minerales como el cloruro de potasio, ayuda a mantener el sabor salado mientras se reduce la ingesta de sodio. Aunque es una opción mejor que la sal tradicional, su consumo debe seguir siendo moderado, ya que no elimina completamente el sodio de la dieta y un exceso de potasio también podría ser perjudicial para ciertas poblaciones.",
    estudios: [
      {
        "pmid": "35388704",
        "titulo": "Effect of sodium reduction based on the DASH diet on blood pressure in hypertensive patients with type 2 diabetes.",
        "revista": "Nutricion hospitalaria",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35388704/"
      },
      {
        "pmid": "39505584",
        "titulo": "Lifestyle modifications and non-pharmacological management in elderly hypertension.",
        "revista": "Journal of the Formosan Medical Association = Taiwan yi zhi",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39505584/"
      },
      {
        "pmid": "35944931",
        "titulo": "Replacing salt with low-sodium salt substitutes (LSSS) for cardiovascular health in adults, children and pregnant women.",
        "revista": "The Cochrane database of systematic reviews",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35944931/"
      },
      {
        "pmid": "37534516",
        "titulo": "Effect of low-sodium salt applied to Chinese modified DASH diet on arterial stiffness in older patients with hypertension and type 2 diabetes.",
        "revista": "Nutricion hospitalaria",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37534516/"
      }
    ],
    sustitutos: [
      {
        nombre: "Hierbas aromáticas y especias",
        emoji: "🌿🌶️", mejor: true,
        kcal: 0, carbs: 0, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 0,
        porque: "Utilizar hierbas aromáticas (como orégano, albahaca, tomillo, romero) y especias (como pimienta negra, pimentón, curry, ajo en polvo) para sazonar los alimentos permite realzar el sabor de forma natural, sin añadir sodio. Esta es la opción más saludable para reducir la dependencia de la sal en la dieta y explorar una mayor variedad de sabores, contribuyendo a una alimentación más equilibrada y baja en sodio."
      }
    ]
  },
  {
    id: "ia_salmon_ahumado",
    nombre: "Salmón ahumado",
    aliases: ["salmón ahumado"],
    categorias: ["Proteínas"],
    emoji: "🐟",
    rating: "C",
    kcal: 142, carbs: 0, azucares: 0, proteinas: 21.3, grasas: 6.3, grasasSat: 1, fibra: 0, sodio: 1200,
    motivo: "Aunque es una excelente fuente de proteínas de alto valor biológico y ácidos grasos omega-3, se califica con una 'C' debido a su elevado contenido en sodio derivado del proceso de curado tradicional [1]. Adicionalmente, por su método de elaboración sin cocción completa, existe un riesgo microbiológico persistente asociado a Listeria monocytogenes [2][3], y su procesado puede influir de manera variable en la retención de contaminantes ambientales [4].",
    estudios: [
      {
        "pmid": "35627053",
        "titulo": "Microbial Safety and Sensory Analyses of Cold-Smoked Salmon Produced with Sodium-Reduced Mineral Salts and Organic Acid Salts.",
        "revista": "Foods (Basel, Switzerland)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35627053/"
      },
      {
        "pmid": "31071821",
        "titulo": "Listeria monocytogenes in Fish Products.",
        "revista": "Journal of food protection",
        "anio": "1991",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31071821/"
      },
      {
        "pmid": "38472829",
        "titulo": "A Critical Review of Risk Assessment Models for Listeria monocytogenes in Seafood.",
        "revista": "Foods (Basel, Switzerland)",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38472829/"
      },
      {
        "pmid": "34015427",
        "titulo": "Effect of processing smoked salmon on contaminant contents.",
        "revista": "Food and chemical toxicology : an international journal published for the British Industrial Biological Research Association",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34015427/"
      }
    ],
    sustitutos: [
      {
        nombre: "Salmón fresco",
        emoji: "🐟", mejor: true,
        kcal: 206, carbs: 0, azucares: 0, proteinas: 20, grasas: 13, grasasSat: 2.1, fibra: 0, sodio: 59,
        porque: "Aporta los mismos ácidos grasos esenciales omega-3 y proteínas de alta calidad pero sin el exceso de sodio del procesado y con un riesgo microbiológico drásticamente menor tras su cocinado."
      },
      {
        nombre: "Trucha fresca",
        emoji: "🐟", mejor: true,
        kcal: 141, carbs: 0, azucares: 0, proteinas: 20.8, grasas: 6.2, grasasSat: 1.2, fibra: 0, sodio: 40,
        porque: "Es una alternativa local de pescado azul muy saludable, rica en grasas insaturadas, de bajo aporte calórico y prácticamente libre de sodio añadido."
      }
    ]
  },
  {
    id: "ia_salsa_barbacoa_zero",
    nombre: "Salsa barbacoa zero",
    aliases: ["salsa barbacoa zero"],
    categorias: ["Salsas"],
    emoji: "🥫",
    rating: "C",
    kcal: 25, carbs: 6, azucares: 0, proteinas: 0.8, grasas: 0.2, grasasSat: 0, fibra: 1.5, sodio: 450,
    motivo: "Aunque es una opción baja en calorías y libre de azúcares añadidos, su principal preocupación reside en la presencia de edulcorantes artificiales. La investigación sugiere que estos edulcorantes pueden tener un impacto negativo, como inducir intolerancia a la glucosa al alterar la microbiota intestinal [1, 2]. Además, se ha explorado su posible relación con el riesgo cardiovascular [3]. Si bien el uso crónico de edulcorantes artificiales tiene pros (como en el control de peso o glucemia), también conlleva contras y preocupaciones a largo plazo para la salud metabólica que aún se investigan [4]. El contenido de sodio también suele ser considerable en este tipo de salsas comerciales.",
    estudios: [
      {
        "pmid": "25231862",
        "titulo": "Artificial sweeteners induce glucose intolerance by altering the gut microbiota.",
        "revista": "Nature",
        "anio": "2014",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25231862/"
      },
      {
        "pmid": "37111090",
        "titulo": "Effect of Non-Nutritive Sweeteners on the Gut Microbiota.",
        "revista": "Nutrients",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37111090/"
      },
      {
        "pmid": "37115819",
        "titulo": "Artificial sweeteners and cardiovascular risk.",
        "revista": "Current opinion in cardiology",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37115819/"
      },
      {
        "pmid": "39339762",
        "titulo": "Chronic Use of Artificial Sweeteners: Pros and Cons.",
        "revista": "Nutrients",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39339762/"
      }
    ],
    sustitutos: [
      {
        nombre: "Salsa barbacoa casera (con endulzantes naturales)",
        emoji: "🍅", mejor: true,
        kcal: 80, carbs: 18, azucares: 12, proteinas: 2, grasas: 0.5, grasasSat: 0.1, fibra: 3, sodio: 300,
        porque: "Preparar tu propia salsa permite un control total sobre los ingredientes. Puedes usar una base de tomate natural, vinagre, especias (pimentón, ajo en polvo, cebolla en polvo) y endulzar con pequeñas cantidades de miel, sirope de arce puro, puré de dátiles o manzana. Esto evita los edulcorantes artificiales y el exceso de sodio, aportando fibra y nutrientes de alimentos reales. Aunque contiene más calorías y azúcares (naturales), son de mayor calidad y en cantidades que puedes ajustar a tus necesidades."
      }
    ]
  },
  {
    id: "ia_saltamontes_frito",
    nombre: "Saltamontes frito",
    aliases: ["saltamontes frito"],
    categorias: ["Insectos Comestibles"],
    emoji: "🦗",
    rating: "C",
    kcal: 430, carbs: 8, azucares: 0, proteinas: 35, grasas: 30, grasasSat: 10, fibra: 7, sodio: 350,
    motivo: "Los saltamontes son una fuente prometedora de proteína de alto valor biológico y fibra dietética [1, 2, 3, 4], y su consumo es una alternativa sostenible [1]. Sin embargo, la preparación 'frita' aumenta significativamente el contenido de grasas, especialmente grasas saturadas, y las calorías, lo que lo convierte en una opción menos saludable que otras preparaciones. El alto contenido de sodio también puede ser una preocupación.",
    estudios: [
      {
        "pmid": "33916741",
        "titulo": "Possibilities of the Development of Edible Insect-Based Foods in Europe.",
        "revista": "Foods (Basel, Switzerland)",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33916741/"
      },
      {
        "pmid": "41174406",
        "titulo": "Functional properties of cricket and grasshopper protein isolates.",
        "revista": "Food research international (Ottawa, Ont.)",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41174406/"
      },
      {
        "pmid": "31976553",
        "titulo": "Nutritional and safety evaluation of locust (Caelifera) powder as a novel food material.",
        "revista": "Journal of food science",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31976553/"
      },
      {
        "pmid": "35882087",
        "titulo": "Edible insect Locusta migratoria shows intestinal protein digestibility and improves plasma and hepatic lipid metabolism in male rats.",
        "revista": "Food chemistry",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35882087/"
      }
    ],
    sustitutos: [
      {
        nombre: "Saltamontes Tostados/Asados",
        emoji: "🦗", mejor: true,
        kcal: 280, carbs: 8, azucares: 0, proteinas: 35, grasas: 15, grasasSat: 3, fibra: 7, sodio: 200,
        porque: "Conservan el alto valor proteico y la fibra de los saltamontes, pero con una cantidad significativamente menor de grasas y calorías al evitar la fritura. Es una opción más saludable para disfrutar de este alimento [1, 2, 3, 4]."
      },
      {
        nombre: "Edamame (al vapor, sin sal añadida)",
        emoji: "🌿", mejor: true,
        kcal: 122, carbs: 10, azucares: 2, proteinas: 12, grasas: 5, grasasSat: 1, fibra: 5, sodio: 6,
        porque: "Una excelente fuente de proteína vegetal completa y fibra. Bajo en calorías y grasas, ideal como snack o acompañamiento saludable. Aporta diversos micronutrientes y es una opción vegetal."
      }
    ]
  },
  {
    id: "ia_sardina",
    nombre: "Sardina",
    aliases: ["sardina"],
    categorias: ["Proteínas", "Grasas"],
    emoji: "🐟",
    rating: "B",
    kcal: 208, carbs: 0, azucares: 0, proteinas: 24.6, grasas: 11.5, grasasSat: 2.3, fibra: 0, sodio: 387,
    motivo: "Las sardinas son un pescado azul con un perfil nutricional muy bueno. Son una fuente sobresaliente de proteína de alto valor biológico y destacan por su alto contenido en ácidos grasos omega-3 (EPA y DHA), que son cruciales para la salud cardiovascular, cerebral y antiinflamatoria [1]. Además, aportan vitamina D, vitamina B12 y minerales como el calcio (si se consumen con espinas), fósforo y selenio. Las calificamos B y no A porque contienen colesterol dietético (entre 60 y 140 mg por 100 g según sean frescas o en conserva) [2] y, en conserva, bastante sodio.",
    estudios: [
      {
        "pmid": "38068783",
        "titulo": "Athletes Can Benefit from Increased Intake of EPA and DHA-Evaluating the Evidence.",
        "revista": "Nutrients",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38068783/"
      },
      {
        "pmid": "31838890",
        "titulo": "Dietary Cholesterol and Cardiovascular Risk: A Science Advisory From the American Heart Association.",
        "revista": "Circulation",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31838890/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_semillas_de_chia",
    nombre: "Semillas de chía",
    aliases: ["semillas de chía"],
    categorias: ["Proteína vegetal", "Grasas"],
    emoji: "🌱",
    rating: "A",
    kcal: 486, carbs: 42.1, azucares: 0.8, proteinas: 16.5, grasas: 30.7, grasasSat: 3.33, fibra: 34.4, sodio: 0.02,
    motivo: "Las semillas de chía obtienen la calificación A por su excelente perfil nutricional. Son una fuente sobresaliente de fibra soluble, proteínas de origen vegetal y ácidos grasos poliinsaturados omega-3 (ácido alfa-linolénico). La evidencia científica respalda su uso como alimento funcional gracias a sus propiedades terapéuticas frente a desórdenes metabólicos [1], sus amplios beneficios promotores de la salud [2][3] y su potencial para modular positivamente la inflamación y el metabolismo [4].",
    estudios: [
      {
        "pmid": "36655089",
        "titulo": "Chia seeds (Salvia hispanica L.): A therapeutic weapon in metabolic disorders.",
        "revista": "Food science & nutrition",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36655089/"
      },
      {
        "pmid": "28646829",
        "titulo": "Chia seeds (Salvia hispanica): health promoting properties and therapeutic applications – a review.",
        "revista": "Roczniki Panstwowego Zakladu Higieny",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28646829/"
      },
      {
        "pmid": "37507952",
        "titulo": "Nutritional and Functional New Perspectives and Potential Health Benefits of Quinoa and Chia Seeds.",
        "revista": "Antioxidants (Basel, Switzerland)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37507952/"
      },
      {
        "pmid": "33506690",
        "titulo": "Functional foods modulating inflammation and metabolism in chronic diseases: a systematic review.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33506690/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_semillas_de_girasol",
    nombre: "Semillas de girasol",
    aliases: ["semillas de girasol"],
    categorias: ["Frutos Secos", "Grasas", "Proteína vegetal"],
    emoji: "🌻",
    rating: "A",
    kcal: 584, carbs: 20, azucares: 2.6, proteinas: 20.8, grasas: 51.5, grasasSat: 4.5, fibra: 8.6, sodio: 9,
    motivo: "Las semillas de girasol son un alimento de alta calidad nutricional, rico en grasas poliinsaturadas, proteína vegetal, fibra, vitamina E y minerales como el magnesio y el selenio. Su consumo regular dentro de pautas dietéticas que incluyen semillas contribuye a la salud cardiovascular e incluso se estudia su integración en protocolos dietéticos para el equilibrio hormonal femenino [1].",
    estudios: [
      {
        "pmid": "41018334",
        "titulo": "Efficacy of Seed Cycling as an Integrative Therapy for Premenstrual Syndrome and Polycystic Ovary Syndrome in Reproductive-Aged Women: A Systematic Review.",
        "revista": "Cureus",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41018334/"
      }
    ],
    sustitutos: [
      {
        nombre: "Semillas de chía",
        emoji: "🌱", mejor: true,
        kcal: 486, carbs: 42.1, azucares: 0.8, proteinas: 16.5, grasas: 30.7, grasasSat: 3.3, fibra: 34.4, sodio: 16,
        porque: "Ofrecen un perfil lipídico superior con un alto contenido de ácidos grasos omega-3 (ALA) frente al omega-6 del girasol, además de una cantidad significativamente mayor de fibra soluble."
      }
    ]
  },
  {
    id: "ia_semillas_de_lino",
    nombre: "Semillas de lino",
    aliases: ["semillas de lino"],
    categorias: ["Grasas", "Proteína vegetal"],
    emoji: "🌱",
    rating: "A",
    kcal: 534, carbs: 28.9, azucares: 1.5, proteinas: 18.3, grasas: 42.2, grasasSat: 3.7, fibra: 27.3, sodio: 0.03,
    motivo: "Las semillas de lino tienen una excelente calidad nutricional (Calificación A). Son una de las fuentes vegetales más ricas en ácido alfa-linolénico (omega-3), fibra dietética y lignanos, compuestos clave para mejorar la salud cardiovascular, digestiva y reducir la inflamación [1]. Además, su consumo habitual aporta beneficios metabólicos importantes en el control de la glucemia y la diabetes [2], su aceite destaca por sus propiedades bioactivas protectoras en comparación con otras grasas [3] y se consideran un alimento funcional de gran relevancia para la salud [4].",
    estudios: [
      {
        "pmid": "31130604",
        "titulo": "Dietary Flaxseed as a Strategy for Improving Human Health.",
        "revista": "Nutrients",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31130604/"
      },
      {
        "pmid": "26561065",
        "titulo": "Flaxseed and Diabetes.",
        "revista": "Current pharmaceutical design",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26561065/"
      },
      {
        "pmid": "37464425",
        "titulo": "A comprehensive review of the health benefits of flaxseed oil in relation to its chemical composition and comparison with other omega-3-rich oils.",
        "revista": "European journal of medical research",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37464425/"
      },
      {
        "pmid": "17011474",
        "titulo": "Flaxseed.",
        "revista": "Advances in food and nutrition research",
        "anio": "2006",
        "url": "https://pubmed.ncbi.nlm.nih.gov/17011474/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_semillas_de_sesamo",
    nombre: "Semillas de sésamo",
    aliases: ["semillas de sésamo"],
    categorias: ["Grasas", "Proteína vegetal"],
    emoji: "🌱",
    rating: "A",
    kcal: 573, carbs: 23.4, azucares: 0.3, proteinas: 17.7, grasas: 49.7, grasasSat: 7, fibra: 11.8, sodio: 11,
    motivo: "Las semillas de sésamo son un alimento altamente nutritivo debido a su excelente perfil de ácidos grasos insaturados, proteínas vegetales y fibra dietética. Destacan por su excepcional densidad de fitoquímicos y antioxidantes con efectos cardioprotectores y metabólicos positivos [1], además de contribuir a la mejora del perfil lipídico y el control de la glucemia [2].",
    estudios: [
      {
        "pmid": "36235731",
        "titulo": "Sesame (Sesamum indicum L.): A Comprehensive Review of Nutritional Value, Phytochemical Composition, Health Benefits, Development of Food, and Industrial Applications.",
        "revista": "Nutrients",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36235731/"
      },
      {
        "pmid": "39996006",
        "titulo": "Evaluating the effects of seed oils on lipid profile, inflammatory and oxidative markers, and glycemic control of diabetic and dyslipidemic patients: a systematic review of clinical studies.",
        "revista": "Frontiers in nutrition",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39996006/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_tempeh",
    nombre: "Tempeh",
    aliases: ["tempeh"],
    categorias: ["Proteína vegetal", "Proteínas"],
    emoji: "🫘",
    rating: "A",
    kcal: 192, carbs: 7.6, azucares: 0.8, proteinas: 20.3, grasas: 10.8, grasasSat: 2.2, fibra: 6, sodio: 10,
    motivo: "El tempeh es un alimento de excelente calidad nutricional, con un alto contenido de proteína vegetal y fibra, además de un bajo aporte de sodio y grasas saturadas. Al ser soja fermentada, aporta beneficios digestivos e inmunológicos [1]. Asimismo, el consumo de isoflavonas de soja cuenta con un perfil seguro a nivel metabólico y hormonal [2].",
    estudios: [
      {
        "pmid": "33569911",
        "titulo": "Tempeh: A semicentennial review on its health benefits, fermentation, safety, processing, sustainability, and affordability.",
        "revista": "Comprehensive reviews in food science and food safety",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33569911/"
      },
      {
        "pmid": "39433088",
        "titulo": "Effect of Soy Isoflavones on Measures of Estrogenicity: A Systematic Review and Meta-Analysis of Randomized Controlled Trials.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39433088/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_ternera_magra_picada_5",
    nombre: "Ternera magra picada (5%)",
    aliases: ["ternera magra picada (5%)"],
    categorias: ["Cárnicos", "Proteínas"],
    emoji: "🥩",
    rating: "D",
    kcal: 125, carbs: 0, azucares: 0, proteinas: 21, grasas: 5, grasasSat: 2.1, fibra: 0, sodio: 65,
    motivo: "Aunque su 5 % de grasa la hace una de las opciones más magras de la carne roja, sigue siendo carne roja, y los metaanálisis más recientes asocian un consumo alto y habitual con mayor riesgo cardiovascular [1] y de diabetes tipo 2 [2], con un efecto que crece con la cantidad consumida [3]. Además, la IARC (OMS) la clasifica como probablemente carcinógena para las personas (grupo 2A) por su relación con el cáncer colorrectal [4], y los metaanálisis asocian un consumo alto con un 10 % más de cáncer colorrectal, un 17 % más de colon, un 26 % más de pulmón y un 22 % más de hígado [5]. Por eso la calificamos D: mejor ocasional que diaria, y alternándola con pescado, legumbres o aves.",
    estudios: [
      {
        "pmid": "37264855",
        "titulo": "Red meat consumption, cardiovascular diseases, and diabetes: a systematic review and meta-analysis.",
        "revista": "European heart journal",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37264855/"
      },
      {
        "pmid": "39174161",
        "titulo": "Meat consumption and incident type 2 diabetes: an individual-participant federated meta-analysis of 1·97 million adults with 100 000 incident cases from 31 cohorts in 20 countries.",
        "revista": "The lancet. Diabetes & endocrinology",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39174161/"
      },
      {
        "pmid": "35491892",
        "titulo": "Associations of the consumption of unprocessed red meat and processed meat with the incidence of cardiovascular disease and mortality, and the dose-response relationship: A systematic review and meta-analysis of cohort studies.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35491892/"
      },
      {
        "pmid": "26514947",
        "titulo": "Carcinogenicity of consumption of red and processed meat.",
        "revista": "The Lancet. Oncology",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26514947/"
      },
      {
        "pmid": "34455534",
        "titulo": "Consumption of red meat and processed meat and cancer incidence: a systematic review and meta-analysis of prospective studies.",
        "revista": "European journal of epidemiology",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34455534/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pechuga de pollo",
        emoji: "🍗", mejor: true,
        kcal: 165, carbs: 0, azucares: 0, proteinas: 31, grasas: 3.6, grasasSat: 1, fibra: 0, sodio: 74,
        porque: "Más proteína por 100 g con menos grasa saturada y sin el matiz de riesgo de la carne roja."
      }
    ]
  },
  {
    id: "ia_tofu",
    nombre: "Tofu",
    aliases: ["tofu"],
    categorias: ["Proteína vegetal"],
    emoji: "⬜",
    rating: "A",
    kcal: 76, carbs: 1.9, azucares: 0.7, proteinas: 8, grasas: 4.8, grasasSat: 0.7, fibra: 0.3, sodio: 7,
    motivo: "El tofu es una fuente de proteína vegetal de alto valor biológico, completa y baja en grasas saturadas, además de ser naturalmente libre de colesterol. Es un alimento muy versátil y nutritivo, ideal para dietas vegetarianas, veganas o para quienes buscan reducir el consumo de proteínas animales. Contiene isoflavonas de soja, compuestos bioactivos que han sido estudiados por sus potenciales beneficios para la salud [1, 2], como su efecto en la salud ósea y cardiovascular, así como su papel en la modulación hormonal. Su bajo aporte calórico y su riqueza en nutrientes lo convierten en una opción excelente para una dieta equilibrada y saludable.",
    estudios: [
      {
        "pmid": "27886135",
        "titulo": "Soy and Health Update: Evaluation of the Clinical and Epidemiologic Literature.",
        "revista": "Nutrients",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27886135/"
      },
      {
        "pmid": "39433088",
        "titulo": "Effect of Soy Isoflavones on Measures of Estrogenicity: A Systematic Review and Meta-Analysis of Randomized Controlled Trials.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39433088/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_tomate",
    nombre: "Tomate",
    aliases: ["tomate"],
    categorias: ["Frutas", "Verduras y Hortalizas"],
    emoji: "🍅",
    rating: "A",
    kcal: 18, carbs: 3.9, azucares: 2.6, proteinas: 0.9, grasas: 0.2, grasasSat: 0.03, fibra: 1.2, sodio: 5,
    motivo: "El tomate es un alimento de muy bajo valor calórico, compuesto principalmente por agua y una excelente fuente de vitaminas (C, A, K), potasio y antioxidantes. Destaca por su alto contenido en licopeno, el carotenoide con mayor potencial antioxidante, que contribuye a la prevención de enfermedades cardiovasculares al combatir el estrés oxidativo y la inflamación [1]. También se ha investigado su papel en la salud de la próstata [2, 3] y sus beneficios generales para la salud debido a sus propiedades antioxidantes [3]. Su aporte de fibra contribuye a la salud digestiva y su bajo contenido en sodio y grasas lo convierte en un alimento ideal para una dieta equilibrada.",
    estudios: [
      {
        "pmid": "35216071",
        "titulo": "Lycopene in the Prevention of Cardiovascular Diseases.",
        "revista": "International journal of molecular sciences",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35216071/"
      },
      {
        "pmid": "29311132",
        "titulo": "The Epidemiology of Prostate Cancer.",
        "revista": "Cold Spring Harbor perspectives in medicine",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29311132/"
      },
      {
        "pmid": "34840666",
        "titulo": "Lycopene: Food Sources, Biological Activities, and Human Health Benefits.",
        "revista": "Oxidative medicine and cellular longevity",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34840666/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_tomate_frito",
    nombre: "Tomate frito",
    aliases: ["tomate frito"],
    categorias: ["Salsas", "Verduras y Hortalizas"],
    emoji: "🥫",
    rating: "C",
    kcal: 80, carbs: 7.5, azucares: 5.5, proteinas: 1.2, grasas: 4.5, grasasSat: 0.6, fibra: 1.3, sodio: 400,
    motivo: "Obtiene una calificación C debido a la presencia habitual de azúcares añadidos para corregir la acidez, el uso de aceites vegetales refinados y un contenido moderado de sodio. Sin embargo, el cocinado térmico del tomate incrementa la liberación y biodisponibilidad de los carotenoides (como el licopeno) frente al tomate crudo y favorece la composición de la microbiota intestinal [1][2].",
    estudios: [
      {
        "pmid": "37902310",
        "titulo": "Effects of different processed tomatoes on carotenoid release and microbiota composition during in vitro gastrointestinal digestion and colonic fermentation.",
        "revista": "Food & function",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37902310/"
      },
      {
        "pmid": "11137895",
        "titulo": "Estimation of carotenoid bioavailability from fresh stir-fried vegetables using an in vitro digestion/Caco-2 cell culture model.",
        "revista": "The Journal of nutritional biochemistry",
        "anio": "2000",
        "url": "https://pubmed.ncbi.nlm.nih.gov/11137895/"
      }
    ],
    sustitutos: [
      {
        nombre: "Tomate tamizado (Passata)",
        emoji: "🍅", mejor: true,
        kcal: 30, carbs: 4.5, azucares: 3.5, proteinas: 1.5, grasas: 0.2, grasasSat: 0.05, fibra: 1.5, sodio: 20,
        porque: "Es tomate natural cocido y triturado sin aceites ni azúcares añadidos, con un nivel de sodio mínimo y conservando los beneficios del licopeno."
      },
      {
        nombre: "Tomate frito casero con AOVE",
        emoji: "🍳", mejor: true,
        kcal: 65, carbs: 4, azucares: 3, proteinas: 1.1, grasas: 4.5, grasasSat: 0.6, fibra: 1.2, sodio: 120,
        porque: "Permite utilizar Aceite de Oliva Virgen Extra (AOVE) en lugar de aceites refinados, evitando el uso de azúcares añadidos y reduciendo el contenido de sal."
      }
    ]
  },
  {
    id: "ia_tomate_triturado",
    nombre: "Tomate triturado",
    aliases: ["tomate triturado"],
    categorias: ["Verduras y Hortalizas", "Salsas"],
    emoji: "🍅",
    rating: "A",
    kcal: 19, carbs: 3.8, azucares: 3.1, proteinas: 1.1, grasas: 0.2, grasasSat: 0.04, fibra: 1.2, sodio: 15,
    motivo: "El tomate triturado es un alimento excelente por su baja densidad calórica, aporte de agua, fibra y vitaminas. El proceso de homogenización y triturado favorece sustancialmente la biodisponibilidad del licopeno y otros nutrientes beneficiosos para la salud cardiovascular [1].",
    estudios: [
      {
        "pmid": "12587984",
        "titulo": "Tomatoes and cardiovascular health.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2003",
        "url": "https://pubmed.ncbi.nlm.nih.gov/12587984/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_tortilla_de_patata",
    nombre: "Tortilla de patata",
    aliases: ["tortilla de patata"],
    categorias: ["Platos Preparados"],
    emoji: "🥔🍳",
    rating: "C",
    kcal: 190, carbs: 18, azucares: 0.8, proteinas: 10, grasas: 13, grasasSat: 2.5, fibra: 1.5, sodio: 380,
    motivo: "Alimento con un buen aporte de proteínas de alto valor biológico provenientes del huevo y carbohidratos complejos de la patata. No obstante, su calificación 'C' se debe a su significativo contenido calórico y de grasa, principalmente por el aceite absorbido durante la fritura de las patatas, y a un contenido de sodio que puede ser elevado dependiendo de la sal añadida. La fibra es moderada. Su perfil nutricional puede mejorar sustancialmente con cambios en el método de cocción.",
    sustitutos: [
      {
        nombre: "Tortilla de patata al horno",
        emoji: "🥔🍳🔥", mejor: true,
        kcal: 130, carbs: 18, azucares: 0.8, proteinas: 10, grasas: 6, grasasSat: 2, fibra: 1.5, sodio: 300,
        porque: "Reduce significativamente el contenido calórico y de grasa al cocinar las patatas al horno o con mínima cantidad de aceite de oliva virgen extra (AOVE), en lugar de freírlas. Mantiene el aporte de proteínas y carbohidratos complejos."
      },
      {
        nombre: "Frittata de verduras y patata",
        emoji: "🥚🥦🥕", mejor: true,
        kcal: 110, carbs: 10, azucares: 2, proteinas: 9, grasas: 5, grasasSat: 1.5, fibra: 3, sodio: 250,
        porque: "Incrementa el aporte de fibra, vitaminas y minerales al incorporar una mayor variedad de vegetales, reduciendo a su vez el contenido de carbohidratos de la patata y las calorías si se cocina con poco aceite. El AOVE es siempre la mejor opción para cocinar y aliñar."
      }
    ]
  },
  {
    id: "ia_tortitas_de_avena",
    nombre: "Tortitas de avena",
    aliases: ["tortitas de avena"],
    categorias: ["Cereales", "Snacks"],
    emoji: "🌾",
    rating: "B",
    kcal: 388, carbs: 66, azucares: 1.2, proteinas: 12.5, grasas: 6.8, grasasSat: 1.2, fibra: 8.5, sodio: 0.15,
    motivo: "Aportan buena cantidad de fibra y carbohidratos complejos con un contenido muy bajo de azúcares sencillos. No obstante, el procesado y horneado a altas temperaturas en productos a base de cereales inflados o horneados puede desencadenar la formación de acrilamida [1] e incrementar su índice glucémico en comparación con el grano entero.",
    estudios: [
      {
        "pmid": "30730568",
        "titulo": "Acrylamide Content of Experimental and Commercial Flatbreads.",
        "revista": "Journal of food science",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30730568/"
      }
    ],
    sustitutos: [
      {
        nombre: "Copos de avena integrales",
        emoji: "🥣", mejor: true,
        kcal: 370, carbs: 59, azucares: 1, proteinas: 13.5, grasas: 6.9, grasasSat: 1.2, fibra: 10, sodio: 0.01,
        porque: "Conservan la estructura del grano entero intacta, proporcionando mayor saciedad, menor índice glucémico y evitando el procesado térmico severo que forma acrilamida."
      }
    ]
  },
  {
    id: "ia_te",
    nombre: "Té",
    aliases: ["té"],
    categorias: ["Bebidas"],
    emoji: "🍵",
    rating: "A",
    kcal: 1, carbs: 0.2, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 0,
    motivo: "El té es una infusión con un aporte calórico prácticamente nulo, ideal para la hidratación diaria. Destaca por su gran cantidad de compuestos bioactivos con efectos antioxidantes y saludables para el organismo [1, 2]. Contiene L-teanina, un aminoácido único con propiedades beneficiosas para la salud mental y física [3], además de catequinas altamente activas como el EGCG, cuya concentración es especialmente destacable en variedades preparadas de forma tradicional como el té matcha [4].",
    estudios: [
      {
        "pmid": "16582024",
        "titulo": "Beneficial effects of green tea--a review.",
        "revista": "Journal of the American College of Nutrition",
        "anio": "2006",
        "url": "https://pubmed.ncbi.nlm.nih.gov/16582024/"
      },
      {
        "pmid": "38056775",
        "titulo": "Biological potential and mechanisms of Tea's bioactive compounds: An Updated review.",
        "revista": "Journal of advanced research",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38056775/"
      },
      {
        "pmid": "35445053",
        "titulo": "L-Theanine: A Unique Functional Amino Acid in Tea (Camellia sinensis L.) With Multiple Health Benefits and Food Applications.",
        "revista": "Frontiers in nutrition",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35445053/"
      },
      {
        "pmid": "33375458",
        "titulo": "Health Benefits and Chemical Composition of Matcha Green Tea: A Review.",
        "revista": "Molecules (Basel, Switzerland)",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33375458/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_uva",
    nombre: "Uva",
    aliases: ["uva"],
    categorias: ["Frutas"],
    emoji: "🍇",
    rating: "A",
    kcal: 69, carbs: 18.1, azucares: 15.5, proteinas: 0.7, grasas: 0.2, grasasSat: 0.05, fibra: 0.9, sodio: 2,
    motivo: "La uva es una fruta altamente saludable, rica en polifenoles, potasio y fitoquímicos. Su contenido en antocianinas y flavonoides contribuye a la prevención de enfermedades cardiovasculares y neurodegenerativas [1], [2]. Asimismo, el consumo regular de frutas en la dieta se vincula con un menor riesgo de hipertensión y una mejor salud vascular [3], [4].",
    estudios: [
      {
        "pmid": "32825684",
        "titulo": "Anthocyanins: A Comprehensive Review of Their Chemical Properties and Health Effects on Cardiovascular and Neurodegenerative Diseases.",
        "revista": "Molecules (Basel, Switzerland)",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32825684/"
      },
      {
        "pmid": "19625699",
        "titulo": "Grapes and cardiovascular disease.",
        "revista": "The Journal of nutrition",
        "anio": "2009",
        "url": "https://pubmed.ncbi.nlm.nih.gov/19625699/"
      },
      {
        "pmid": "37106252",
        "titulo": "Fruit and vegetable consumption and the risk of hypertension: a systematic review and meta-analysis of prospective studies.",
        "revista": "European journal of nutrition",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37106252/"
      },
      {
        "pmid": "34242131",
        "titulo": "A Comprehensive Review on Varicose Veins: Preventive Measures and Different Treatments.",
        "revista": "Journal of the American Nutrition Association",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34242131/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_vinagre_de_manzana",
    nombre: "Vinagre de manzana",
    aliases: ["vinagre de manzana"],
    categorias: ["Condimentos y Aditivos"],
    emoji: "🍎",
    rating: "A",
    kcal: 21, carbs: 0.9, azucares: 0.4, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 5,
    motivo: "El vinagre de manzana es una opción excelente y acalórica para aliñar alimentos. La evidencia científica muestra sus efectos beneficiosos en el control glucémico y la sensibilidad a la insulina [1], la mejora de los perfiles lipídicos [2] y el apoyo en el control de peso corporal [3].",
    estudios: [
      {
        "pmid": "39949546",
        "titulo": "Effects of apple cider vinegar on glycemic control and insulin sensitivity in patients with type 2 diabetes: A GRADE-assessed systematic review and dose-response meta-analysis of controlled clinical trials.",
        "revista": "Frontiers in nutrition",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39949546/"
      },
      {
        "pmid": "34187442",
        "titulo": "The effect of apple cider vinegar on lipid profiles and glycemic parameters: a systematic review and meta-analysis of randomized clinical trials.",
        "revista": "BMC complementary medicine and therapies",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34187442/"
      },
      {
        "pmid": "38966098",
        "titulo": "Apple cider vinegar for weight management in Lebanese adolescents and young adults with overweight and obesity: a randomised, double-blind, placebo-controlled study.",
        "revista": "BMJ nutrition, prevention & health",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38966098/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_zanahoria",
    nombre: "Zanahoria",
    aliases: ["zanahoria"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🥕",
    rating: "A",
    kcal: 41, carbs: 9.6, azucares: 4.7, proteinas: 0.9, grasas: 0.2, grasasSat: 0.03, fibra: 2.8, sodio: 69,
    motivo: "La zanahoria es una verdura de raíz altamente nutritiva, caracterizada por su riqueza en fibra dietética, vitaminas (especialmente betacarotenos, precursores de la vitamina A, y vitamina C), y minerales. Contiene importantes compuestos bioactivos como polifenoles y flavonoides, que le confieren un potente potencial antioxidante [1]. Su consumo está asociado a múltiples beneficios para la salud, incluyendo la mejora de la salud cardiovascular como parte de una ingesta adecuada de frutas y verduras [2]. Es un alimento bajo en calorías, grasas y sodio, lo que la convierte en una opción excelente y esencial para una dieta equilibrada.",
    estudios: [
      {
        "pmid": "36497603",
        "titulo": "Root Vegetables-Composition, Health Effects, and Contaminants.",
        "revista": "International journal of environmental research and public health",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36497603/"
      },
      {
        "pmid": "33000670",
        "titulo": "Relation of Different Fruit and Vegetable Sources With Incident Cardiovascular Outcomes: A Systematic Review and Meta-Analysis of Prospective Cohort Studies.",
        "revista": "Journal of the American Heart Association",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33000670/"
      }
    ],
    sustitutos: []
  },
  {
    id: "alcachofa",
    nombre: "Alcachofa",
    aliases: ["alcachofa", "alcachofas"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🌿",
    rating: "A",
    kcal: 47, carbs: 10.5, azucares: 1, proteinas: 3.3, grasas: 0.2, grasasSat: 0.04, fibra: 5.4, sodio: 94,
    motivo: "Destaca por su fibra (incluida inulina, de acción prebiótica) y por compuestos como la cinarina. Los estudios, sobre todo con extractos, sugieren un efecto favorable sobre el perfil de lípidos [1] y la salud cardiometabólica [2]; el efecto de comerla entera está menos estudiado. Es una verdura poco calórica y muy saciante.",
    estudios: [
      {
        "pmid": "30308247",
        "titulo": "The effect of artichoke on lipid profile: A review of possible mechanisms of action.",
        "revista": "Pharmacological research",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30308247/"
      },
      {
        "pmid": "41270328",
        "titulo": "Artichoke and cardiometabolic health: A systematic and meta-analytic synthesis of current evidence.",
        "revista": "Diabetes & metabolic syndrome",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41270328/"
      }
    ],
    sustitutos: []
  },
  {
    id: "bacalao",
    nombre: "Bacalao",
    aliases: ["bacalao", "bacalao fresco"],
    categorias: ["Proteínas"],
    emoji: "🐟",
    rating: "B",
    kcal: 82, carbs: 0, azucares: 0, proteinas: 17.8, grasas: 0.7, grasasSat: 0.13, fibra: 0, sodio: 54,
    motivo: "Pescado blanco magro, con más de 17 g de proteína y menos de 1 g de grasa por 100 g, y rico en yodo y selenio. El metaanálisis sobre consumo de pescado y cardiopatía coronaria respalda su papel en una dieta cardiosaludable [1], y en conjunto el pescado se asocia con mejores resultados de salud [2]. Lo calificamos B y no A porque, como todo alimento de origen animal, aporta colesterol dietético (en torno a 40-50 mg por 100 g) que suma a la ingesta diaria [3]. Los valores son del bacalao fresco: el salado (en salazón) tiene muchísimo más sodio, salvo que se desale bien.",
    estudios: [
      {
        "pmid": "32751304",
        "titulo": "Fish Consumption and Coronary Heart Disease: A Meta-Analysis.",
        "revista": "Nutrients",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32751304/"
      },
      {
        "pmid": "35758202",
        "titulo": "Fish and human health: an umbrella review of observational studies.",
        "revista": "International journal of food sciences and nutrition",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35758202/"
      },
      {
        "pmid": "31838890",
        "titulo": "Dietary Cholesterol and Cardiovascular Risk: A Science Advisory From the American Heart Association.",
        "revista": "Circulation",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31838890/"
      }
    ],
    sustitutos: []
  },
  {
    id: "berenjena",
    nombre: "Berenjena",
    aliases: ["berenjena", "berenjenas"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🍆",
    rating: "A",
    kcal: 25, carbs: 5.9, azucares: 3.5, proteinas: 1, grasas: 0.2, grasasSat: 0.04, fibra: 3, sodio: 2,
    motivo: "Muy pocas calorías, fibra y potasio. La piel concentra antocianinas, pigmentos antioxidantes, y la revisión disponible describe diversos compuestos bioactivos con posible interés para la salud [1]. Ojo con la forma de cocinarla: absorbe mucho aceite al freírla, lo que multiplica sus calorías; al horno, a la plancha o asada mantiene su perfil ligero.",
    estudios: [
      {
        "pmid": "30064803",
        "titulo": "Health benefits and bioactive compounds of eggplant.",
        "revista": "Food chemistry",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30064803/"
      }
    ],
    sustitutos: []
  },
  {
    id: "brocoli",
    nombre: "Brócoli",
    aliases: ["brocoli", "brécol", "brecol", "brécoles", "brócoli"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🥦",
    rating: "A",
    kcal: 34, carbs: 6.6, azucares: 1.7, proteinas: 2.8, grasas: 0.4, grasasSat: 0.06, fibra: 2.6, sodio: 33,
    motivo: "Aporta muy pocas calorías junto con fibra, vitamina C, vitamina K y folato. Es una crucífera rica en glucosinolatos, a partir de los cuales se forma el sulforafano, un compuesto con actividad antioxidante y antiinflamatoria muy estudiado [1]. El consumo de crucíferas se ha relacionado con beneficios sobre varios resultados de salud [2]. Cocinado al vapor o al dente conserva mejor sus compuestos sensibles al calor.",
    estudios: [
      {
        "pmid": "30372361",
        "titulo": "Isothiocyanate from Broccoli, Sulforaphane, and Its Properties.",
        "revista": "Journal of medicinal food",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30372361/"
      },
      {
        "pmid": "34929422",
        "titulo": "Cruciferous vegetable and isothiocyanate intake and multiple health outcomes.",
        "revista": "Food chemistry",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34929422/"
      }
    ],
    sustitutos: []
  },
  {
    id: "caballa",
    nombre: "Caballa",
    aliases: ["caballa", "caballas", "verdel"],
    categorias: ["Proteínas", "Grasas"],
    emoji: "🐟",
    rating: "B",
    kcal: 205, carbs: 0, azucares: 0, proteinas: 18.6, grasas: 13.9, grasasSat: 3.3, fibra: 0, sodio: 90,
    motivo: "Pescado azul: su grasa es sobre todo insaturada y aporta omega-3 (EPA y DHA), además de vitamina D y B12. Los ácidos grasos EPA y DHA se han asociado con beneficios en distintas etapas de la vida [1], y el consumo de pescado en general con menor riesgo cardiovascular [2]. Al ser un pez pequeño, su contenido en mercurio es bajo en comparación con grandes depredadores como el pez espada. La calificamos B y no A porque aporta colesterol dietético (en torno a 70 mg por 100 g) y bastante grasa saturada para ser pescado (3,3 g por 100 g) [3].",
    estudios: [
      {
        "pmid": "22332096",
        "titulo": "Omega-3 fatty acids EPA and DHA: health benefits throughout life.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2012",
        "url": "https://pubmed.ncbi.nlm.nih.gov/22332096/"
      },
      {
        "pmid": "35108375",
        "titulo": "Relations between the Consumption of Fatty or Lean Fish and Risk of Cardiovascular Disease and All-Cause Mortality: A Systematic Review and Meta-Analysis.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35108375/"
      },
      {
        "pmid": "31838890",
        "titulo": "Dietary Cholesterol and Cardiovascular Risk: A Science Advisory From the American Heart Association.",
        "revista": "Circulation",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31838890/"
      }
    ],
    sustitutos: []
  },
  {
    id: "calabaza",
    nombre: "Calabaza",
    aliases: ["calabaza", "calabazas"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🎃",
    rating: "A",
    kcal: 26, carbs: 6.5, azucares: 2.8, proteinas: 1, grasas: 0.1, grasasSat: 0.05, fibra: 0.5, sodio: 1,
    motivo: "Aporta un dulzor natural con muy pocas calorías, y es rica en carotenoides (betacarotenos, precursores de la vitamina A) que le dan su color naranja [1][2]. Además de fibra y potasio, admite muchos usos: cremas, asada, purés o incluso en repostería saludable.",
    estudios: [
      {
        "pmid": "35684166",
        "titulo": "Nutritional Value, Phytochemical Potential, and Therapeutic Benefits of Pumpkin (Cucurbita sp.).",
        "revista": "Plants (Basel, Switzerland)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35684166/"
      },
      {
        "pmid": "36677916",
        "titulo": "Carotenoid Content and Profiles of Pumpkin Products and By-Products.",
        "revista": "Molecules (Basel, Switzerland)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36677916/"
      }
    ],
    sustitutos: []
  },
  {
    id: "cerveza",
    nombre: "Cerveza",
    aliases: ["cerveza", "cervezas", "cerveza rubia", "birra"],
    categorias: ["Bebidas"],
    emoji: "🍺",
    rating: "E",
    kcal: 43, carbs: 3.6, azucares: 0.1, proteinas: 0.5, grasas: 0, grasasSat: 0, fibra: 0, sodio: 4,
    motivo: "Aporta calorías del alcohol y carbohidratos sin apenas nutrientes. Contiene compuestos no alcohólicos (polifenoles del lúpulo, vitaminas del grupo B) que se han estudiado [1], pero no compensan el efecto del alcohol. El alcohol es un carcinógeno para las personas (grupo 1 de la IARC) [4]: causa cáncer de boca, faringe, laringe, esófago, hígado, colon y recto y mama, y el riesgo aumenta con la cantidad [5]. El mayor metaanálisis de mortalidad (107 estudios, 4,8 millones de personas) no encontró ningún beneficio en consumos bajos, y el riesgo de morir subió un 19 % con 45-64 g de alcohol al día y un 35 % con 65 g o más [2]. El análisis global más amplio concluye que el nivel de consumo que minimiza el riesgo para la salud es cero [6]. Por eso la calificamos E: evidentemente, lo recomendable es 0 g de alcohol al día, y cualquier otra cifra es peligrosa.",
    estudios: [
      {
        "pmid": "31782326",
        "titulo": "Beer and its non-alcoholic compounds in health and disease.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31782326/"
      },
      {
        "pmid": "37000449",
        "titulo": "Association Between Daily Alcohol Intake and Risk of All-Cause Mortality: A Systematic Review and Meta-analyses.",
        "revista": "JAMA network open",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37000449/"
      },
      {
        "pmid": "34579050",
        "titulo": "Alcohol and Cancer: Epidemiology and Biological Mechanisms.",
        "revista": "Nutrients",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34579050/"
      },
      {
        "pmid": "27353523",
        "titulo": "Carcinogenic compounds in alcoholic beverages: an update.",
        "revista": "Archives of toxicology",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27353523/"
      },
      {
        "pmid": "25422909",
        "titulo": "Alcohol consumption and site-specific cancer risk: a comprehensive dose-response meta-analysis.",
        "revista": "British journal of cancer",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25422909/"
      },
      {
        "pmid": "30146330",
        "titulo": "Alcohol use and burden for 195 countries and territories, 1990-2016: a systematic analysis for the Global Burden of Disease Study 2016.",
        "revista": "Lancet (London, England)",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30146330/"
      }
    ],
    sustitutos: [
      {
        nombre: "Cerveza sin alcohol (0,0)",
        emoji: "🍺", mejor: true,
        kcal: 20, carbs: 4.5, azucares: 3, proteinas: 0.3, grasas: 0, grasasSat: 0, fibra: 0, sodio: 5,
        porque: "Mantiene el sabor y el ritual con menos de la mitad de calorías y sin alcohol."
      }
    ]
  },
  {
    id: "coliflor",
    nombre: "Coliflor",
    aliases: ["coliflor", "coliflores"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🥬",
    rating: "A",
    kcal: 25, carbs: 5, azucares: 1.9, proteinas: 1.9, grasas: 0.3, grasasSat: 0.1, fibra: 2, sodio: 30,
    motivo: "Muy baja en calorías y con fibra, vitamina C y vitamina K. Como el brócoli, es una crucífera: sus glucosinolatos dan lugar a isotiocianatos, compuestos cuyo posible papel protector se investiga desde hace años [1]. Su textura neutra permite usarla triturada como alternativa baja en carbohidratos al arroz o al puré de patata.",
    estudios: [
      {
        "pmid": "29468815",
        "titulo": "Isothiocyanates: Translating the Power of Plants to People.",
        "revista": "Molecular nutrition & food research",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29468815/"
      }
    ],
    sustitutos: []
  },
  {
    id: "croissant",
    nombre: "Croissant",
    aliases: ["croissant", "croissants", "cruasán", "cruasan", "cruasanes"],
    categorias: ["Dulces"],
    emoji: "🥐",
    rating: "E",
    kcal: 406, carbs: 45.8, azucares: 11.3, proteinas: 8.2, grasas: 21, grasasSat: 11.7, fibra: 2.4, sodio: 400,
    motivo: "Bollería de harina refinada y mucha mantequilla o margarina: más de 400 kcal por 100 g, con 11,7 g de grasa saturada y 11 g de azúcares. La bollería industrial es un producto ultraprocesado, y los metaanálisis asocian un mayor consumo de ultraprocesados con más riesgo de mortalidad y de enfermedades cardiometabólicas [1][2]. Por eso lo calificamos E: no es un alimento para el día a día. Si te apetece, mejor uno artesano y de forma muy ocasional.",
    estudios: [
      {
        "pmid": "38418082",
        "titulo": "Ultra-processed food exposure and adverse health outcomes: umbrella review of epidemiological meta-analyses.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38418082/"
      },
      {
        "pmid": "38688162",
        "titulo": "Ultra-processed foods and human health: An umbrella review and updated meta-analyses of observational evidence.",
        "revista": "Clinical nutrition (Edinburgh, Scotland)",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38688162/"
      }
    ],
    sustitutos: [
      {
        nombre: "Tostada de pan integral con AOVE y tomate",
        emoji: "🍞", mejor: true,
        kcal: 280, carbs: 42, azucares: 4, proteinas: 9.5, grasas: 8, grasasSat: 1.2, fibra: 6.5, sodio: 480,
        porque: "Más fibra y grasas insaturadas del aceite de oliva, mucha menos grasa saturada y sin azúcares añadidos, con un desayuno igual de rápido."
      }
    ]
  },
  {
    id: "cuscus",
    nombre: "Cuscús cocido",
    aliases: ["cuscus", "cuscús", "couscous", "cous cous", "cuscús cocido"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "C",
    kcal: 112, carbs: 23.2, azucares: 0.1, proteinas: 3.8, grasas: 0.2, grasasSat: 0.04, fibra: 1.4, sodio: 5,
    motivo: "El cuscús tradicional es sémola de trigo refinada: aporta poca fibra (1,4 g por 100 g) y una carga glucémica considerable. El consumo de cereales integrales se asocia con menor riesgo cardiovascular [1] y una menor carga glucémica de la dieta con mejores resultados de salud [2], por lo que la versión integral o el uso de quinoa son mejores opciones habituales.",
    estudios: [
      {
        "pmid": "29039970",
        "titulo": "Food groups and risk of coronary heart disease, stroke and heart failure: A systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29039970/"
      },
      {
        "pmid": "38272606",
        "titulo": "Association of glycaemic index and glycaemic load with type 2 diabetes, cardiovascular disease, cancer, and all-cause mortality: a meta-analysis of mega cohorts of more than 100 000 participants.",
        "revista": "The lancet. Diabetes & endocrinology",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38272606/"
      }
    ],
    sustitutos: [
      {
        nombre: "Cuscús integral",
        emoji: "🌾", mejor: true,
        kcal: 113, carbs: 23.2, azucares: 0.4, proteinas: 4.1, grasas: 0.3, grasasSat: 0.05, fibra: 2.2, sodio: 8,
        porque: "Conserva el salvado del grano: más fibra y saciedad con la misma textura y el mismo tiempo de preparación."
      },
      {
        nombre: "Quinoa (cocida)",
        emoji: "🌾", mejor: true,
        kcal: 120, carbs: 21.3, azucares: 0.9, proteinas: 4.4, grasas: 1.9, grasasSat: 0.2, fibra: 2.8, sodio: 7,
        porque: "Más proteína y fibra, sin gluten y con grasas insaturadas; se usa igual en ensaladas y guarniciones."
      }
    ]
  },
  {
    id: "esparragos",
    nombre: "Espárragos",
    aliases: ["esparragos", "espárrago", "esparrago", "espárragos verdes", "esparragos verdes", "espárragos"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🌱",
    rating: "A",
    kcal: 20, carbs: 3.9, azucares: 1.9, proteinas: 2.2, grasas: 0.1, grasasSat: 0.04, fibra: 2.1, sodio: 2,
    motivo: "Solo unas 20 kcal por 100 g, con folato, vitamina K y fibra. Contienen asparagina y compuestos fenólicos y saponinas cuyas propiedades se revisan en la literatura científica [1]. Tras comerlos, el olor característico de la orina es inofensivo.",
    estudios: [
      {
        "pmid": "38254589",
        "titulo": "A Review of the Pro-Health Activity of Asparagus officinalis L. and Its Components.",
        "revista": "Foods (Basel, Switzerland)",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38254589/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ternera_filete",
    nombre: "Filete de ternera",
    aliases: ["filete de ternera", "ternera", "solomillo de ternera", "lomo de ternera"],
    categorias: ["Cárnicos", "Proteínas"],
    emoji: "🥩",
    rating: "D",
    kcal: 135, carbs: 0, azucares: 0, proteinas: 21, grasas: 5, grasasSat: 2.1, fibra: 0, sodio: 60,
    motivo: "Aunque es un corte magro y aporta proteína completa, hierro hemo, zinc y vitamina B12, es carne roja y los metaanálisis más recientes asocian un consumo alto y habitual con mayor riesgo cardiovascular [1] y de diabetes tipo 2 [2], con un efecto que crece con la cantidad consumida [3]. Además, la IARC (OMS) la clasifica como probablemente carcinógena para las personas (grupo 2A) por su relación con el cáncer colorrectal [4], y los metaanálisis asocian un consumo alto con un 10 % más de cáncer colorrectal, un 17 % más de colon, un 26 % más de pulmón y un 22 % más de hígado [5]. Por eso la calificamos D: es mejor tratarla como un plato ocasional y alternarla con pescado, legumbres o aves.",
    estudios: [
      {
        "pmid": "37264855",
        "titulo": "Red meat consumption, cardiovascular diseases, and diabetes: a systematic review and meta-analysis.",
        "revista": "European heart journal",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37264855/"
      },
      {
        "pmid": "39174161",
        "titulo": "Meat consumption and incident type 2 diabetes: an individual-participant federated meta-analysis of 1·97 million adults with 100 000 incident cases from 31 cohorts in 20 countries.",
        "revista": "The lancet. Diabetes & endocrinology",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39174161/"
      },
      {
        "pmid": "35491892",
        "titulo": "Associations of the consumption of unprocessed red meat and processed meat with the incidence of cardiovascular disease and mortality, and the dose-response relationship: A systematic review and meta-analysis of cohort studies.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35491892/"
      },
      {
        "pmid": "26514947",
        "titulo": "Carcinogenicity of consumption of red and processed meat.",
        "revista": "The Lancet. Oncology",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26514947/"
      },
      {
        "pmid": "34455534",
        "titulo": "Consumption of red meat and processed meat and cancer incidence: a systematic review and meta-analysis of prospective studies.",
        "revista": "European journal of epidemiology",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34455534/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pechuga de pollo",
        emoji: "🍗", mejor: true,
        kcal: 165, carbs: 0, azucares: 0, proteinas: 31, grasas: 3.6, grasasSat: 1, fibra: 0, sodio: 74,
        porque: "Más proteína por 100 g con menos grasa saturada y sin el matiz de riesgo de la carne roja."
      }
    ]
  },
  {
    id: "gambas",
    nombre: "Gambas",
    aliases: ["gambas", "gamba", "camarones"],
    categorias: ["Proteínas"],
    emoji: "🦐",
    rating: "B",
    kcal: 85, carbs: 0, azucares: 0, proteinas: 20.1, grasas: 0.5, grasasSat: 0.1, fibra: 0, sodio: 119,
    motivo: "Marisco muy magro: unos 20 g de proteína con apenas 0,5 g de grasa por 100 g, y rico en yodo y selenio. Tienen bastante colesterol (en torno a 150-190 mg por 100 g): un ensayo clásico con gambas observó subidas de LDL, y también de HDL [1], y la revisión sobre marisco no señala un riesgo especial en el consumo habitual [2], pero el colesterol dietético cuenta dentro de la ingesta diaria [3]. Por eso las calificamos B y no A. Cuidado con el sodio si son cocidas o en conserva.",
    estudios: [
      {
        "pmid": "8901790",
        "titulo": "Effects of shrimp consumption on plasma lipoproteins.",
        "revista": "The American journal of clinical nutrition",
        "anio": "1996",
        "url": "https://pubmed.ncbi.nlm.nih.gov/8901790/"
      },
      {
        "pmid": "33527847",
        "titulo": "Shellfish consumption and health: A comprehensive review of human studies and recommendations for enhanced public policy.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33527847/"
      },
      {
        "pmid": "31838890",
        "titulo": "Dietary Cholesterol and Cardiovascular Risk: A Science Advisory From the American Heart Association.",
        "revista": "Circulation",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31838890/"
      }
    ],
    sustitutos: []
  },
  {
    id: "judias_verdes",
    nombre: "Judías verdes",
    aliases: ["judias verdes", "judía verde", "judia verde", "judías verdes", "ejotes"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🫛",
    rating: "A",
    kcal: 31, carbs: 7, azucares: 3.3, proteinas: 1.8, grasas: 0.2, grasasSat: 0.05, fibra: 2.7, sodio: 6,
    motivo: "Verdura verde con pocas calorías, fibra, vitamina K y folato. Un mayor consumo de frutas y verduras se asocia con menor riesgo de enfermedad cardiovascular y de mortalidad [1], y las judías verdes son una forma sencilla de sumar raciones: hervidas, al vapor, salteadas o al horno.",
    estudios: [
      {
        "pmid": "28338764",
        "titulo": "Fruit and vegetable intake and the risk of cardiovascular disease, total cancer and all-cause mortality-a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "International journal of epidemiology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28338764/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_kale",
    nombre: "Kale",
    aliases: ["kale"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🥬",
    rating: "A",
    kcal: 35, carbs: 4.4, azucares: 1, proteinas: 2.9, grasas: 1.5, grasasSat: 0.2, fibra: 4.1, sodio: 53,
    motivo: "El kale (col rizada) es una verdura de hoja verde de excelente densidad nutricional. Presenta un aporte calórico muy bajo junto con una notable cantidad de fibra dietética, vitaminas (A, C, K) y minerales. Como miembro destacado de la familia de las crucíferas, contiene glucosinolatos precursores de isotiocianatos bioactivos como el sulforafano [1], compuestos ampliamente estudiados por sus propiedades antioxidantes, antiinflamatorias y de protección celular [1].",
    estudios: [
      {
        "pmid": "30372361",
        "titulo": "Isothiocyanate from Broccoli, Sulforaphane, and Its Properties.",
        "revista": "Journal of medicinal food",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30372361/"
      }
    ],
    sustitutos: []
  },
  {
    id: "kiwi",
    nombre: "Kiwi",
    aliases: ["kiwi", "kiwis"],
    categorias: ["Frutas"],
    emoji: "🥝",
    rating: "A",
    kcal: 61, carbs: 14.7, azucares: 9, proteinas: 1.1, grasas: 0.5, grasasSat: 0.03, fibra: 3, sodio: 3,
    motivo: "Aporta más vitamina C por 100 g que la naranja, además de fibra, potasio y vitamina K; contiene actinidina, una enzima que ayuda a digerir proteínas. Las revisiones recogen sus atributos nutricionales [1] y el metaanálisis disponible sugiere efectos favorables sobre marcadores de salud metabólica [2].",
    estudios: [
      {
        "pmid": "29470689",
        "titulo": "The nutritional and health attributes of kiwifruit: a review.",
        "revista": "European journal of nutrition",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29470689/"
      },
      {
        "pmid": "30774402",
        "titulo": "Effect of kiwifruit on metabolic health in patients with cardiovascular risk factors: a systematic review and meta-analysis.",
        "revista": "Diabetes, metabolic syndrome and obesity : targets and therapy",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30774402/"
      }
    ],
    sustitutos: []
  },
  {
    id: "kefir",
    nombre: "Kéfir",
    aliases: ["kefir", "kéfir", "kefir de leche"],
    categorias: ["Lácteos"],
    emoji: "🥛",
    rating: "A",
    kcal: 55, carbs: 4.5, azucares: 4.5, proteinas: 3.6, grasas: 3, grasasSat: 1.9, fibra: 0, sodio: 40,
    motivo: "Leche fermentada con una gran diversidad de bacterias y levaduras, además de calcio y proteína. Las revisiones describen sus beneficios nutricionales y para la salud [1] y el metaanálisis disponible recoge efectos favorables de sus compuestos bioactivos [2]. Mejor natural, sin azúcares añadidos.",
    estudios: [
      {
        "pmid": "28222814",
        "titulo": "Milk kefir: nutritional, microbiological and health benefits.",
        "revista": "Nutrition research reviews",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28222814/"
      },
      {
        "pmid": "34745425",
        "titulo": "Bioactive Compounds from Kefir and Their Potential Benefits on Health: A Systematic Review and Meta-Analysis.",
        "revista": "Oxidative medicine and cellular longevity",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34745425/"
      }
    ],
    sustitutos: []
  },
  {
    id: "melocoton",
    nombre: "Melocotón",
    aliases: ["melocoton", "melocotones", "durazno", "duraznos", "melocotón"],
    categorias: ["Frutas"],
    emoji: "🍑",
    rating: "A",
    kcal: 39, carbs: 9.5, azucares: 8.4, proteinas: 0.9, grasas: 0.3, grasasSat: 0.02, fibra: 1.5, sodio: 0,
    motivo: "Fruta de temporada con pocas calorías, vitamina C, potasio y compuestos fenólicos. Un mayor consumo de fruta entera se ha asociado con menor riesgo de diabetes tipo 2 [1], y de frutas y verduras en general con menor riesgo cardiovascular y de mortalidad [2]. En almíbar es otra cosa: añade azúcares libres.",
    estudios: [
      {
        "pmid": "23990623",
        "titulo": "Fruit consumption and risk of type 2 diabetes: results from three prospective longitudinal cohort studies.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2013",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23990623/"
      },
      {
        "pmid": "28338764",
        "titulo": "Fruit and vegetable intake and the risk of cardiovascular disease, total cancer and all-cause mortality-a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "International journal of epidemiology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28338764/"
      }
    ],
    sustitutos: []
  },
  {
    id: "melon",
    nombre: "Melón",
    aliases: ["melon", "melón", "melones", "melón cantalupo"],
    categorias: ["Frutas"],
    emoji: "🍈",
    rating: "A",
    kcal: 34, carbs: 8.2, azucares: 7.9, proteinas: 0.8, grasas: 0.2, grasasSat: 0.05, fibra: 0.9, sodio: 16,
    motivo: "Fruta muy hidratante y poco calórica, con vitamina C, potasio y, en las variedades de pulpa naranja, provitamina A. Como el resto de la fruta entera, se enmarca en un patrón en el que comer más frutas y verduras se asocia con menor riesgo cardiovascular y de mortalidad [1].",
    estudios: [
      {
        "pmid": "28338764",
        "titulo": "Fruit and vegetable intake and the risk of cardiovascular disease, total cancer and all-cause mortality-a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "International journal of epidemiology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28338764/"
      }
    ],
    sustitutos: []
  },
  {
    id: "merluza",
    nombre: "Merluza",
    aliases: ["merluza", "pescadilla"],
    categorias: ["Proteínas"],
    emoji: "🐟",
    rating: "A",
    kcal: 80, carbs: 0, azucares: 0, proteinas: 17.4, grasas: 1.3, grasasSat: 0.3, fibra: 0, sodio: 90,
    motivo: "Pescado blanco muy magro: proteína de buena calidad con apenas un gramo de grasa, además de yodo, selenio y vitamina B12. El consumo de pescado se asocia con menor riesgo cardiovascular y mejores resultados de salud [1][2]. Al horno, a la plancha o al vapor conserva su perfil ligero.",
    estudios: [
      {
        "pmid": "35758202",
        "titulo": "Fish and human health: an umbrella review of observational studies.",
        "revista": "International journal of food sciences and nutrition",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35758202/"
      },
      {
        "pmid": "35108375",
        "titulo": "Relations between the Consumption of Fatty or Lean Fish and Risk of Cardiovascular Disease and All-Cause Mortality: A Systematic Review and Meta-Analysis.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35108375/"
      }
    ],
    sustitutos: []
  },
  {
    id: "naranja",
    nombre: "Naranja",
    aliases: ["naranja", "naranjas"],
    categorias: ["Frutas"],
    emoji: "🍊",
    rating: "A",
    kcal: 47, carbs: 11.8, azucares: 9.4, proteinas: 0.9, grasas: 0.1, grasasSat: 0.02, fibra: 2.4, sodio: 0,
    motivo: "Fuente clásica de vitamina C, con folato, potasio y flavonoides como la hesperidina [1]. Entera aporta fibra y sacia; en zumo pierde la fibra y concentra el azúcar de varias piezas, por eso conviene preferir la fruta entera. Un mayor consumo de frutas y verduras se asocia con menor riesgo cardiovascular y de mortalidad [2].",
    estudios: [
      {
        "pmid": "35204122",
        "titulo": "Bioactive Compounds of Citrus Fruits: A Review of Composition and Health Benefits of Carotenoids, Flavonoids, Limonoids, and Terpenes.",
        "revista": "Antioxidants (Basel, Switzerland)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35204122/"
      },
      {
        "pmid": "28338764",
        "titulo": "Fruit and vegetable intake and the risk of cardiovascular disease, total cancer and all-cause mortality-a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "International journal of epidemiology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28338764/"
      }
    ],
    sustitutos: []
  },
  {
    id: "queso_cottage",
    nombre: "Queso cottage",
    aliases: ["queso cottage", "cottage", "queso cottage natural"],
    categorias: ["Lácteos"],
    emoji: "🧀",
    rating: "B",
    kcal: 98, carbs: 3.4, azucares: 2.7, proteinas: 11.1, grasas: 4.3, grasasSat: 1.7, fibra: 0, sodio: 364,
    motivo: "Lácteo fresco muy proteico (11 g por 100 g, sobre todo caseína, de digestión lenta) y moderado en grasa; se ha puesto de moda como base cremosa para recetas dulces y saladas. Las revisiones lo describen como un lácteo fermentado con potencial nutricional aún poco explorado [1]. Su punto débil es el sodio (unos 360 mg por 100 g): mejor elegir versiones bajas en sal.",
    estudios: [
      {
        "pmid": "40188423",
        "titulo": "Cottage cheese, a relatively underexplored cultured dairy product with potential health benefits?",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40188423/"
      }
    ],
    sustitutos: []
  },
  {
    id: "quinoa",
    nombre: "Quinoa cocida",
    aliases: ["quinoa", "quinua", "quinoa cocida"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "A",
    kcal: 120, carbs: 21.3, azucares: 0.9, proteinas: 4.4, grasas: 1.9, grasasSat: 0.2, fibra: 2.8, sodio: 7,
    motivo: "Pseudocereal sin gluten con una proteína de buena calidad (aporta todos los aminoácidos esenciales), fibra, magnesio, hierro y grasas mayoritariamente insaturadas [1][2]. Contiene saponinas en la cubierta que dan sabor amargo: conviene enjuagarla bien antes de cocerla.",
    estudios: [
      {
        "pmid": "26114306",
        "titulo": "Quinoa: Nutritional, functional, and antinutritional aspects.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26114306/"
      },
      {
        "pmid": "36608550",
        "titulo": "Nutrient composition, functional activity and industrial applications of quinoa (Chenopodium quinoa Willd.).",
        "revista": "Food chemistry",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36608550/"
      }
    ],
    sustitutos: []
  },
  {
    id: "sandia",
    nombre: "Sandía",
    aliases: ["sandia", "sandías", "sandias", "sandía"],
    categorias: ["Frutas"],
    emoji: "🍉",
    rating: "A",
    kcal: 30, carbs: 7.6, azucares: 6.2, proteinas: 0.6, grasas: 0.2, grasasSat: 0.02, fibra: 0.4, sodio: 1,
    motivo: "Más de un 90 % de agua y unas 30 kcal por 100 g: muy hidratante. Contiene licopeno y citrulina, un aminoácido cuyo posible efecto sobre la salud cardiometabólica se estudia [1]. Su índice glucémico es alto, pero la carga glucémica de una ración es baja por lo poco concentrada que está en carbohidratos.",
    estudios: [
      {
        "pmid": "34894302",
        "titulo": "Watermelon and L-Citrulline in Cardio-Metabolic Health: Review of the Evidence 2000-2020.",
        "revista": "Current atherosclerosis reports",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34894302/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ia_chirimoya",
    nombre: "Chirimoya",
    aliases: ["chirimoya", "chirimoyas"],
    categorias: ["Frutas"],
    emoji: "🍈",
    rating: "A",
    kcal: 79, carbs: 18, azucares: 13, proteinas: 1.6, grasas: 0.6, grasasSat: 0.1, fibra: 3, sodio: 4,
    motivo: "La chirimoya es una fruta tropical con una densidad nutricional notable: casi 3 g de fibra por 100 g, que ayuda a moderar la absorción de sus azúcares naturales, junto con vitamina C, potasio y compuestos fenólicos con actividad antioxidante [1]. Su perfil nutricional y nutracéutico se mantiene favorable en las principales variedades comerciales [2].",
    estudios: [
      {
        "pmid": "32512771",
        "titulo": "Chemical Profile and Biological Activity of Cherimoya (Annona cherimola Mill.) and Atemoya (Annona atemoya) Leaves.",
        "revista": "Molecules (Basel, Switzerland)",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32512771/"
      },
      {
        "pmid": "33374394",
        "titulo": "Pomological, Sensorial, Nutritional and Nutraceutical Profile of Seven Cultivars of Cherimoya (Annona cherimola Mill).",
        "revista": "Foods (Basel, Switzerland)",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33374394/"
      }
    ],
    sustitutos: []
  },
  {
    id: "guisantes",
    nombre: "Guisantes (cocidos)",
    aliases: ["guisantes", "guisantes cocidos", "arvejas", "petit pois"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🟢",
    rating: "A",
    kcal: 84, carbs: 14, azucares: 5.7, proteinas: 5.4, grasas: 0.4, grasasSat: 0.1, fibra: 5.5, sodio: 3,
    motivo: "Los guisantes son una legumbre-verdura con un perfil poco habitual: aportan fibra y proteína vegetal en cantidades notables para tratarse de una hortaliza, lo que ayuda a la saciedad y a moderar el pico glucémico de la comida [1]. Como el resto de legumbres, se asocian de forma consistente a una mejor salud cardiometabólica [2].",
    estudios: [
      {
        "pmid": "39510482",
        "titulo": "A comprehensive review on composition to application of pea protein and its components.",
        "revista": "International journal of biological macromolecules",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39510482/"
      },
      {
        "pmid": "25061763",
        "titulo": "Nutritional and health benefits of pulses.",
        "revista": "Applied physiology, nutrition, and metabolism = Physiologie appliquee, nutrition et metabolisme",
        "anio": "2014",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25061763/"
      }
    ],
    sustitutos: []
  },
  {
    id: "aceitunas",
    nombre: "Aceitunas verdes",
    aliases: ["aceitunas", "aceitunas verdes", "olivas"],
    categorias: ["Grasas"],
    emoji: "🫒",
    rating: "C",
    kcal: 145, carbs: 3.8, azucares: 0.5, proteinas: 1, grasas: 15, grasasSat: 2, fibra: 3.3, sodio: 1550,
    motivo: "Las aceitunas de mesa aportan grasa mayoritariamente monoinsaturada, similar a la del AOVE, junto con polifenoles propios del olivo [1] — la misma familia de compuestos ligada a un menor riesgo cardiovascular dentro de la dieta mediterránea [2]. Su punto débil es la sal del proceso de conservación en salmuera: unos 1.500 mg de sodio por 100 g, así que conviene tratarlas como aderezo y no como ración principal.",
    estudios: [
      {
        "pmid": "33354328",
        "titulo": "Table olives and health: a review.",
        "revista": "Journal of nutritional science",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33354328/"
      },
      {
        "pmid": "29897866",
        "titulo": "Primary Prevention of Cardiovascular Disease with a Mediterranean Diet Supplemented with Extra-Virgin Olive Oil or Nuts.",
        "revista": "The New England journal of medicine",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29897866/"
      }
    ],
    sustitutos: [
      {
        nombre: "AOVE (aceite de oliva virgen extra)",
        emoji: "🫒", mejor: true,
        kcal: 884, carbs: 0, azucares: 0, proteinas: 0, grasas: 100, grasasSat: 14, fibra: 0, sodio: 0,
        porque: "Mismo tipo de grasa saludable, sin la sal de la salmuera."
      }
    ]
  },
  {
    id: "seitan",
    nombre: "Seitán",
    aliases: ["seitan", "seitán"],
    categorias: ["Proteína vegetal"],
    emoji: "🌾",
    rating: "A",
    kcal: 121, carbs: 4, azucares: 0.5, proteinas: 25, grasas: 1.9, grasasSat: 0.3, fibra: 0.6, sodio: 15,
    motivo: "El seitán es gluten de trigo hidratado y cocido: prácticamente toda su caloría es proteína (unos 25 g por 100 g) con muy poca grasa, lo que lo convierte en una alternativa cárnica muy magra [1]. Al ser gluten puro, no es apto para personas celíacas o con sensibilidad al gluten, y su perfil de aminoácidos es menos completo que el de la soja o los lácteos [2].",
    estudios: [
      {
        "pmid": "36794485",
        "titulo": "Comparison of life cycle assessments and nutritional contents of soy protein and wheat protein (seitan) based vegan bacon products for human and environmental health.",
        "revista": "Journal of the science of food and agriculture",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36794485/"
      },
      {
        "pmid": "28244676",
        "titulo": "What is gluten?",
        "revista": "Journal of gastroenterology and hepatology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28244676/"
      }
    ],
    sustitutos: []
  },
  {
    id: "proteina_whey",
    nombre: "Proteína de suero en polvo (whey)",
    aliases: ["proteina en polvo", "whey", "proteina de suero", "batido de proteinas"],
    categorias: ["Suplemento Alimenticio"],
    emoji: "🥤",
    rating: "A",
    kcal: 375, carbs: 6, azucares: 4, proteinas: 78, grasas: 6, grasasSat: 3.5, fibra: 1, sodio: 150,
    motivo: "La proteína de suero es una de las fuentes de proteína mejor estudiadas para estimular la síntesis de proteína muscular, gracias a su perfil de aminoácidos esenciales y su rápida digestión [1], con beneficios documentados incluso en personas mayores con sarcopenia [2]. Es un suplemento, no un alimento imprescindible: solo aporta ventaja real si te cuesta llegar a tu objetivo de proteína solo con comida.",
    estudios: [
      {
        "pmid": "25757896",
        "titulo": "Supplemental protein in support of muscle mass and health: advantage whey.",
        "revista": "Journal of food science",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25757896/"
      },
      {
        "pmid": "37196876",
        "titulo": "Whey Protein Supplementation with or without Vitamin D on Sarcopenia-Related Measures: A Systematic Review and Meta-Analysis.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37196876/"
      }
    ],
    sustitutos: []
  },
  {
    id: "yogur_griego",
    nombre: "Yogur griego natural",
    aliases: ["yogur griego", "yogur griego natural", "yogur griego sin azucar"],
    categorias: ["Lácteos"],
    emoji: "🥣",
    rating: "A",
    kcal: 97, carbs: 4, azucares: 4, proteinas: 9, grasas: 5, grasasSat: 3.2, fibra: 0, sodio: 36,
    motivo: "Con un colado que concentra la proteína (unos 9 g por 100 g, el doble que un yogur natural normal) y menos azúcar residual, el yogur griego natural favorece más la saciedad que un yogur convencional [1]. Los ensayos con deportistas muestran además menores marcadores de inflamación sistémica tras su consumo regular [2]. Elige siempre la versión natural sin azucarar: las de sabores suman mucho azúcar añadido.",
    estudios: [
      {
        "pmid": "33405074",
        "titulo": "Effect of Yogurt Consumption on Metabolic Syndrome Risk Factors: a Narrative Review.",
        "revista": "Current nutrition reports",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33405074/"
      },
      {
        "pmid": "40944203",
        "titulo": "Resistance Exercise Training and Greek Yogurt Consumption Modulate Markers of Systemic Inflammation in Healthy Young Males-A Secondary Analysis of a Randomized Controlled Trial.",
        "revista": "Nutrients",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40944203/"
      }
    ],
    sustitutos: []
  },
  {
    id: "mozzarella",
    nombre: "Queso mozzarella",
    aliases: ["mozzarella", "queso mozzarella", "bola de mozzarella"],
    categorias: ["Lácteos"],
    emoji: "🧀",
    rating: "B",
    kcal: 253, carbs: 2.2, azucares: 1, proteinas: 18, grasas: 19, grasasSat: 12, fibra: 0, sodio: 370,
    motivo: "La mozzarella aporta calcio y proteína de calidad, pero también una ración considerable de grasa saturada. Las revisiones más recientes matizan ese punto: el efecto del queso sobre el riesgo cardiovascular parece menos negativo que el de otras fuentes de grasa saturada, probablemente por su matriz de nutrientes (calcio, péptidos bioactivos) [1][2]. Aun así, moderar la cantidad tiene sentido si ya cubres bien tu ración de lácteos.",
    estudios: [
      {
        "pmid": "40088974",
        "titulo": "Regular-fat and low-fat dairy foods and cardiovascular diseases: perspectives for future dietary recommendations.",
        "revista": "The American journal of clinical nutrition",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40088974/"
      },
      {
        "pmid": "34632478",
        "titulo": "Exploring the Links between Diet and Inflammation: Dairy Foods as Case Studies.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34632478/"
      }
    ],
    sustitutos: [
      {
        nombre: "Queso fresco batido 0%",
        emoji: "🧀", mejor: true,
        kcal: 60, carbs: 3.5, azucares: 3.5, proteinas: 8, grasas: 0.2, grasasSat: 0.1, fibra: 0, sodio: 300,
        porque: "Misma untuosidad para gratinar o rellenar, con muchísima menos grasa."
      }
    ]
  },
  {
    id: "queso_feta",
    nombre: "Queso feta",
    aliases: ["feta", "queso feta"],
    categorias: ["Lácteos"],
    emoji: "🧀",
    rating: "C",
    kcal: 264, carbs: 4, azucares: 4, proteinas: 14, grasas: 21, grasasSat: 15, fibra: 0, sodio: 1000,
    motivo: "El queso feta madura en salmuera, lo que dispara su sodio muy por encima de otros quesos (en torno a 1.000 mg por 100 g), aunque las revisiones más amplias sobre el consumo de queso no muestran un perjuicio cardiovascular claro en cantidades moderadas [1][2]. Aun así, su combinación de sodio y grasa saturada pide raciones pequeñas: más como condimento de ensalada que como ingrediente principal.",
    estudios: [
      {
        "pmid": "37328108",
        "titulo": "Cheese consumption and multiple health outcomes: an umbrella review and updated meta-analysis of prospective studies.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37328108/"
      },
      {
        "pmid": "34550320",
        "titulo": "Dairy Product Consumption and Cardiovascular Health: A Systematic Review and Meta-analysis of Prospective Cohort Studies.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34550320/"
      }
    ],
    sustitutos: [
      {
        nombre: "Queso cottage",
        emoji: "🧀", mejor: true,
        kcal: 98, carbs: 3.4, azucares: 2.7, proteinas: 11.1, grasas: 4.3, grasasSat: 1.7, fibra: 0, sodio: 364,
        porque: "Mucha menos grasa saturada y sodio, manteniendo un lácteo salado y proteico."
      }
    ]
  },
  {
    id: "requeson",
    nombre: "Requesón",
    aliases: ["requeson", "requesón"],
    categorias: ["Lácteos"],
    emoji: "🥛",
    rating: "C",
    kcal: 98, carbs: 3.4, azucares: 3, proteinas: 13, grasas: 4, grasasSat: 2.5, fibra: 0, sodio: 350,
    motivo: "El requesón es un lácteo fresco elaborado a partir del suero, con buena proteína y mucha menos grasa que un queso curado. Los lácteos frescos de este tipo aportan péptidos bioactivos de interés, con efecto descrito incluso sobre la tensión arterial [1], y encajan en el patrón de lácteos de la dieta mediterránea [2]. Lo calificamos C porque aporta colesterol dietético [3] y, de su grasa (4 g por 100 g), más de la mitad (2,5 g) es saturada, un tipo de grasa cuya reducción mejora el riesgo cardiovascular [4]. Mejor en raciones moderadas.",
    estudios: [
      {
        "pmid": "34828854",
        "titulo": "Antihypertensive Peptides from Ultrafiltration and Fermentation of the Ricotta Cheese Exhausted Whey: Design and Characterization of a Functional Ricotta Cheese.",
        "revista": "Foods (Basel, Switzerland)",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34828854/"
      },
      {
        "pmid": "15052494",
        "titulo": "Mediterranean milk and milk products.",
        "revista": "European journal of nutrition",
        "anio": "2004",
        "url": "https://pubmed.ncbi.nlm.nih.gov/15052494/"
      },
      {
        "pmid": "31838890",
        "titulo": "Dietary Cholesterol and Cardiovascular Risk: A Science Advisory From the American Heart Association.",
        "revista": "Circulation",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31838890/"
      },
      {
        "pmid": "32428300",
        "titulo": "Reduction in saturated fat intake for cardiovascular disease.",
        "revista": "The Cochrane database of systematic reviews",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32428300/"
      }
    ],
    sustitutos: []
  },
  {
    id: "higos_secos",
    nombre: "Higos secos",
    aliases: ["higos secos", "higo seco", "higos pasas"],
    categorias: ["Frutas"],
    emoji: "🟤",
    rating: "B",
    kcal: 249, carbs: 63.9, azucares: 47.9, proteinas: 3.3, grasas: 0.9, grasasSat: 0.2, fibra: 9.8, sodio: 10,
    motivo: "Al secarse, el higo concentra azúcar y calorías, pero también fibra y minerales como el potasio y el calcio, con un perfil comparable al de otras frutas desecadas de esta guía [1]. Son útiles como snack energético puntual, no como sustituto de la fruta fresca del día a día.",
    estudios: [
      {
        "pmid": "37299587",
        "titulo": "Phytochemical Composition and Health Benefits of Figs (Fresh and Dried): A Review of Literature from 2000 to 2022.",
        "revista": "Nutrients",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37299587/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ciruelas_pasas",
    nombre: "Ciruelas pasas",
    aliases: ["ciruelas pasas", "ciruela pasa", "ciruelas secas"],
    categorias: ["Frutas"],
    emoji: "🟣",
    rating: "B",
    kcal: 240, carbs: 63.9, azucares: 38.1, proteinas: 2.2, grasas: 0.4, grasasSat: 0.03, fibra: 7.1, sodio: 2,
    motivo: "Las ciruelas pasas destacan dentro de la fruta desecada por la solidez de su evidencia clínica: un ensayo aleatorizado de 12 meses en mujeres posmenopáusicas mostró que tomarlas a diario ayuda a preservar la densidad mineral ósea de la cadera [1], resultado que respaldan las revisiones sobre fruta desecada y salud ósea [2]. Como el resto de fruta desecada, concentran azúcar y calorías: una ración pequeña (4-5 unidades) es suficiente.",
    estudios: [
      {
        "pmid": "35798020",
        "titulo": "Prunes preserve hip bone mineral density in a 12-month randomized controlled trial in postmenopausal women: the Prune Study.",
        "revista": "The American journal of clinical nutrition",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35798020/"
      },
      {
        "pmid": "28422064",
        "titulo": "Dried Plums, Prunes and Bone Health: A Comprehensive Review.",
        "revista": "Nutrients",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28422064/"
      }
    ],
    sustitutos: []
  },
  {
    id: "leche_coco",
    nombre: "Leche de coco (para cocinar)",
    aliases: ["leche de coco", "leche de coco de lata"],
    categorias: ["Bebidas vegetales"],
    emoji: "🥥",
    rating: "C",
    kcal: 230, carbs: 3.3, azucares: 3.3, proteinas: 2.3, grasas: 24, grasasSat: 21, fibra: 2.2, sodio: 15,
    motivo: "La leche de coco de lata aporta cremosidad sin lácteos, pero también mucha grasa saturada — más del 85% de su grasa total —, bastante más que el aceite de oliva o los frutos secos [1]. Resérvala para recetas puntuales y usa la versión light, o una bebida de avena o soja, cuando el plato lo permita.",
    estudios: [
      {
        "pmid": "39093148",
        "titulo": "Lipid Profile of Plant-Based Milk Alternatives (PBMAs) and Cow's Milk: A Comparison.",
        "revista": "Journal of agricultural and food chemistry",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39093148/"
      }
    ],
    sustitutos: [
      {
        nombre: "Leche desnatada",
        emoji: "🥛", mejor: true,
        kcal: 34, carbs: 5, azucares: 5, proteinas: 3.4, grasas: 0.1, grasasSat: 0.1, fibra: 0, sodio: 42,
        porque: "Aporta cremosidad para cocinar con una fracción de la grasa saturada."
      }
    ]
  },
  {
    id: "muslo_pollo",
    nombre: "Muslo de pollo (con piel)",
    aliases: ["muslo de pollo", "contramuslo de pollo", "muslo de pollo con piel"],
    categorias: ["Cárnicos", "Proteínas"],
    emoji: "🍗",
    rating: "B",
    kcal: 209, carbs: 0, azucares: 0, proteinas: 26, grasas: 11, grasasSat: 3, fibra: 0, sodio: 84,
    motivo: "El muslo de pollo con piel es más graso que la pechuga (unos 11 g de grasa por 100 g frente a 3-4 g), pero sigue siendo una buena fuente de proteína, hierro y zinc, algo más biodisponibles que en la pechuga [1]. Si buscas la opción más magra, quita la piel antes de cocinarlo o alterna con pechuga.",
    estudios: [
      {
        "pmid": "37630747",
        "titulo": "Poultry Consumption and Human Cardiometabolic Health-Related Outcomes: A Narrative Review.",
        "revista": "Nutrients",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37630747/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pechuga de pollo",
        emoji: "🍗", mejor: true,
        kcal: 165, carbs: 0, azucares: 0, proteinas: 31, grasas: 3.6, grasasSat: 1, fibra: 0, sodio: 74,
        porque: "Misma proteína magra con una fracción de la grasa, si quitas la piel del muslo no compensa."
      }
    ]
  },
  {
    id: "lubina",
    nombre: "Lubina",
    aliases: ["lubina", "lubina a la plancha"],
    categorias: ["Proteínas"],
    emoji: "🐟",
    rating: "A",
    kcal: 124, carbs: 0, azucares: 0, proteinas: 23.6, grasas: 2.5, grasasSat: 0.6, fibra: 0, sodio: 68,
    motivo: "La lubina es un pescado blanco magro: mucha proteína de alta calidad y poca grasa, con un perfil similar al de otros pescados magros que los metaanálisis relacionan con menor riesgo cardiovascular y de mortalidad por cualquier causa [1][2].",
    estudios: [
      {
        "pmid": "35108375",
        "titulo": "Relations between the Consumption of Fatty or Lean Fish and Risk of Cardiovascular Disease and All-Cause Mortality: A Systematic Review and Meta-Analysis.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35108375/"
      },
      {
        "pmid": "33942085",
        "titulo": "Lipid-modifying effects of lean fish and fish-derived protein consumption in humans: a systematic review and meta-analysis of randomized controlled trials.",
        "revista": "Nutrition reviews",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33942085/"
      }
    ],
    sustitutos: []
  },
  {
    id: "mejillones",
    nombre: "Mejillones al natural",
    aliases: ["mejillones", "mejillones al natural", "mejillones al vapor"],
    categorias: ["Proteínas"],
    emoji: "🦪",
    rating: "A",
    kcal: 86, carbs: 3.7, azucares: 0, proteinas: 12, grasas: 2.2, grasasSat: 0.4, fibra: 0, sodio: 286,
    motivo: "Los mejillones son uno de los mariscos más densos en nutrientes: hierro, zinc, yodo y, sobre todo, vitamina B12 en cantidades muy superiores a la mayoría de proteínas animales [1], con un perfil de omega-3 nada desdeñable para tratarse de un molusco [2]. Todo eso con muy pocas calorías.",
    estudios: [
      {
        "pmid": "33527847",
        "titulo": "Shellfish consumption and health: A comprehensive review of human studies and recommendations for enhanced public policy.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33527847/"
      },
      {
        "pmid": "34639325",
        "titulo": "Trace Elements and Omega-3 Fatty Acids of Wild and Farmed Mussels (Mytilus galloprovincialis) Consumed in Bulgaria: Human Health Risks.",
        "revista": "International journal of environmental research and public health",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34639325/"
      }
    ],
    sustitutos: []
  },
  {
    id: "trigo_sarraceno",
    nombre: "Trigo sarraceno (cocido)",
    aliases: ["trigo sarraceno", "alforfon", "alforfón", "trigo sarraceno cocido"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "A",
    kcal: 92, carbs: 19.9, azucares: 0.9, proteinas: 3.4, grasas: 0.6, grasasSat: 0.1, fibra: 2.7, sodio: 1,
    motivo: "A pesar del nombre, el trigo sarraceno no es trigo ni contiene gluten: es una semilla rica en fibra y en rutina, un flavonoide que se ha relacionado con un mejor control de la glucemia [1][2]. Una alternativa completa a la pasta o el arroz blanco para quien evita el gluten.",
    estudios: [
      {
        "pmid": "35409281",
        "titulo": "Impact of Rutin and Other Phenolic Substances on the Digestibility of Buckwheat Grain Metabolites.",
        "revista": "International journal of molecular sciences",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35409281/"
      },
      {
        "pmid": "38547702",
        "titulo": "Nutritional and functional perspectives of pseudocereals.",
        "revista": "Food chemistry",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38547702/"
      }
    ],
    sustitutos: []
  },
  {
    id: "pan_centeno",
    nombre: "Pan de centeno",
    aliases: ["pan de centeno", "pan centeno integral"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "A",
    kcal: 259, carbs: 48, azucares: 3.5, proteinas: 8.5, grasas: 1.7, grasasSat: 0.3, fibra: 8.5, sodio: 500,
    motivo: "El pan de centeno integral tiene un índice glucémico más bajo que el pan de trigo blanco, e incluso que buena parte del pan de trigo integral, gracias a su fibra soluble [1], lo que se traduce en mejor saciedad tras la comida [2]. Comprueba la etiqueta: muchos panes 'de centeno' del súper mezclan mayoritariamente harina de trigo.",
    estudios: [
      {
        "pmid": "29097438",
        "titulo": "Whole grain-rich diet reduces body weight and systemic low-grade inflammation without inducing major changes of the gut microbiome: a randomised cross-over trial.",
        "revista": "Gut",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29097438/"
      },
      {
        "pmid": "23885994",
        "titulo": "The effect of fiber on satiety and food intake: a systematic review.",
        "revista": "Journal of the American College of Nutrition",
        "anio": "2013",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23885994/"
      }
    ],
    sustitutos: []
  },
  {
    id: "palomitas",
    nombre: "Palomitas de maíz (naturales)",
    aliases: ["palomitas", "palomitas de maiz", "palomitas caseras"],
    categorias: ["Snacks"],
    emoji: "🍿",
    rating: "A",
    kcal: 387, carbs: 78, azucares: 0.9, proteinas: 13, grasas: 4.5, grasasSat: 0.6, fibra: 15, sodio: 8,
    motivo: "Las palomitas hechas solo con maíz, sin mantequilla ni sal añadida, son cereal integral: aportan mucha fibra por muy pocas calorías, y los estudios que comparan el maíz reventado con otras formas de grano integral no encuentran diferencias relevantes en su valor nutricional [1], en línea con el beneficio general del grano integral sobre el riesgo cardiovascular [2]. Las versiones de cine o microondas con mantequilla o caramelo no tienen nada que ver con esta ficha.",
    estudios: [
      {
        "pmid": "42061716",
        "titulo": "Whole Grains Perspective: Porridge or Popcorn.",
        "revista": "The Journal of nutrition",
        "anio": "2026",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42061716/"
      },
      {
        "pmid": "35681238",
        "titulo": "Intake of whole grain foods and risk of coronary heart disease in US men and women.",
        "revista": "BMC medicine",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35681238/"
      }
    ],
    sustitutos: []
  },
  {
    id: "vino_tinto",
    nombre: "Vino tinto",
    aliases: ["vino tinto", "copa de vino", "vino"],
    categorias: ["Bebidas"],
    emoji: "🍷",
    rating: "E",
    kcal: 85, carbs: 2.6, azucares: 0.6, proteinas: 0.1, grasas: 0, grasasSat: 0, fibra: 0, sodio: 4,
    motivo: "El vino tinto contiene resveratrol y otros polifenoles del hollejo de la uva, estudiados por su posible efecto cardioprotector [1], pero las revisiones más recientes coinciden en que esos compuestos no compensan el efecto del alcohol, y la cantidad de resveratrol que aporta una copa es demasiado baja para tener un efecto clínico relevante. El alcohol es un carcinógeno para las personas (grupo 1 de la IARC) [3]: causa cáncer de boca, faringe, laringe, esófago, hígado, colon y recto y mama, y el riesgo aumenta con la cantidad [4]. El mayor metaanálisis de mortalidad (107 estudios, 4,8 millones de personas) no encontró ningún beneficio en consumos bajos, y el riesgo de morir subió un 19 % con 45-64 g de alcohol al día y un 35 % con 65 g o más [2]. El análisis global más amplio concluye que el nivel de consumo que minimiza el riesgo para la salud es cero [5]. Por eso lo calificamos E: evidentemente, lo recomendable es 0 g de alcohol al día, y cualquier otra cifra es peligrosa.",
    estudios: [
      {
        "pmid": "31597344",
        "titulo": "Red Wine Consumption and Cardiovascular Health.",
        "revista": "Molecules (Basel, Switzerland)",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31597344/"
      },
      {
        "pmid": "37000449",
        "titulo": "Association Between Daily Alcohol Intake and Risk of All-Cause Mortality: A Systematic Review and Meta-analyses.",
        "revista": "JAMA network open",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37000449/"
      },
      {
        "pmid": "27353523",
        "titulo": "Carcinogenic compounds in alcoholic beverages: an update.",
        "revista": "Archives of toxicology",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27353523/"
      },
      {
        "pmid": "25422909",
        "titulo": "Alcohol consumption and site-specific cancer risk: a comprehensive dose-response meta-analysis.",
        "revista": "British journal of cancer",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25422909/"
      },
      {
        "pmid": "30146330",
        "titulo": "Alcohol use and burden for 195 countries and territories, 1990-2016: a systematic analysis for the Global Burden of Disease Study 2016.",
        "revista": "Lancet (London, England)",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30146330/"
      }
    ],
    sustitutos: [
      {
        nombre: "Vino tinto desalcoholizado (0,0%)",
        emoji: "🍷", mejor: true,
        kcal: 15, carbs: 3, azucares: 3, proteinas: 0.2, grasas: 0, grasasSat: 0, fibra: 0, sodio: 5,
        porque: "Mantiene el sabor y el ritual, sin alcohol ni sus calorías."
      }
    ]
  },
  {
    id: "mostaza",
    nombre: "Mostaza",
    aliases: ["mostaza", "mostaza de dijon", "mostaza amarilla"],
    categorias: ["Condimentos y Aditivos"],
    emoji: "🟡",
    rating: "C",
    kcal: 66, carbs: 6, azucares: 3, proteinas: 4, grasas: 3.3, grasasSat: 0.2, fibra: 3, sodio: 1120,
    motivo: "La mostaza aporta muy pocas calorías y apenas azúcar en comparación con otras salsas de mesa, además de compuestos azufrados (glucosinolatos) propios de la familia de la col, con actividad antioxidante descrita en varios estudios [1][2]. Su pero es el sodio: como el resto de condimentos concentrados, con una cucharadita por plato es más que suficiente.",
    estudios: [
      {
        "pmid": "36079672",
        "titulo": "Glucosinolates and Omega-3 Fatty Acids from Mustard Seeds: Phytochemistry and Pharmacology.",
        "revista": "Plants (Basel, Switzerland)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36079672/"
      },
      {
        "pmid": "27043505",
        "titulo": "Sinigrin and Its Therapeutic Benefits.",
        "revista": "Molecules (Basel, Switzerland)",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27043505/"
      }
    ],
    sustitutos: []
  },
  {
    id: "sirope_arce",
    nombre: "Sirope de arce",
    aliases: ["sirope de arce", "jarabe de arce", "maple syrup"],
    categorias: ["Dulces"],
    emoji: "🍁",
    rating: "C",
    kcal: 260, carbs: 67, azucares: 60, proteinas: 0.1, grasas: 0.2, grasasSat: 0, fibra: 0, sodio: 12,
    motivo: "El sirope de arce es, ante todo, azúcar concentrado (más del 60% de su peso), aunque su procesado mínimo conserva compuestos fenólicos propios del árbol del arce con actividad antioxidante que no están presentes en el azúcar blanco [1][2]. Esa diferencia es real pero pequeña: en la báscula, sigue sumando calorías y azúcar como cualquier otro sirope.",
    estudios: [
      {
        "pmid": "36294262",
        "titulo": "Maple Syrup: Chemical Analysis and Nutritional Profile, Health Impacts, Safety and Quality Control, and Food Industry Applications.",
        "revista": "International journal of environmental research and public health",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36294262/"
      },
      {
        "pmid": "21033720",
        "titulo": "Maple syrup phytochemicals include lignans, coumarins, a stilbene, and other previously unreported antioxidant phenolic compounds.",
        "revista": "Journal of agricultural and food chemistry",
        "anio": "2010",
        "url": "https://pubmed.ncbi.nlm.nih.gov/21033720/"
      }
    ],
    sustitutos: [
      {
        nombre: "Stevia",
        emoji: "🌿", mejor: true,
        kcal: 0, carbs: 0, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 0,
        porque: "Endulza sin calorías ni azúcar; combínala con un poco de canela si quieres recordar el sabor a caramelo."
      }
    ]
  },
  {
    id: "stevia",
    nombre: "Stevia",
    aliases: ["stevia", "estevia"],
    categorias: ["Condimentos y Aditivos"],
    emoji: "🌿",
    rating: "A",
    kcal: 0, carbs: 0, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 0,
    motivo: "Los glucósidos de esteviol —el compuesto dulce de la stevia— no aportan calorías ni elevan la glucemia, y los metaanálisis de ensayos clínicos muestran incluso una ligera mejora del control glucémico frente a placebo [1][2]. A diferencia de los edulcorantes artificiales, su origen es vegetal, y las principales agencias de seguridad alimentaria (EFSA, FDA) la consideran segura dentro de la ingesta diaria admisible.",
    estudios: [
      {
        "pmid": "36770924",
        "titulo": "Steviol Glycosides from Stevia rebaudiana: An Updated Overview of Their Sweetening Activity, Pharmacological Properties, and Safety Aspects.",
        "revista": "Molecules (Basel, Switzerland)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36770924/"
      },
      {
        "pmid": "39098209",
        "titulo": "Effect of stevia on blood glucose and HbA1C: A meta-analysis.",
        "revista": "Diabetes & metabolic syndrome",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39098209/"
      }
    ],
    sustitutos: []
  },
  {
    id: "chocolate_blanco",
    nombre: "Chocolate blanco",
    aliases: ["chocolate blanco"],
    categorias: ["Dulces"],
    emoji: "🍫",
    rating: "D",
    kcal: 539, carbs: 59, azucares: 59, proteinas: 5.9, grasas: 32, grasasSat: 19, fibra: 0, sodio: 90,
    motivo: "El chocolate blanco no lleva pasta de cacao, solo manteca de cacao, leche y azúcar, así que se queda sin los flavonoides que sí aporta el chocolate negro. Su perfil pasa a ser el de un dulce con mucha grasa saturada y azúcar, del tipo que las revisiones asocian a mayor riesgo cardiovascular cuando se consume de forma habitual [1][2]. Si el antojo es de chocolate, el negro ≥ 70-85% da mucho más a cambio de las mismas calorías.",
    estudios: [
      {
        "pmid": "32562735",
        "titulo": "Saturated Fats and Health: A Reassessment and Proposal for Food-Based Recommendations: JACC State-of-the-Art Review.",
        "revista": "Journal of the American College of Cardiology",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32562735/"
      },
      {
        "pmid": "26268692",
        "titulo": "Intake of saturated and trans unsaturated fatty acids and risk of all cause mortality, cardiovascular disease, and type 2 diabetes: systematic review and meta-analysis of observational studies.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26268692/"
      }
    ],
    sustitutos: [
      {
        nombre: "Chocolate negro ≥ 85%",
        emoji: "🍫", mejor: true,
        kcal: 598, carbs: 22, azucares: 7, proteinas: 8, grasas: 43, grasasSat: 25, fibra: 11, sodio: 20,
        porque: "El mismo antojo de chocolate con antioxidantes reales y mucha menos azúcar."
      }
    ]
  },
  {
    id: "alcaparras",
    nombre: "Alcaparras",
    aliases: ["alcaparras"],
    categorias: ["Condimentos y Aditivos"],
    emoji: "🟢",
    rating: "C",
    kcal: 23, carbs: 4.9, azucares: 0.4, proteinas: 2.4, grasas: 0.9, grasasSat: 0.2, fibra: 3.2, sodio: 2960,
    motivo: "Las alcaparras están entre los alimentos vegetales más ricos en rutina y quercetina, dos flavonoides con actividad antioxidante muy estudiada [1][2], pero también entre los más salados: al conservarse en salmuera o sal seca llegan a superar los 2.900 mg de sodio por 100 g. En la práctica esto importa poco, porque se usan a cucharaditas, nunca como ración.",
    estudios: [
      {
        "pmid": "36771330",
        "titulo": "The Current State of Knowledge about the Biological Activity of Different Parts of Capers.",
        "revista": "Nutrients",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36771330/"
      },
      {
        "pmid": "31294468",
        "titulo": "Nutraceutical Value of Pantelleria Capers (Capparis spinosa L.).",
        "revista": "Journal of food science",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31294468/"
      }
    ],
    sustitutos: []
  },
  {
    id: "coles_bruselas",
    nombre: "Coles de Bruselas",
    aliases: ["coles de bruselas", "col de bruselas", "coles bruselas"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🥬",
    rating: "A",
    kcal: 36, carbs: 7, azucares: 1.4, proteinas: 2.6, grasas: 0.5, grasasSat: 0.1, fibra: 2.6, sodio: 21,
    motivo: "Las coles de Bruselas pertenecen a las crucíferas: aportan fibra, vitamina C y K y glucosinolatos, compuestos que el cuerpo transforma en isotiocianatos, estudiados por su papel protector frente a distintos tipos de cáncer [1][2]. Con solo 36 kcal por 100 g, son una guarnición muy saciante. Al vapor o asadas conservan mejor sus compuestos que hervidas mucho tiempo.",
    estudios: [
      {
        "pmid": "37921869",
        "titulo": "Glucosinolates in cancer prevention and treatment: experimental and clinical evidence.",
        "revista": "Medical oncology (Northwood, London, England)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37921869/"
      },
      {
        "pmid": "30372361",
        "titulo": "Isothiocyanate from Broccoli, Sulforaphane, and Its Properties.",
        "revista": "Journal of medicinal food",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30372361/"
      }
    ],
    sustitutos: []
  },
  {
    id: "acelgas",
    nombre: "Acelgas",
    aliases: ["acelgas", "acelga"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🥬",
    rating: "A",
    kcal: 20, carbs: 4.1, azucares: 1.1, proteinas: 1.9, grasas: 0.1, grasasSat: 0, fibra: 2.1, sodio: 179,
    motivo: "Las acelgas son una de las hojas verdes más completas: muy pocas calorías, vitamina K, magnesio, potasio y flavonoides con actividad antioxidante descritos en las revisiones sistemáticas sobre su composición [1][2]. Su sodio natural (unos 180 mg por 100 g) es mayor que el de otras hojas, pero sigue siendo bajo para el volumen que se come.",
    estudios: [
      {
        "pmid": "32746613",
        "titulo": "Bioactive compounds and nutritional composition of Swiss chard (Beta vulgaris L. var. cicla and flavescens): a systematic review.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32746613/"
      },
      {
        "pmid": "30884696",
        "titulo": "Wild edible Swiss chard leaves (Beta vulgaris L. var. cicla): Nutritional, phytochemical composition and biological activities.",
        "revista": "Food research international (Ottawa, Ont.)",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30884696/"
      }
    ],
    sustitutos: []
  },
  {
    id: "rucula",
    nombre: "Rúcula",
    aliases: ["rucula", "rúcula"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🥬",
    rating: "A",
    kcal: 25, carbs: 3.7, azucares: 2.1, proteinas: 2.6, grasas: 0.7, grasasSat: 0.1, fibra: 1.6, sodio: 27,
    motivo: "La rúcula es una crucífera de hoja con glucosinolatos y flavonoles propios, responsables de su sabor picante [1], y una buena cantidad de nitratos vegetales y compuestos fenólicos [2]. Muy pocas calorías y un toque de sabor que permite aliñar con menos sal.",
    estudios: [
      {
        "pmid": "24773270",
        "titulo": "Glucosinolates, myrosinase hydrolysis products, and flavonols found in rocket (Eruca sativa and Diplotaxis tenuifolia).",
        "revista": "Journal of agricultural and food chemistry",
        "anio": "2014",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24773270/"
      },
      {
        "pmid": "29660828",
        "titulo": "Storage Stability of Dietary Nitrate and Phenolic Compounds in Beetroot (Beta vulgaris) and Arugula (Eruca sativa) Juices.",
        "revista": "Journal of food science",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29660828/"
      }
    ],
    sustitutos: []
  },
  {
    id: "albaricoque",
    nombre: "Albaricoque",
    aliases: ["albaricoque", "albaricoques"],
    categorias: ["Frutas"],
    emoji: "🍑",
    rating: "A",
    kcal: 48, carbs: 11, azucares: 9.2, proteinas: 1.4, grasas: 0.4, grasasSat: 0, fibra: 2, sodio: 1,
    motivo: "El albaricoque es rico en carotenoides (la base de su color naranja) y polifenoles, que se conservan razonablemente incluso en conserva [1]. Como el resto de la fruta entera, su consumo se asocia con menor riesgo de diabetes tipo 2 en grandes estudios de cohortes [2], y aporta solo 48 kcal por 100 g.",
    estudios: [
      {
        "pmid": "28946320",
        "titulo": "Impact of canning and storage on apricot carotenoids and polyphenols.",
        "revista": "Food chemistry",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28946320/"
      },
      {
        "pmid": "23990623",
        "titulo": "Fruit consumption and risk of type 2 diabetes: results from three prospective longitudinal cohort studies.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2013",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23990623/"
      }
    ],
    sustitutos: []
  },
  {
    id: "mandarina",
    nombre: "Mandarina",
    aliases: ["mandarina", "mandarinas", "clementina", "clementinas"],
    categorias: ["Frutas"],
    emoji: "🍊",
    rating: "A",
    kcal: 53, carbs: 13.3, azucares: 10.6, proteinas: 0.8, grasas: 0.3, grasasSat: 0, fibra: 1.8, sodio: 2,
    motivo: "La mandarina aporta vitamina C y flavanonas (hesperidina, narirutina), flavonoides cítricos relacionados con un mejor metabolismo de las lipoproteínas [1], cuya cantidad depende de la variedad y de la parte del fruto [2]. Mejor entera que en zumo: conserva la fibra y las membranas blancas, donde se concentran los flavonoides.",
    estudios: [
      {
        "pmid": "27146015",
        "titulo": "Citrus Flavonoids as Regulators of Lipoprotein Metabolism and Atherosclerosis.",
        "revista": "Annual review of nutrition",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27146015/"
      },
      {
        "pmid": "34609268",
        "titulo": "Nutrients and bioactives in citrus fruits: Different citrus varieties, fruit parts, and growth stages.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34609268/"
      }
    ],
    sustitutos: []
  },
  {
    id: "pomelo",
    nombre: "Pomelo",
    aliases: ["pomelo", "pomelos", "toronja"],
    categorias: ["Frutas"],
    emoji: "🍊",
    rating: "A",
    kcal: 42, carbs: 10.7, azucares: 6.9, proteinas: 0.8, grasas: 0.1, grasasSat: 0, fibra: 1.6, sodio: 0,
    motivo: "El pomelo es una fruta cítrica ligera (42 kcal por 100 g) con vitamina C y flavonoides como la naringenina [1]. Tiene un aviso importante: interfiere con el metabolismo de bastantes medicamentos (algunas estatinas, antihipertensivos e inmunosupresores) y aumenta su efecto [2]. Si tomas medicación de forma habitual, consulta con tu médico o farmacéutico antes de consumirlo.",
    estudios: [
      {
        "pmid": "34609268",
        "titulo": "Nutrients and bioactives in citrus fruits: Different citrus varieties, fruit parts, and growth stages.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34609268/"
      },
      {
        "pmid": "23184849",
        "titulo": "Grapefruit-medication interactions: forbidden fruit or avoidable consequences?",
        "revista": "CMAJ : Canadian Medical Association journal = journal de l'Association medicale canadienne",
        "anio": "2013",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23184849/"
      }
    ],
    sustitutos: []
  },
  {
    id: "moras",
    nombre: "Moras",
    aliases: ["moras", "mora", "zarzamoras", "zarzamora"],
    categorias: ["Frutas"],
    emoji: "🫐",
    rating: "A",
    kcal: 43, carbs: 9.6, azucares: 4.9, proteinas: 1.4, grasas: 0.5, grasasSat: 0, fibra: 5.3, sodio: 1,
    motivo: "Las moras concentran antocianinas y elagitaninos, polifenoles con actividad antioxidante [1][2], y destacan por su fibra (más de 5 g por 100 g) y su bajo contenido en azúcar frente a otras frutas. Una de las mejores opciones para endulzar un desayuno sin recurrir a azúcar añadido.",
    estudios: [
      {
        "pmid": "37569399",
        "titulo": "Blackberries and Mulberries: Berries with Significant Health-Promoting Properties.",
        "revista": "International journal of molecular sciences",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37569399/"
      },
      {
        "pmid": "36838920",
        "titulo": "Antioxidant Guided Fractionation of Blackberry Polyphenols Show Synergistic Role of Catechins and Ellagitannins.",
        "revista": "Molecules (Basel, Switzerland)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36838920/"
      }
    ],
    sustitutos: []
  },
  {
    id: "caqui",
    nombre: "Caqui",
    aliases: ["caqui", "caquis", "palosanto"],
    categorias: ["Frutas"],
    emoji: "🟠",
    rating: "A",
    kcal: 70, carbs: 18.6, azucares: 12.5, proteinas: 0.6, grasas: 0.2, grasasSat: 0, fibra: 3.6, sodio: 1,
    motivo: "El caqui aporta carotenoides, taninos y otros compuestos fenólicos con actividad antioxidante [1][2], además de casi 4 g de fibra por 100 g. Es una fruta dulce (unos 12 g de azúcares), así que conviene tomarla como una pieza de fruta más y no en cantidades muy grandes.",
    estudios: [
      {
        "pmid": "27047315",
        "titulo": "Persimmon (Diospyros kaki) fruit: hidden phytochemicals and health claims.",
        "revista": "EXCLI journal",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27047315/"
      },
      {
        "pmid": "34579162",
        "titulo": "From Diospyros kaki L. (Persimmon) Phytochemical Profile and Health Impact to New Product Perspectives and Waste Valorization.",
        "revista": "Nutrients",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34579162/"
      }
    ],
    sustitutos: []
  },
  {
    id: "pulpo",
    nombre: "Pulpo (cocido)",
    aliases: ["pulpo", "pulpo cocido", "pulpo a la gallega"],
    categorias: ["Proteínas"],
    emoji: "🐙",
    rating: "B",
    kcal: 164, carbs: 4.4, azucares: 0, proteinas: 29.8, grasas: 2.1, grasasSat: 0.6, fibra: 0, sodio: 460,
    motivo: "El pulpo cocido es una proteína muy magra (casi 30 g por 100 g con solo 2 g de grasa) y una fuente de minerales como hierro, zinc y selenio, propios del marisco [1][2]. Su calificación baja a B por el sodio, que de forma natural ronda los 460 mg por 100 g y sube más si se cuece o se aliña con sal.",
    estudios: [
      {
        "pmid": "33527847",
        "titulo": "Shellfish consumption and health: A comprehensive review of human studies and recommendations for enhanced public policy.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33527847/"
      },
      {
        "pmid": "28559603",
        "titulo": "Octopus vulgaris protein hydrolysates: characterization, antioxidant and functional properties.",
        "revista": "Journal of food science and technology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28559603/"
      }
    ],
    sustitutos: []
  },
  {
    id: "calamar",
    nombre: "Calamar",
    aliases: ["calamar", "calamares", "chipirones", "calamar a la plancha"],
    categorias: ["Proteínas"],
    emoji: "🦑",
    rating: "B",
    kcal: 110, carbs: 3, azucares: 0, proteinas: 20, grasas: 1.8, grasasSat: 0.5, fibra: 0, sodio: 260,
    motivo: "El calamar es proteína muy magra con poca grasa, y su pequeña fracción grasa es rica en ácidos grasos poliinsaturados [1]. Forma parte del patrón de consumo de pescado y marisco asociado a buena salud [2], pero es uno de los mariscos con más colesterol (en torno a 230 mg por 100 g) [3], por eso lo calificamos B y no A. Mejor salteado o al horno que rebozado y frito, donde pierde casi todas sus ventajas.",
    estudios: [
      {
        "pmid": "36394935",
        "titulo": "[Squid fat as a promising source of polyunsaturated fatty acids].",
        "revista": "Voprosy pitaniia",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36394935/"
      },
      {
        "pmid": "33527847",
        "titulo": "Shellfish consumption and health: A comprehensive review of human studies and recommendations for enhanced public policy.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33527847/"
      },
      {
        "pmid": "31838890",
        "titulo": "Dietary Cholesterol and Cardiovascular Risk: A Science Advisory From the American Heart Association.",
        "revista": "Circulation",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31838890/"
      }
    ],
    sustitutos: []
  },
  {
    id: "anchoas",
    nombre: "Anchoas en aceite",
    aliases: ["anchoas", "anchoa", "boquerones en aceite", "anchoas en aceite"],
    categorias: ["Proteínas"],
    emoji: "🐟",
    rating: "C",
    kcal: 210, carbs: 0, azucares: 0, proteinas: 29, grasas: 10, grasasSat: 2.2, fibra: 0, sodio: 3670,
    motivo: "Las anchoas son un pescado azul pequeño, rico en proteína, omega-3 y micronutrientes como calcio y hierro [1]. La calificación es C por el curado en sal: casi 3.700 mg de sodio por 100 g, una de las cifras más altas de la guía, y reducir el sodio es una de las medidas mejor respaldadas para la salud cardiovascular [2]. Se usan a unidades, como sabor, no como ración.",
    estudios: [
      {
        "pmid": "37118295",
        "titulo": "Small pelagic fish supply abundant and affordable micronutrients to low- and middle-income countries.",
        "revista": "Nature food",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37118295/"
      },
      {
        "pmid": "40613399",
        "titulo": "Lowering Sodium Intake: Reduction and Substitution for Cardiovascular Health.",
        "revista": "International journal for vitamin and nutrition research",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40613399/"
      }
    ],
    sustitutos: [
      {
        nombre: "Sardina",
        emoji: "🐟", mejor: true,
        kcal: 208, carbs: 0, azucares: 0, proteinas: 24.6, grasas: 11.5, grasasSat: 2.3, fibra: 0, sodio: 387,
        porque: "El mismo pescado azul con omega-3, con casi diez veces menos sodio."
      }
    ]
  },
  {
    id: "solomillo_cerdo",
    nombre: "Solomillo de cerdo",
    aliases: ["solomillo de cerdo", "lomo de cerdo", "solomillo cerdo"],
    categorias: ["Cárnicos", "Proteínas"],
    emoji: "🥩",
    rating: "D",
    kcal: 143, carbs: 0, azucares: 0, proteinas: 26, grasas: 3.5, grasasSat: 1.2, fibra: 0, sodio: 57,
    motivo: "El solomillo es el corte más magro del cerdo: 26 g de proteína por 100 g con solo 3,5 g de grasa. Aun así es carne roja, y los metaanálisis más recientes asocian un consumo alto y habitual con mayor riesgo cardiovascular [1] y de diabetes tipo 2 [2], con un efecto que crece con la cantidad consumida [3]. Además, la IARC (OMS) la clasifica como probablemente carcinógena para las personas (grupo 2A) por su relación con el cáncer colorrectal [4], y los metaanálisis asocian un consumo alto con un 10 % más de cáncer colorrectal, un 17 % más de colon, un 26 % más de pulmón y un 22 % más de hígado [5]. Por eso lo calificamos D: mejor ocasional que diario, y alternándolo con pescado, legumbres o aves.",
    estudios: [
      {
        "pmid": "37264855",
        "titulo": "Red meat consumption, cardiovascular diseases, and diabetes: a systematic review and meta-analysis.",
        "revista": "European heart journal",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37264855/"
      },
      {
        "pmid": "39174161",
        "titulo": "Meat consumption and incident type 2 diabetes: an individual-participant federated meta-analysis of 1·97 million adults with 100 000 incident cases from 31 cohorts in 20 countries.",
        "revista": "The lancet. Diabetes & endocrinology",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39174161/"
      },
      {
        "pmid": "35491892",
        "titulo": "Associations of the consumption of unprocessed red meat and processed meat with the incidence of cardiovascular disease and mortality, and the dose-response relationship: A systematic review and meta-analysis of cohort studies.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35491892/"
      },
      {
        "pmid": "26514947",
        "titulo": "Carcinogenicity of consumption of red and processed meat.",
        "revista": "The Lancet. Oncology",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26514947/"
      },
      {
        "pmid": "34455534",
        "titulo": "Consumption of red meat and processed meat and cancer incidence: a systematic review and meta-analysis of prospective studies.",
        "revista": "European journal of epidemiology",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34455534/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pechuga de pollo",
        emoji: "🍗", mejor: true,
        kcal: 165, carbs: 0, azucares: 0, proteinas: 31, grasas: 3.6, grasasSat: 1, fibra: 0, sodio: 74,
        porque: "Aún más magra y sin el matiz de la carne roja."
      }
    ]
  },
  {
    id: "clara_huevo",
    nombre: "Clara de huevo",
    aliases: ["clara de huevo", "claras de huevo", "claras"],
    categorias: ["Proteínas"],
    emoji: "🥚",
    rating: "A",
    kcal: 52, carbs: 0.7, azucares: 0.7, proteinas: 11, grasas: 0.2, grasasSat: 0, fibra: 0, sodio: 166,
    motivo: "La clara es proteína casi pura (11 g por 100 g) sin grasa ni colesterol, con una excelente digestibilidad. Un ensayo con jóvenes mostró, eso sí, que el huevo entero estimula más la síntesis de proteína muscular tras entrenar que la misma cantidad de proteína en claras [1], así que para el día a día conviene no descartar la yema, que aporta vitaminas y grasas útiles.",
    estudios: [
      {
        "pmid": "28978542",
        "titulo": "Consumption of whole eggs promotes greater stimulation of postexercise muscle protein synthesis than consumption of isonitrogenous amounts of egg whites in young men.",
        "revista": "The American journal of clinical nutrition",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28978542/"
      }
    ],
    sustitutos: []
  },
  {
    id: "bulgur",
    nombre: "Bulgur (cocido)",
    aliases: ["bulgur", "bulgur cocido", "trigo bulgur"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "A",
    kcal: 83, carbs: 18.6, azucares: 0.1, proteinas: 3.1, grasas: 0.2, grasasSat: 0, fibra: 4.5, sodio: 5,
    motivo: "El bulgur es trigo precocido y triturado que conserva el salvado: unos 4,5 g de fibra por 100 g cocido y una respuesta glucémica baja frente a otros derivados del trigo [1], en línea con el valor nutricional de los cereales integrales [2]. Se cuece en unos 10 minutos y es una base excelente para ensaladas.",
    estudios: [
      {
        "pmid": "3962904",
        "titulo": "Low glycemic response to traditionally processed wheat and rye products: bulgur and pumpernickel bread.",
        "revista": "The American journal of clinical nutrition",
        "anio": "1986",
        "url": "https://pubmed.ncbi.nlm.nih.gov/3962904/"
      },
      {
        "pmid": "32316241",
        "titulo": "Nutritional Value of Grain-Based Foods.",
        "revista": "Foods (Basel, Switzerland)",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32316241/"
      }
    ],
    sustitutos: []
  },
  {
    id: "mijo",
    nombre: "Mijo (cocido)",
    aliases: ["mijo", "mijo cocido"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "A",
    kcal: 119, carbs: 23.7, azucares: 0, proteinas: 3.5, grasas: 1, grasasSat: 0.2, fibra: 1.3, sodio: 2,
    motivo: "El mijo es un cereal sin gluten con fibra, magnesio y compuestos fenólicos, y las revisiones destacan su interés nutricional y su papel en el control glucémico [1]. Cocido en 15-20 minutos queda esponjoso y es una alternativa al arroz.",
    estudios: [
      {
        "pmid": "36219789",
        "titulo": "Nutritional and health-promoting attributes of millet: current and future perspectives.",
        "revista": "Nutrition reviews",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36219789/"
      }
    ],
    sustitutos: []
  },
  {
    id: "cebada",
    nombre: "Cebada perlada (cocida)",
    aliases: ["cebada", "cebada perlada", "cebada cocida"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "A",
    kcal: 123, carbs: 28.2, azucares: 0.3, proteinas: 2.3, grasas: 0.4, grasasSat: 0.1, fibra: 3.8, sodio: 3,
    motivo: "La cebada es la fuente más conocida de beta-glucanos, una fibra soluble que en los metaanálisis reduce el colesterol LDL [1], y sus fitoquímicos bioactivos añaden interés a su perfil [2]. Ojo: contiene gluten, y la cebada perlada está más procesada que la integral.",
    estudios: [
      {
        "pmid": "20924392",
        "titulo": "β-glucan from barley and its lipid-lowering capacity: a meta-analysis of randomized, controlled trials.",
        "revista": "European journal of clinical nutrition",
        "anio": "2010",
        "url": "https://pubmed.ncbi.nlm.nih.gov/20924392/"
      },
      {
        "pmid": "28911532",
        "titulo": "Bioactive phytochemicals in barley.",
        "revista": "Journal of food and drug analysis",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28911532/"
      }
    ],
    sustitutos: []
  },
  {
    id: "granola",
    nombre: "Granola",
    aliases: ["granola", "granola comercial"],
    categorias: ["Cereales"],
    emoji: "🥣",
    rating: "C",
    kcal: 471, carbs: 64, azucares: 26, proteinas: 10, grasas: 20, grasasSat: 3.7, fibra: 6, sodio: 20,
    motivo: "La granola combina cereal integral y frutos secos, y las versiones de avena con beta-glucanos han mostrado efectos favorables sobre el colesterol [1]. El problema es que la mayoría de las comerciales llevan mucho azúcar o sirope (en torno a 26 g por 100 g) y aceite, y el tipo de edulcorante cambia mucho su composición final [2]. Mejor casera, o en pocas cantidades por encima del yogur.",
    estudios: [
      {
        "pmid": "27872611",
        "titulo": "Hypocholesterolemic and Prebiotic Effects of a Whole-Grain Oat-Based Granola Breakfast Cereal in a Cardio-Metabolic \"At Risk\" Population.",
        "revista": "Frontiers in microbiology",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27872611/"
      },
      {
        "pmid": "39289802",
        "titulo": "Exploring the chemical composition of granola formulated with different sweeteners and produced via oven and microwave baking.",
        "revista": "Journal of food science",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39289802/"
      }
    ],
    sustitutos: [
      {
        nombre: "Avena integral",
        emoji: "🌾", mejor: true,
        kcal: 389, carbs: 66, azucares: 0.8, proteinas: 17, grasas: 7, grasasSat: 1.2, fibra: 10, sodio: 2,
        porque: "Mismo cereal integral sin azúcar añadido; puedes tostarla y añadir tú los frutos secos."
      }
    ]
  },
  {
    id: "skyr",
    nombre: "Skyr",
    aliases: ["skyr", "yogur islandes", "yogur islandés"],
    categorias: ["Lácteos"],
    emoji: "🥣",
    rating: "A",
    kcal: 63, carbs: 4, azucares: 4, proteinas: 11, grasas: 0.2, grasasSat: 0.1, fibra: 0, sodio: 50,
    motivo: "El skyr es un lácteo fermentado colado, tipo yogur islandés, con 11 g de proteína por 100 g y casi nada de grasa. En hombres mayores que hacían entrenamiento de fuerza, tomarlo se estudió como apoyo a la respuesta muscular [1], y su proteína se digiere de forma progresiva [2]. Elige la versión natural: las de sabores suman azúcar añadido.",
    estudios: [
      {
        "pmid": "34121642",
        "titulo": "Effects of Icelandic yogurt consumption and resistance training in healthy untrained older males.",
        "revista": "The British journal of nutrition",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34121642/"
      },
      {
        "pmid": "37789767",
        "titulo": "In vitro digestion of two protein-rich dairy products in the ageing gastrointestinal tract.",
        "revista": "Food & function",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37789767/"
      }
    ],
    sustitutos: []
  },
  {
    id: "queso_parmesano",
    nombre: "Queso parmesano",
    aliases: ["parmesano", "queso parmesano", "parmigiano", "parmigiano reggiano", "grana padano"],
    categorias: ["Lácteos"],
    emoji: "🧀",
    rating: "C",
    kcal: 431, carbs: 4.1, azucares: 0.9, proteinas: 38, grasas: 29, grasasSat: 19, fibra: 0, sodio: 1600,
    motivo: "El parmesano es un queso de larga maduración con mucha proteína y calcio y péptidos bioactivos propios de su curación [1], y se ha relacionado con la salud ósea [2]. Su lado menos amable: casi 1.600 mg de sodio y 19 g de grasa saturada por 100 g. Rallado sobre el plato, unos 10 g bastan para dar sabor.",
    estudios: [
      {
        "pmid": "29089844",
        "titulo": "Cheese as Functional Food: The Example of Parmigiano Reggiano and Grana Padano.",
        "revista": "Food technology and biotechnology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29089844/"
      },
      {
        "pmid": "22461827",
        "titulo": "Parmigiano Reggiano cheese and bone health.",
        "revista": "Clinical cases in mineral and bone metabolism",
        "anio": "2011",
        "url": "https://pubmed.ncbi.nlm.nih.gov/22461827/"
      }
    ],
    sustitutos: [
      {
        nombre: "Levadura nutricional",
        emoji: "🌱", mejor: true,
        kcal: 370, carbs: 38, azucares: 0, proteinas: 50, grasas: 4, grasasSat: 1, fibra: 23, sodio: 50,
        porque: "Aporta el mismo sabor umami en polvo, con casi nada de grasa saturada ni sodio."
      }
    ]
  },
  {
    id: "queso_cabra",
    nombre: "Queso de cabra",
    aliases: ["queso de cabra", "queso cabra", "queso de cabra semicurado"],
    categorias: ["Lácteos"],
    emoji: "🧀",
    rating: "C",
    kcal: 364, carbs: 2.2, azucares: 0.5, proteinas: 22, grasas: 30, grasasSat: 21, fibra: 0, sodio: 500,
    motivo: "El queso de cabra parte de una leche con composición distinta a la de vaca [1], y los estudios de consumo de queso no muestran un perjuicio cardiovascular claro en cantidades moderadas [2]. Aun así, semicurado aporta unos 21 g de grasa saturada y 500 mg de sodio por 100 g: raciones pequeñas.",
    estudios: [
      {
        "pmid": "24029787",
        "titulo": "Cow's milk and goat's milk.",
        "revista": "World review of nutrition and dietetics",
        "anio": "2013",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24029787/"
      },
      {
        "pmid": "37328108",
        "titulo": "Cheese consumption and multiple health outcomes: an umbrella review and updated meta-analysis of prospective studies.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37328108/"
      }
    ],
    sustitutos: [
      {
        nombre: "Queso fresco batido 0%",
        emoji: "🧀", mejor: true,
        kcal: 60, carbs: 3.5, azucares: 3.5, proteinas: 8, grasas: 0.2, grasasSat: 0.1, fibra: 0, sodio: 300,
        porque: "Misma cremosidad para ensaladas y tostas con una fracción de la grasa saturada."
      }
    ]
  },
  {
    id: "pinones",
    nombre: "Piñones",
    aliases: ["piñones", "pinones", "piñon", "pinon"],
    categorias: ["Frutos Secos"],
    emoji: "🌰",
    rating: "A",
    kcal: 673, carbs: 13, azucares: 3.6, proteinas: 14, grasas: 68, grasasSat: 4.9, fibra: 3.7, sodio: 2,
    motivo: "Los piñones contienen ácido pinolénico, un ácido graso poco común con efectos antiinflamatorios descritos en estudios celulares y clínicos [1][2], además de grasa mayoritariamente insaturada, magnesio y vitamina E. Son muy calóricos (673 kcal por 100 g): un puñado pequeño, unos 20 g, es suficiente.",
    estudios: [
      {
        "pmid": "36674687",
        "titulo": "The Beneficial Effects of Pine Nuts and Its Major Fatty Acid, Pinolenic Acid, on Inflammation and Metabolic Perturbations in Inflammatory Disorders.",
        "revista": "International journal of molecular sciences",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36674687/"
      },
      {
        "pmid": "33831456",
        "titulo": "A review of the functional effects of pine nut oil, pinolenic acid and its derivative eicosatrienoic acid and their potential health benefits.",
        "revista": "Progress in lipid research",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33831456/"
      }
    ],
    sustitutos: []
  },
  {
    id: "miso",
    nombre: "Miso",
    aliases: ["miso", "pasta de miso"],
    categorias: ["Condimentos y Aditivos"],
    emoji: "🍲",
    rating: "C",
    kcal: 198, carbs: 26, azucares: 6, proteinas: 12, grasas: 6, grasasSat: 1, fibra: 5.4, sodio: 3728,
    motivo: "El miso es soja fermentada con koji: aporta proteína, microorganismos y compuestos bioactivos de la fermentación [1][2], y los alimentos de soja fermentada se han relacionado con menor riesgo de diabetes. Su gran pero es la sal: unos 3.700 mg de sodio por 100 g. Una cucharadita disuelta en caldo aporta sabor con poco sodio.",
    estudios: [
      {
        "pmid": "37799064",
        "titulo": "Fermented soybean foods and diabetes.",
        "revista": "Journal of diabetes investigation",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37799064/"
      },
      {
        "pmid": "33226273",
        "titulo": "Traditional fermented soybean products: processing, flavor formation, nutritional and biological activities.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33226273/"
      }
    ],
    sustitutos: []
  },
  {
    id: "vinagre_balsamico",
    nombre: "Vinagre balsámico",
    aliases: ["vinagre balsamico", "vinagre balsámico", "balsamico", "balsámico", "vinagre de modena"],
    categorias: ["Condimentos y Aditivos"],
    emoji: "🍶",
    rating: "B",
    kcal: 88, carbs: 17, azucares: 15, proteinas: 0.5, grasas: 0, grasasSat: 0, fibra: 0, sodio: 23,
    motivo: "Como el resto de vinagres, el ácido acético puede atenuar la subida de glucosa e insulina tras las comidas, según metaanálisis de ensayos clínicos [1]. El balsámico es el más dulce (unos 15 g de azúcares por 100 g, aunque se usa a cucharaditas): úsalo como aderezo, no como bebida.",
    estudios: [
      {
        "pmid": "28292654",
        "titulo": "Vinegar consumption can attenuate postprandial glucose and insulin responses; a systematic review and meta-analysis of clinical trials.",
        "revista": "Diabetes research and clinical practice",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28292654/"
      }
    ],
    sustitutos: []
  },
  {
    id: "pizza_congelada",
    nombre: "Pizza congelada",
    aliases: ["pizza congelada", "pizza precocinada"],
    categorias: ["Platos Preparados"],
    emoji: "🍕",
    rating: "D",
    kcal: 250, carbs: 30, azucares: 3.5, proteinas: 11, grasas: 10, grasasSat: 4.5, fibra: 2, sodio: 620,
    motivo: "La pizza congelada es un producto ultraprocesado: harina refinada, queso y embutido procesados, sal y aditivos. Las revisiones paraguas más recientes asocian un mayor consumo de ultraprocesados con más riesgo de mortalidad y de enfermedades cardiometabólicas [1][2]. Como recurso puntual está bien, pero como base de la alimentación no.",
    estudios: [
      {
        "pmid": "38418082",
        "titulo": "Ultra-processed food exposure and adverse health outcomes: umbrella review of epidemiological meta-analyses.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38418082/"
      },
      {
        "pmid": "38688162",
        "titulo": "Ultra-processed foods and human health: An umbrella review and updated meta-analyses of observational evidence.",
        "revista": "Clinical nutrition (Edinburgh, Scotland)",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38688162/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pizza casera de base integral",
        emoji: "🍕", mejor: true,
        kcal: 200, carbs: 28, azucares: 3, proteinas: 9, grasas: 6, grasasSat: 2, fibra: 4, sodio: 350,
        porque: "Controlas la sal, el queso y la harina, con más fibra y menos ultraprocesado."
      }
    ]
  },
  {
    id: "pasta_blanca_seca",
    nombre: "Pasta blanca (seca)",
    aliases: ["pasta blanca seca", "pasta seca", "macarrones secos", "espaguetis secos"],
    categorias: ["Cereales"],
    emoji: "🍝",
    rating: "C",
    kcal: 371, carbs: 74.7, azucares: 2.7, proteinas: 13, grasas: 1.5, grasasSat: 0.3, fibra: 3.2, sodio: 6,
    motivo: "La pasta blanca en seco, tal y como se compra y se pesa antes de cocerla, aporta unas 370 kcal por 100 g; al cocerla absorbe agua y baja a unas 130 kcal por 100 g. Es un cereal refinado con poca fibra frente a su versión integral, y los metaanálisis asocian el consumo de cereales integrales, no el de refinados, con menor riesgo cardiovascular [1]. Una ración habitual son 70-80 g en seco.",
    estudios: [
      {
        "pmid": "27301975",
        "titulo": "Whole grain consumption and risk of cardiovascular disease, cancer, and all cause and cause specific mortality: systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27301975/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pasta integral (seca)",
        emoji: "🌾", mejor: true,
        kcal: 350, carbs: 72, azucares: 3, proteinas: 13.5, grasas: 2.7, grasasSat: 0.5, fibra: 9, sodio: 7,
        porque: "El triple de fibra con el mismo tiempo de cocción y una textura muy similar una vez cocinada 'al dente'."
      }
    ]
  },
  {
    id: "pasta_integral_seca",
    nombre: "Pasta integral (seca)",
    aliases: ["pasta integral seca", "espaguetis integrales secos"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "A",
    kcal: 350, carbs: 72, azucares: 3, proteinas: 13.5, grasas: 2.7, grasasSat: 0.5, fibra: 9, sodio: 7,
    motivo: "La pasta integral en seco, tal y como se compra y se pesa antes de cocerla, aporta unas 350 kcal y cerca de 9 g de fibra por 100 g; al cocerla absorbe agua y baja a unas 124 kcal por 100 g. Su fibra explica la A: en un estudio piloto, la pasta integral redujo el apetito de forma aguda frente a la refinada [1]. Una ración habitual son 70-80 g en seco.",
    estudios: [
      {
        "pmid": "26863235",
        "titulo": "Whole-grain pasta reduces appetite and meal-induced thermogenesis acutely: a pilot study.",
        "revista": "Applied physiology, nutrition, and metabolism = Physiologie appliquee, nutrition et metabolisme",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26863235/"
      }
    ],
    sustitutos: []
  },
  {
    id: "arroz_blanco_seco",
    nombre: "Arroz blanco (seco)",
    aliases: ["arroz blanco seco", "arroz seco", "arroz crudo"],
    categorias: ["Cereales"],
    emoji: "🍚",
    rating: "C",
    kcal: 365, carbs: 80, azucares: 0.1, proteinas: 7.1, grasas: 0.7, grasasSat: 0.2, fibra: 1.3, sodio: 5,
    motivo: "El arroz blanco en seco, como se pesa antes de cocerlo, aporta unas 365 kcal por 100 g; al cocerlo absorbe agua y baja a unas 130 kcal por 100 g. Es un cereal refinado con poca fibra y de carbohidratos de rápida asimilación, a diferencia de las opciones integrales, cuyo consumo se asocia con menos riesgo cardiovascular [1]. Aun así es un alimento básico en la nutrición mundial [2], y enfriarlo tras cocerlo aumenta su almidón resistente y suaviza su respuesta glucémica [3]. Una ración son unos 60-80 g en seco.",
    estudios: [
      {
        "pmid": "27301975",
        "titulo": "Whole grain consumption and risk of cardiovascular disease, cancer, and all cause and cause specific mortality: systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27301975/"
      },
      {
        "pmid": "31619630",
        "titulo": "Rice: Importance for Global Nutrition.",
        "revista": "Journal of nutritional science and vitaminology",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31619630/"
      },
      {
        "pmid": "26693746",
        "titulo": "Effect of cooling of cooked white rice on resistant starch content and glycemic response.",
        "revista": "Asia Pacific journal of clinical nutrition",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26693746/"
      }
    ],
    sustitutos: [
      {
        nombre: "Arroz integral (seco)",
        emoji: "🌾", mejor: true,
        kcal: 370, carbs: 77.2, azucares: 0.9, proteinas: 7.9, grasas: 2.9, grasasSat: 0.6, fibra: 3.5, sodio: 7,
        porque: "Conserva el salvado: más fibra, más saciante y con menor impacto en el azúcar en sangre, con una textura similar."
      },
      {
        nombre: "Quinoa (seca)",
        emoji: "🌾", mejor: false,
        kcal: 368, carbs: 64.2, azucares: 4.6, proteinas: 14.1, grasas: 6.1, grasasSat: 0.7, fibra: 7, sodio: 5,
        porque: "Aporta proteína completa (todos los aminoácidos esenciales) y más fibra que el arroz blanco."
      }
    ]
  },
  {
    id: "arroz_integral_seco",
    nombre: "Arroz integral (seco)",
    aliases: ["arroz integral seco", "arroz integral crudo"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "A",
    kcal: 370, carbs: 77.2, azucares: 0.9, proteinas: 7.9, grasas: 2.9, grasasSat: 0.6, fibra: 3.5, sodio: 7,
    motivo: "El arroz integral en seco, como se pesa antes de cocerlo, aporta unas 370 kcal por 100 g; al cocerlo absorbe agua y baja a unas 123 kcal por 100 g. Al conservar el grano entero destaca por su perfil fitoquímico [1] y por minerales como el magnesio, el fósforo o el selenio [2], y su consumo frente al arroz blanco se asocia con menor riesgo de diabetes tipo 2 [3]. Una ración son unos 60-70 g en seco.",
    estudios: [
      {
        "pmid": "29789516",
        "titulo": "Phytochemical Profile of Brown Rice and Its Nutrigenomic Implications.",
        "revista": "Antioxidants (Basel, Switzerland)",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29789516/"
      },
      {
        "pmid": "31619630",
        "titulo": "Rice: Importance for Global Nutrition.",
        "revista": "Journal of nutritional science and vitaminology",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31619630/"
      },
      {
        "pmid": "36167362",
        "titulo": "White rice, brown rice and the risk of type 2 diabetes: a systematic review and meta-analysis.",
        "revista": "BMJ open",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36167362/"
      }
    ],
    sustitutos: []
  },
  {
    id: "quinoa_seca",
    nombre: "Quinoa (seca)",
    aliases: ["quinoa seca", "quinoa cruda", "quinua seca"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "A",
    kcal: 368, carbs: 64.2, azucares: 4.6, proteinas: 14.1, grasas: 6.1, grasasSat: 0.7, fibra: 7, sodio: 5,
    motivo: "La quinoa en seco, cruda y tal y como se compra, aporta unas 370 kcal por 100 g; al cocerla casi triplica su peso y baja a unas 120 kcal por 100 g. Es un pseudocereal sin gluten con proteína de buena calidad (todos los aminoácidos esenciales), fibra, magnesio, hierro y grasas mayoritariamente insaturadas [1][2]. Conviene enjuagarla bien antes de cocerla para quitar las saponinas amargas. Una ración son unos 50-60 g en seco.",
    estudios: [
      {
        "pmid": "26114306",
        "titulo": "Quinoa: Nutritional, functional, and antinutritional aspects.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26114306/"
      },
      {
        "pmid": "36608550",
        "titulo": "Nutrient composition, functional activity and industrial applications of quinoa (Chenopodium quinoa Willd.).",
        "revista": "Food chemistry",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36608550/"
      }
    ],
    sustitutos: []
  },
  {
    id: "cuscus_seco",
    nombre: "Cuscús (seco)",
    aliases: ["cuscús seco", "cuscus seco", "couscous seco"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "C",
    kcal: 376, carbs: 77.4, azucares: 0.1, proteinas: 12.8, grasas: 0.6, grasasSat: 0.1, fibra: 5, sodio: 10,
    motivo: "El cuscús en seco, sémola de trigo precocida tal y como se compra, aporta unas 375 kcal por 100 g; al hidratarlo baja a unas 112 kcal por 100 g. Es sémola refinada: aporta poca fibra y una carga glucémica considerable. El consumo de cereales integrales se asocia con menor riesgo cardiovascular [1] y una menor carga glucémica de la dieta con mejores resultados de salud [2], por lo que la versión integral o el uso de quinoa son mejores opciones habituales.",
    estudios: [
      {
        "pmid": "29039970",
        "titulo": "Food groups and risk of coronary heart disease, stroke and heart failure: A systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29039970/"
      },
      {
        "pmid": "38272606",
        "titulo": "Association of glycaemic index and glycaemic load with type 2 diabetes, cardiovascular disease, cancer, and all-cause mortality: a meta-analysis of mega cohorts of more than 100 000 participants.",
        "revista": "The lancet. Diabetes & endocrinology",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38272606/"
      }
    ],
    sustitutos: [
      {
        nombre: "Cuscús integral (seco)",
        emoji: "🌾", mejor: true,
        kcal: 370, carbs: 76, azucares: 1, proteinas: 13, grasas: 1.5, grasasSat: 0.3, fibra: 7.5, sodio: 12,
        porque: "Conserva el salvado del grano: más fibra y saciedad con la misma textura y el mismo tiempo de preparación."
      },
      {
        nombre: "Quinoa (seca)",
        emoji: "🌾", mejor: true,
        kcal: 368, carbs: 64.2, azucares: 4.6, proteinas: 14.1, grasas: 6.1, grasasSat: 0.7, fibra: 7, sodio: 5,
        porque: "Más proteína y fibra, sin gluten y con grasas insaturadas; se usa igual en ensaladas y guarniciones."
      }
    ]
  },
  {
    id: "bulgur_seco",
    nombre: "Bulgur (seco)",
    aliases: ["bulgur seco"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "A",
    kcal: 342, carbs: 75.9, azucares: 0.4, proteinas: 12.3, grasas: 1.3, grasasSat: 0.2, fibra: 12.5, sodio: 17,
    motivo: "El bulgur en seco, trigo precocido y triturado que conserva su salvado, aporta unas 340 kcal y unos 12 g de fibra por 100 g; al hidratarlo baja a unas 83 kcal por 100 g. Su respuesta glucémica es baja frente a otros derivados del trigo [1], en línea con el valor nutricional de los cereales integrales [2]. Una ración son unos 40-50 g en seco.",
    estudios: [
      {
        "pmid": "3962904",
        "titulo": "Low glycemic response to traditionally processed wheat and rye products: bulgur and pumpernickel bread.",
        "revista": "The American journal of clinical nutrition",
        "anio": "1986",
        "url": "https://pubmed.ncbi.nlm.nih.gov/3962904/"
      },
      {
        "pmid": "32316241",
        "titulo": "Nutritional Value of Grain-Based Foods.",
        "revista": "Foods (Basel, Switzerland)",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32316241/"
      }
    ],
    sustitutos: []
  },
  {
    id: "mijo_seco",
    nombre: "Mijo (seco)",
    aliases: ["mijo seco", "mijo crudo"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "A",
    kcal: 378, carbs: 72.9, azucares: 1.7, proteinas: 11, grasas: 4.2, grasasSat: 0.7, fibra: 8.5, sodio: 5,
    motivo: "El mijo en seco aporta unas 380 kcal por 100 g; al cocerlo en unos 15-20 minutos queda esponjoso y baja a unas 119 kcal por 100 g. Es un cereal sin gluten con fibra, magnesio y compuestos fenólicos, y las revisiones destacan su interés nutricional y su papel en el control glucémico [1]. Una ración son unos 50-60 g en seco.",
    estudios: [
      {
        "pmid": "36219789",
        "titulo": "Nutritional and health-promoting attributes of millet: current and future perspectives.",
        "revista": "Nutrition reviews",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36219789/"
      }
    ],
    sustitutos: []
  },
  {
    id: "trigo_sarraceno_seco",
    nombre: "Trigo sarraceno (seco)",
    aliases: ["trigo sarraceno seco", "alforfón seco", "alforfon seco"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "A",
    kcal: 343, carbs: 71.5, azucares: 0, proteinas: 13.3, grasas: 3.4, grasasSat: 0.7, fibra: 10, sodio: 1,
    motivo: "El trigo sarraceno en seco aporta unas 343 kcal por 100 g; al cocerlo baja a unas 92 kcal por 100 g. A pesar del nombre, no es trigo ni contiene gluten: es una semilla rica en fibra y en rutina, un flavonoide que se ha relacionado con un mejor control de la glucemia [1][2]. Una alternativa completa a la pasta o el arroz blanco para quien evita el gluten. Una ración son unos 50-60 g en seco.",
    estudios: [
      {
        "pmid": "35409281",
        "titulo": "Impact of Rutin and Other Phenolic Substances on the Digestibility of Buckwheat Grain Metabolites.",
        "revista": "International journal of molecular sciences",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35409281/"
      },
      {
        "pmid": "38547702",
        "titulo": "Nutritional and functional perspectives of pseudocereals.",
        "revista": "Food chemistry",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38547702/"
      }
    ],
    sustitutos: []
  },
  {
    id: "cebada_seca",
    nombre: "Cebada perlada (seca)",
    aliases: ["cebada seca", "cebada perlada seca"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "A",
    kcal: 352, carbs: 77.7, azucares: 0.8, proteinas: 9.9, grasas: 1.2, grasasSat: 0.2, fibra: 15.6, sodio: 9,
    motivo: "La cebada perlada en seco aporta unas 350 kcal y cerca de 16 g de fibra por 100 g; al cocerla baja a unas 123 kcal por 100 g. Es la fuente más conocida de beta-glucanos, una fibra soluble que en los metaanálisis reduce el colesterol LDL [1], y sus fitoquímicos bioactivos añaden interés a su perfil [2]. Ojo: contiene gluten, y la cebada perlada está más procesada que la integral. Una ración son unos 50-60 g en seco.",
    estudios: [
      {
        "pmid": "20924392",
        "titulo": "β-glucan from barley and its lipid-lowering capacity: a meta-analysis of randomized, controlled trials.",
        "revista": "European journal of clinical nutrition",
        "anio": "2010",
        "url": "https://pubmed.ncbi.nlm.nih.gov/20924392/"
      },
      {
        "pmid": "28911532",
        "titulo": "Bioactive phytochemicals in barley.",
        "revista": "Journal of food and drug analysis",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28911532/"
      }
    ],
    sustitutos: []
  },
  {
    id: "trucha",
    nombre: "Trucha",
    aliases: ["trucha", "truchas", "trucha arcoíris", "trucha arcoiris"],
    categorias: ["Proteínas"],
    emoji: "🐟",
    rating: "B",
    kcal: 141, carbs: 0, azucares: 0, proteinas: 19.9, grasas: 6.2, grasasSat: 1.6, fibra: 0, sodio: 52,
    motivo: "La trucha es un pescado semigraso de agua dulce: casi 20 g de proteína por 100 g, omega-3 y vitamina D, con unos 6 g de grasa mayoritariamente insaturada. El consumo de pescado, graso o magro, se asocia con menor riesgo cardiovascular y de mortalidad [1]. La calificamos B y no A porque aporta colesterol dietético (en torno a 60-70 mg por 100 g) [2], y su contenido en grasa varía bastante entre la trucha de río y la de piscifactoría.",
    estudios: [
      {
        "pmid": "35108375",
        "titulo": "Relations between the Consumption of Fatty or Lean Fish and Risk of Cardiovascular Disease and All-Cause Mortality: A Systematic Review and Meta-Analysis.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35108375/"
      },
      {
        "pmid": "31838890",
        "titulo": "Dietary Cholesterol and Cardiovascular Risk: A Science Advisory From the American Heart Association.",
        "revista": "Circulation",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31838890/"
      }
    ],
    sustitutos: []
  },
  {
    id: "dorada",
    nombre: "Dorada",
    aliases: ["dorada", "doradas"],
    categorias: ["Proteínas"],
    emoji: "🐟",
    rating: "B",
    kcal: 105, carbs: 0, azucares: 0, proteinas: 19, grasas: 3.5, grasasSat: 0.9, fibra: 0, sodio: 70,
    motivo: "La dorada es un pescado blanco semigraso muy habitual en la dieta mediterránea: unos 19 g de proteína con 3-4 g de grasa por 100 g, y buena fuente de yodo y selenio. Los pescados magros se han asociado con mejoras en los lípidos de la sangre [1], y la forma de cocinarla influye en la calidad de su grasa [2]. La calificamos B y no A porque aporta colesterol dietético (en torno a 50-60 mg por 100 g) [3].",
    estudios: [
      {
        "pmid": "33942085",
        "titulo": "Lipid-modifying effects of lean fish and fish-derived protein consumption in humans: a systematic review and meta-analysis of randomized controlled trials.",
        "revista": "Nutrition reviews",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33942085/"
      },
      {
        "pmid": "31377622",
        "titulo": "Culinary preparation effects on lipid and sensory quality of farmed gilthead seabream (Sparus aurata) and meagre (Argyrosomus regius): An inter-species comparison.",
        "revista": "Food chemistry",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31377622/"
      },
      {
        "pmid": "31838890",
        "titulo": "Dietary Cholesterol and Cardiovascular Risk: A Science Advisory From the American Heart Association.",
        "revista": "Circulation",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31838890/"
      }
    ],
    sustitutos: []
  },
  {
    id: "almejas",
    nombre: "Almejas",
    aliases: ["almejas", "almeja", "almejas al natural"],
    categorias: ["Proteínas"],
    emoji: "🐚",
    rating: "B",
    kcal: 74, carbs: 2.6, azucares: 0, proteinas: 12.8, grasas: 1, grasasSat: 0.1, fibra: 0, sodio: 56,
    motivo: "Las almejas son uno de los mariscos más densos en nutrientes: muy poca grasa, proteína de alta calidad y mucho hierro, zinc y vitamina B12 [1][2]. Las calificamos B y no A porque aportan colesterol dietético (en torno a 35-50 mg por 100 g) [3] y, como todo bivalvo filtrador, conviene comprarlas de zonas controladas y cocinarlas bien.",
    estudios: [
      {
        "pmid": "33527847",
        "titulo": "Shellfish consumption and health: A comprehensive review of human studies and recommendations for enhanced public policy.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33527847/"
      },
      {
        "pmid": "23782218",
        "titulo": "Biologically active vitamin B12 compounds in foods for preventing deficiency among vegetarians and elderly subjects.",
        "revista": "Journal of agricultural and food chemistry",
        "anio": "2013",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23782218/"
      },
      {
        "pmid": "31838890",
        "titulo": "Dietary Cholesterol and Cardiovascular Risk: A Science Advisory From the American Heart Association.",
        "revista": "Circulation",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31838890/"
      }
    ],
    sustitutos: []
  },
  {
    id: "surimi",
    nombre: "Palitos de cangrejo (surimi)",
    aliases: ["surimi", "palitos de cangrejo", "palitos de surimi", "barritas de cangrejo"],
    categorias: ["Proteínas"],
    emoji: "🦀",
    rating: "C",
    kcal: 95, carbs: 7.6, azucares: 3.8, proteinas: 15.2, grasas: 0.5, grasasSat: 0.1, fibra: 0, sodio: 800,
    motivo: "Los palitos de cangrejo no son cangrejo: son pasta de pescado blanco triturada (surimi) mezclada con almidón, azúcar, aromas y colorantes. Aportan proteína (unos 15 g por 100 g) con casi nada de grasa [1], pero son un producto procesado, con unos 800 mg de sodio por 100 g [2], y los ultraprocesados se asocian con peores resultados de salud [3]. Por eso los calificamos C: mejor ocasionales, y como complemento, no como fuente principal de pescado.",
    estudios: [
      {
        "pmid": "34323094",
        "titulo": "[Fish protein: nutrition and innovation].",
        "revista": "Nutricion hospitalaria",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34323094/"
      },
      {
        "pmid": "40613399",
        "titulo": "Lowering Sodium Intake: Reduction and Substitution for Cardiovascular Health.",
        "revista": "International journal for vitamin and nutrition research",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40613399/"
      },
      {
        "pmid": "38688162",
        "titulo": "Ultra-processed foods and human health: An umbrella review and updated meta-analyses of observational evidence.",
        "revista": "Clinical nutrition (Edinburgh, Scotland)",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38688162/"
      }
    ],
    sustitutos: [
      {
        nombre: "Merluza",
        emoji: "🐟", mejor: true,
        kcal: 80, carbs: 0, azucares: 0, proteinas: 17.4, grasas: 1.3, grasasSat: 0.3, fibra: 0, sodio: 90,
        porque: "Pescado blanco fresco, sin almidón ni aditivos y con mucho menos sodio."
      }
    ]
  },
  {
    id: "conejo",
    nombre: "Conejo",
    aliases: ["conejo", "carne de conejo"],
    categorias: ["Cárnicos", "Proteínas"],
    emoji: "🐇",
    rating: "B",
    kcal: 136, carbs: 0, azucares: 0, proteinas: 20.1, grasas: 5.5, grasasSat: 1.6, fibra: 0, sodio: 41,
    motivo: "La carne de conejo es de las más magras: unos 20 g de proteína por 100 g con 5-6 g de grasa, en la que predomina la insaturada, y buena fuente de vitamina B12 y selenio. Se considera una carne blanca de alto interés nutricional [1]. La calificamos B y no A porque, como toda carne, aporta colesterol dietético (en torno a 55-60 mg por 100 g) [2].",
    estudios: [
      {
        "pmid": "29751220",
        "titulo": "Rabbit meat production and consumption: State of knowledge and future perspectives.",
        "revista": "Meat science",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29751220/"
      },
      {
        "pmid": "31838890",
        "titulo": "Dietary Cholesterol and Cardiovascular Risk: A Science Advisory From the American Heart Association.",
        "revista": "Circulation",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31838890/"
      }
    ],
    sustitutos: []
  },
  {
    id: "habas",
    nombre: "Habas (cocidas)",
    aliases: ["habas", "haba", "habas tiernas", "habas cocidas"],
    categorias: ["Verduras y Hortalizas", "Proteína vegetal"],
    emoji: "🫘",
    rating: "A",
    kcal: 110, carbs: 19.7, azucares: 1.8, proteinas: 7.6, grasas: 0.4, grasasSat: 0.1, fibra: 5.4, sodio: 5,
    motivo: "Las habas son una legumbre tierna con mucha fibra (más de 5 g por 100 g) y proteína vegetal, además de folato y potasio; como el resto de legumbres, su consumo se asocia con mejor salud cardiometabólica [1][2]. Aviso importante: pueden provocar favismo, una anemia hemolítica potencialmente grave, en personas con déficit de la enzima G6PD [3]; si tienes ese déficit, evítalas.",
    estudios: [
      {
        "pmid": "25061763",
        "titulo": "Nutritional and health benefits of pulses.",
        "revista": "Applied physiology, nutrition, and metabolism = Physiologie appliquee, nutrition et metabolisme",
        "anio": "2014",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25061763/"
      },
      {
        "pmid": "36988580",
        "titulo": "Health benefits of legume seeds.",
        "revista": "Journal of the science of food and agriculture",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36988580/"
      },
      {
        "pmid": "36678214",
        "titulo": "Favism: Clinical Features at Different Ages.",
        "revista": "Nutrients",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36678214/"
      }
    ],
    sustitutos: []
  },
  {
    id: "hinojo",
    nombre: "Hinojo",
    aliases: ["hinojo", "bulbo de hinojo"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🌿",
    rating: "A",
    kcal: 31, carbs: 7.3, azucares: 3.9, proteinas: 1.2, grasas: 0.2, grasasSat: 0.1, fibra: 3.1, sodio: 52,
    motivo: "El bulbo del hinojo es una hortaliza muy ligera (31 kcal por 100 g) con fibra, potasio y vitamina C, además de compuestos aromáticos y antioxidantes propios de la planta, muy estudiados [1][2]. Crudo y en láminas aporta un toque anisado y crujiente a las ensaladas; asado se vuelve dulce.",
    estudios: [
      {
        "pmid": "36803269",
        "titulo": "Exploring fennel (Foeniculum vulgare): Composition, functional properties, potential health benefits, and safety.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36803269/"
      },
      {
        "pmid": "25162032",
        "titulo": "Foeniculum vulgare Mill: a review of its botany, phytochemistry, pharmacology, contemporary application, and toxicology.",
        "revista": "BioMed research international",
        "anio": "2014",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25162032/"
      }
    ],
    sustitutos: []
  },
  {
    id: "col_lombarda",
    nombre: "Col lombarda",
    aliases: ["col lombarda", "lombarda", "repollo morado", "col morada"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🥬",
    rating: "A",
    kcal: 31, carbs: 7.4, azucares: 3.8, proteinas: 1.4, grasas: 0.2, grasasSat: 0, fibra: 2.1, sodio: 27,
    motivo: "La col lombarda es una crucífera cuyo color morado viene de las antocianinas, antioxidantes con efectos descritos sobre la salud cardiovascular [1][2], y además aporta fibra y vitaminas C y K con solo 31 kcal por 100 g. Cruda conserva mejor sus compuestos: al cocerla, parte de las antocianinas pasa al agua.",
    estudios: [
      {
        "pmid": "34243124",
        "titulo": "Red cabbage anthocyanins: Stability, extraction, biological activities and applications in food systems.",
        "revista": "Food chemistry",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34243124/"
      },
      {
        "pmid": "32825684",
        "titulo": "Anthocyanins: A Comprehensive Review of Their Chemical Properties and Health Effects on Cardiovascular and Neurodegenerative Diseases.",
        "revista": "Molecules (Basel, Switzerland)",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32825684/"
      }
    ],
    sustitutos: []
  },
  {
    id: "rabano",
    nombre: "Rábano",
    aliases: ["rábano", "rabano", "rábanos", "rabanos"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🌱",
    rating: "A",
    kcal: 16, carbs: 3.4, azucares: 1.9, proteinas: 0.7, grasas: 0.1, grasasSat: 0, fibra: 1.6, sodio: 39,
    motivo: "El rábano es una crucífera con glucosinolatos (los responsables de su picor), vitamina C y muy pocas calorías (16 kcal por 100 g). La revisión sobre rábano y diabetes recoge efectos antioxidantes y sobre el control de la glucosa, aunque la mayoría de los datos proceden de estudios experimentales [1], y se han descrito sus perfiles de compuestos antioxidantes [2].",
    estudios: [
      {
        "pmid": "28906451",
        "titulo": "Radish (Raphanus sativus) and Diabetes.",
        "revista": "Nutrients",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28906451/"
      },
      {
        "pmid": "26828471",
        "titulo": "Metabolic Profiling and Antioxidant Assay of Metabolites from Three Radish Cultivars (Raphanus sativus).",
        "revista": "Molecules (Basel, Switzerland)",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26828471/"
      }
    ],
    sustitutos: []
  },
  {
    id: "higos_frescos",
    nombre: "Higos frescos",
    aliases: ["higos", "higo", "higos frescos", "higo fresco", "breva", "brevas"],
    categorias: ["Frutas"],
    emoji: "🟣",
    rating: "A",
    kcal: 74, carbs: 19.2, azucares: 16.3, proteinas: 0.8, grasas: 0.3, grasasSat: 0.1, fibra: 2.9, sodio: 1,
    motivo: "El higo fresco aporta fibra (casi 3 g por 100 g), potasio y polifenoles propios [1][2]. Es una fruta dulce (unos 16 g de azúcares por 100 g, como la uva), así que conviene tomarla como una pieza más; en seco concentra mucho más azúcar y calorías (ver Higos secos).",
    estudios: [
      {
        "pmid": "24996314",
        "titulo": "Ficus carica L. (Moraceae): an ancient source of food and health.",
        "revista": "Food chemistry",
        "anio": "2014",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24996314/"
      },
      {
        "pmid": "37299587",
        "titulo": "Phytochemical Composition and Health Benefits of Figs (Fresh and Dried): A Review of Literature from 2000 to 2022.",
        "revista": "Nutrients",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37299587/"
      }
    ],
    sustitutos: []
  },
  {
    id: "ciruela",
    nombre: "Ciruela",
    aliases: ["ciruela", "ciruelas"],
    categorias: ["Frutas"],
    emoji: "🟣",
    rating: "A",
    kcal: 46, carbs: 11.4, azucares: 9.9, proteinas: 0.7, grasas: 0.3, grasasSat: 0, fibra: 1.4, sodio: 0,
    motivo: "La ciruela fresca es una fruta ligera (46 kcal por 100 g) con fibra, vitamina C y antocianinas en la piel. Como el resto de la fruta entera, su consumo se asocia con menor riesgo cardiovascular y de mortalidad en los grandes metaanálisis [1], y con menor riesgo de diabetes tipo 2 [2]. Sus versiones secas (ciruelas pasas) concentran el azúcar y se tratan aparte.",
    estudios: [
      {
        "pmid": "28338764",
        "titulo": "Fruit and vegetable intake and the risk of cardiovascular disease, total cancer and all-cause mortality-a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "International journal of epidemiology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28338764/"
      },
      {
        "pmid": "23990623",
        "titulo": "Fruit consumption and risk of type 2 diabetes: results from three prospective longitudinal cohort studies.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2013",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23990623/"
      }
    ],
    sustitutos: []
  },
  {
    id: "nectarina",
    nombre: "Nectarina",
    aliases: ["nectarina", "nectarinas", "paraguayo", "paraguayas"],
    categorias: ["Frutas"],
    emoji: "🍑",
    rating: "A",
    kcal: 44, carbs: 10.6, azucares: 7.9, proteinas: 1.1, grasas: 0.3, grasasSat: 0, fibra: 1.7, sodio: 0,
    motivo: "La nectarina es una fruta ligera (44 kcal por 100 g) con fibra, vitamina C y carotenoides. Como el resto de la fruta entera, su consumo se asocia con menor riesgo cardiovascular y de mortalidad en los grandes metaanálisis [1], y con menor riesgo de diabetes tipo 2 [2]. Mejor con piel, donde se concentran muchos de sus antioxidantes.",
    estudios: [
      {
        "pmid": "28338764",
        "titulo": "Fruit and vegetable intake and the risk of cardiovascular disease, total cancer and all-cause mortality-a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "International journal of epidemiology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28338764/"
      },
      {
        "pmid": "23990623",
        "titulo": "Fruit consumption and risk of type 2 diabetes: results from three prospective longitudinal cohort studies.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2013",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23990623/"
      }
    ],
    sustitutos: []
  },
  {
    id: "chocolate_negro_70",
    nombre: "Chocolate negro 70%",
    aliases: ["chocolate negro 70", "chocolate 70", "chocolate negro 70%", "chocolate negro al 70"],
    categorias: ["Dulces"],
    emoji: "🍫",
    rating: "C",
    kcal: 540, carbs: 46, azucares: 24, proteinas: 7.8, grasas: 31, grasasSat: 19, fibra: 11, sodio: 20,
    motivo: "El chocolate negro con un 70 % de cacao conserva los flavanoles del cacao, que en los metaanálisis mejoran la presión arterial y varios marcadores cardiometabólicos [1][2]. Pero con ese porcentaje aún lleva unos 24 g de azúcar y 19 g de grasa saturada por 100 g, bastante más que el de 85 % o más. Por eso lo calificamos C: un capricho razonable en pequeñas cantidades (una o dos onzas), mejor cuanto mayor sea el porcentaje de cacao.",
    estudios: [
      {
        "pmid": "38931273",
        "titulo": "Effects of Cocoa Consumption on Cardiometabolic Risk Markers: Meta-Analysis of Randomized Controlled Trials.",
        "revista": "Nutrients",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38931273/"
      },
      {
        "pmid": "35804776",
        "titulo": "Effect of Cocoa Beverage and Dark Chocolate Consumption on Blood Pressure in Those with Normal and Elevated Blood Pressure: A Systematic Review and Meta-Analysis.",
        "revista": "Foods (Basel, Switzerland)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35804776/"
      }
    ],
    sustitutos: [
      {
        nombre: "Chocolate negro ≥ 85%",
        emoji: "🍫", mejor: true,
        kcal: 598, carbs: 22, azucares: 7, proteinas: 8, grasas: 43, grasasSat: 25, fibra: 11, sodio: 20,
        porque: "Menos azúcar y más cacao por onza, con el mismo antojo de chocolate."
      }
    ]
  },
  {
    id: "zumo_naranja_natural",
    nombre: "Zumo de naranja natural",
    aliases: ["zumo de naranja natural", "zumo de naranja", "zumos de naranja", "zumo natural", "zumo de naranja recién exprimido", "naranja exprimida"],
    categorias: ["Bebidas"],
    emoji: "🍊",
    rating: "C",
    kcal: 45, carbs: 10.4, azucares: 8.4, proteinas: 0.7, grasas: 0.2, grasasSat: 0, fibra: 0.2, sodio: 1,
    motivo: "El zumo de naranja recién exprimido conserva la vitamina C y los flavonoides de la naranja, y los metaanálisis de ensayos no encuentran efectos adversos sobre los factores de riesgo cardiovascular con un consumo moderado [1][2]. Pero al exprimir se pierde la fibra y el azúcar queda libre: unos 8 g por 100 ml, así que un vaso de 200 ml aporta unos 17 g, casi cuatro cucharaditas. Por eso lo calificamos C: mejor la naranja entera.",
    estudios: [
      {
        "pmid": "34060162",
        "titulo": "Effects of orange juice intake on cardiovascular risk factors: A systematic review and meta-analysis of randomized controlled clinical trials.",
        "revista": "Phytotherapy research : PTR",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34060162/"
      },
      {
        "pmid": "36383179",
        "titulo": "Does chronic consumption of orange juice improve cardiovascular risk factors in overweight and obese adults? A systematic review and meta-analysis of randomized controlled trials.",
        "revista": "Food & function",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36383179/"
      }
    ],
    sustitutos: [
      {
        nombre: "Naranja",
        emoji: "🍊", mejor: true,
        kcal: 47, carbs: 11.8, azucares: 9.4, proteinas: 0.9, grasas: 0.1, grasasSat: 0.02, fibra: 2.4, sodio: 0,
        porque: "Con la fibra y la pulpa intactas, sacia más y el azúcar se absorbe más despacio."
      }
    ]
  },
  {
    id: "refresco_zero",
    nombre: "Refresco sin azúcar (zero)",
    aliases: ["refresco zero", "refresco sin azúcar", "cola zero", "coca cola zero", "refresco light", "cola light"],
    categorias: ["Bebidas"],
    emoji: "🥤",
    rating: "D",
    kcal: 0, carbs: 0, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 10,
    motivo: "No aporta calorías ni azúcar, pero el consumo habitual de bebidas con edulcorantes artificiales se ha asociado en los metaanálisis con más riesgo de diabetes tipo 2, enfermedad cardiovascular y mortalidad [1][2], aunque son estudios observacionales que no demuestran por sí solos que la causa sea la bebida. Lo calificamos D, igual que la sacarina: mejor agua, agua con gas o infusiones.",
    estudios: [
      {
        "pmid": "37187453",
        "titulo": "Artificially Sweetened Beverages and Health Outcomes: An Umbrella Review.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37187453/"
      },
      {
        "pmid": "39085903",
        "titulo": "Artificially sweetened beverage consumption and all-cause and cause-specific mortality: an updated systematic review and dose-response meta-analysis of prospective cohort studies.",
        "revista": "Nutrition journal",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39085903/"
      }
    ],
    sustitutos: [
      {
        nombre: "Agua",
        emoji: "💧", mejor: true,
        kcal: 0, carbs: 0, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 5,
        porque: "Cero calorías y sin edulcorantes; con gas, limón o hielo cumple el mismo papel."
      }
    ]
  },
  {
    id: "salchichas",
    nombre: "Salchichas (tipo frankfurt)",
    aliases: ["salchichas", "salchicha", "frankfurt", "salchichas frankfurt", "perrito caliente"],
    categorias: ["Cárnicos"],
    emoji: "🌭",
    rating: "E",
    kcal: 290, carbs: 4, azucares: 1.5, proteinas: 11, grasas: 26, grasasSat: 9.5, fibra: 0, sodio: 1000,
    motivo: "Carne procesada rica en grasa saturada y sodio (en torno a 1.000 mg por 100 g) y con aditivos como los nitritos. La IARC (OMS) clasifica la carne procesada como carcinógena para las personas (grupo 1): hay evidencia suficiente de que causa cáncer colorrectal [1]. En los metaanálisis, un consumo alto se asocia con un 18 % más de cáncer colorrectal, un 21 % más de colon, un 22 % más de recto y un 12 % más de pulmón [2]. El riesgo aumenta con la cantidad y no se conoce un nivel de consumo sin riesgo. Por eso la calificamos E: lo recomendable es no incluirla en la alimentación habitual.",
    estudios: [
      {
        "pmid": "26514947",
        "titulo": "Carcinogenicity of consumption of red and processed meat.",
        "revista": "The Lancet. Oncology",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26514947/"
      },
      {
        "pmid": "34455534",
        "titulo": "Consumption of red meat and processed meat and cancer incidence: a systematic review and meta-analysis of prospective studies.",
        "revista": "European journal of epidemiology",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34455534/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pechuga de pollo",
        emoji: "🍗", mejor: true,
        kcal: 165, carbs: 0, azucares: 0, proteinas: 31, grasas: 3.6, grasasSat: 1, fibra: 0, sodio: 74,
        porque: "Carne blanca magra, fresca y sin curar: sin el sodio ni los nitritos de las salchichas."
      }
    ]
  },
  {
    id: "nuggets_pollo",
    nombre: "Nuggets de pollo",
    aliases: ["nuggets", "nuggets de pollo", "nugget", "fingers de pollo"],
    categorias: ["Platos Preparados"],
    emoji: "🍗",
    rating: "E",
    kcal: 300, carbs: 17, azucares: 1, proteinas: 15, grasas: 19, grasasSat: 4, fibra: 1, sodio: 600,
    motivo: "Los nuggets de pollo son un ultraprocesado: carne triturada y reconstituida, rebozado industrial, aceites refinados y aditivos, con unas 300 kcal y 600 mg de sodio por 100 g. Los metaanálisis asocian un mayor consumo de ultraprocesados con más riesgo de mortalidad y de enfermedades cardiometabólicas [1][2]. Por eso los calificamos E: un filete de pollo con rebozado casero al horno es una alternativa mucho mejor.",
    estudios: [
      {
        "pmid": "38418082",
        "titulo": "Ultra-processed food exposure and adverse health outcomes: umbrella review of epidemiological meta-analyses.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38418082/"
      },
      {
        "pmid": "38688162",
        "titulo": "Ultra-processed foods and human health: An umbrella review and updated meta-analyses of observational evidence.",
        "revista": "Clinical nutrition (Edinburgh, Scotland)",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38688162/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pechuga de pollo",
        emoji: "🍗", mejor: true,
        kcal: 165, carbs: 0, azucares: 0, proteinas: 31, grasas: 3.6, grasasSat: 1, fibra: 0, sodio: 74,
        porque: "Pollo entero sin reconstituir, sin rebozado industrial y con mucho menos sodio y aditivos."
      }
    ]
  },
  {
    id: "queso_brie",
    nombre: "Queso brie",
    aliases: ["brie", "queso brie", "camembert", "queso camembert"],
    categorias: ["Lácteos"],
    emoji: "🧀",
    rating: "C",
    kcal: 334, carbs: 0.5, azucares: 0.5, proteinas: 21, grasas: 28, grasasSat: 17, fibra: 0, sodio: 630,
    motivo: "El brie aporta proteína y calcio y, como el resto de quesos, los metaanálisis de cohortes no encuentran un aumento claro del riesgo cardiovascular con un consumo moderado [1], y sustituir queso por otros lácteos cambia poco los lípidos en sangre [2]. Pero es un queso cremoso muy graso (unos 17 g de grasa saturada por 100 g) y con unos 630 mg de sodio. Por eso lo calificamos C: raciones pequeñas.",
    estudios: [
      {
        "pmid": "27517544",
        "titulo": "Cheese consumption and risk of cardiovascular disease: a meta-analysis of prospective studies.",
        "revista": "European journal of nutrition",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27517544/"
      },
      {
        "pmid": "37717700",
        "titulo": "Effect of Isoenergetic Substitution of Cheese with Other Dairy Products on Blood Lipid Markers in the Fasted and Postprandial State: An Updated and Extended Systematic Review and Meta-Analysis of Randomized Controlled Trials in Adults.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37717700/"
      }
    ],
    sustitutos: [
      {
        nombre: "Queso cottage",
        emoji: "🧀", mejor: true,
        kcal: 98, carbs: 3.4, azucares: 2.7, proteinas: 11.1, grasas: 4.3, grasasSat: 1.7, fibra: 0, sodio: 364,
        porque: "Mucha menos grasa saturada y sodio, manteniendo un lácteo fresco y proteico."
      }
    ]
  },
  {
    id: "kombucha",
    nombre: "Kombucha",
    aliases: ["kombucha", "té kombucha", "te kombucha"],
    categorias: ["Bebidas"],
    emoji: "🍵",
    rating: "B",
    kcal: 15, carbs: 3.5, azucares: 2.5, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 5,
    motivo: "La kombucha es té fermentado con bacterias y levaduras. Los estudios en personas son todavía pequeños: una revisión sistemática sobre microbiota y marcadores de salud metabólica [1] y un ensayo controlado reciente que observó cambios en la microbiota intestinal [2], sin evidencia sólida de beneficios clínicos. Es una bebida baja en calorías, pero conviene mirar la etiqueta (algunas llevan azúcar añadido) y puede contener trazas de alcohol por la fermentación. La calificamos B: una alternativa razonable a un refresco, sin ser un alimento milagroso.",
    estudios: [
      {
        "pmid": "34698580",
        "titulo": "Effect of kombucha intake on the gut microbiota and obesity-related comorbidities: A systematic review.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34698580/"
      },
      {
        "pmid": "39738315",
        "titulo": "Modulating the human gut microbiome and health markers through kombucha consumption: a controlled clinical study.",
        "revista": "Scientific reports",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39738315/"
      }
    ],
    sustitutos: []
  },
  {
    id: "lentejas_cocidas",
    nombre: "Lentejas (cocidas)",
    aliases: ["lentejas cocidas", "lentejas de bote", "lentejas pochadas"],
    categorias: ["Proteína vegetal"],
    emoji: "🫘",
    rating: "A",
    kcal: 116, carbs: 20.1, azucares: 1.8, proteinas: 9, grasas: 0.4, grasasSat: 0.1, fibra: 7.9, sodio: 2,
    motivo: "Las lentejas cocidas, tal y como se comen o se compran de bote, aportan unos 9 g de proteína y casi 8 g de fibra por 100 g con casi nada de grasa. Destacan por sus polifenoles, saponinas y fitosteroles [1], con efectos antiinflamatorios y antimicrobianos descritos [2], y como el resto de legumbres se asocian a mejor salud cardiometabólica [3]. Una ración habitual son 60-80 g en seco (ver Lentejas), que al cocerse más que duplican su peso.",
    estudios: [
      {
        "pmid": "36297337",
        "titulo": "Polyphenols, Saponins and Phytosterols in Lentils and Their Health Benefits: An Overview.",
        "revista": "Pharmaceuticals (Basel, Switzerland)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36297337/"
      },
      {
        "pmid": "38501131",
        "titulo": "Health-promoting benefits of lentils: Anti-inflammatory and anti-microbial effects.",
        "revista": "Current research in physiology",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38501131/"
      },
      {
        "pmid": "36988580",
        "titulo": "Health benefits of legume seeds.",
        "revista": "Journal of the science of food and agriculture",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36988580/"
      }
    ],
    sustitutos: []
  },
  {
    id: "cordero",
    nombre: "Cordero",
    aliases: ["cordero", "carne de cordero", "cordero lechal", "chuletas de cordero", "pierna de cordero"],
    categorias: ["Cárnicos", "Proteínas"],
    emoji: "🐑",
    rating: "D",
    kcal: 250, carbs: 0, azucares: 0, proteinas: 25, grasas: 16, grasasSat: 7, fibra: 0, sodio: 62,
    motivo: "El cordero aporta proteína completa, hierro hemo, zinc y vitamina B12, y el perfil de ácidos grasos de su carne varía según la alimentación del animal [1]. Pero es carne roja, con unos 7 g de grasa saturada por 100 g, y los metaanálisis más recientes asocian un consumo alto y habitual con mayor riesgo cardiovascular [2] y de diabetes tipo 2 [3]. Además, la IARC (OMS) la clasifica como probablemente carcinógena para las personas (grupo 2A) por su relación con el cáncer colorrectal [4], y los metaanálisis asocian un consumo alto con un 10 % más de cáncer colorrectal, un 17 % más de colon, un 26 % más de pulmón y un 22 % más de hígado [5]. Por eso lo calificamos D, igual que el resto de carnes rojas de la guía: mejor como plato ocasional, alternándolo con pescado, legumbres o aves.",
    estudios: [
      {
        "pmid": "29433780",
        "titulo": "Nutritional enhancement of sheep meat fatty acid profile for human health and wellbeing.",
        "revista": "Food research international (Ottawa, Ont.)",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29433780/"
      },
      {
        "pmid": "37264855",
        "titulo": "Red meat consumption, cardiovascular diseases, and diabetes: a systematic review and meta-analysis.",
        "revista": "European heart journal",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37264855/"
      },
      {
        "pmid": "39174161",
        "titulo": "Meat consumption and incident type 2 diabetes: an individual-participant federated meta-analysis of 1·97 million adults with 100 000 incident cases from 31 cohorts in 20 countries.",
        "revista": "The lancet. Diabetes & endocrinology",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39174161/"
      },
      {
        "pmid": "26514947",
        "titulo": "Carcinogenicity of consumption of red and processed meat.",
        "revista": "The Lancet. Oncology",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26514947/"
      },
      {
        "pmid": "34455534",
        "titulo": "Consumption of red meat and processed meat and cancer incidence: a systematic review and meta-analysis of prospective studies.",
        "revista": "European journal of epidemiology",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34455534/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pechuga de pollo",
        emoji: "🍗", mejor: true,
        kcal: 165, carbs: 0, azucares: 0, proteinas: 31, grasas: 3.6, grasasSat: 1, fibra: 0, sodio: 74,
        porque: "Más proteína por 100 g con menos grasa saturada y sin el matiz de riesgo de la carne roja."
      }
    ]
  },
  {
    id: "hamburguesa_ternera",
    nombre: "Hamburguesa de ternera",
    aliases: ["hamburguesa", "hamburguesas", "hamburguesa de ternera", "hamburguesa de vacuno", "hamburguesa de carne", "hamburguesa casera"],
    categorias: ["Cárnicos", "Proteínas"],
    emoji: "🍔",
    rating: "D",
    kcal: 254, carbs: 0, azucares: 0, proteinas: 24, grasas: 17, grasasSat: 6.8, fibra: 0, sodio: 75,
    motivo: "La hamburguesa de carne picada de ternera aporta proteína, hierro hemo y vitamina B12, pero con unos 17 g de grasa y casi 7 g de grasa saturada por 100 g. Al ser carne roja, los metaanálisis más recientes asocian un consumo alto y habitual con mayor riesgo cardiovascular [1] y de diabetes tipo 2 [2], con un efecto que crece con la cantidad consumida [3]. Además, la IARC (OMS) la clasifica como probablemente carcinógena para las personas (grupo 2A) por su relación con el cáncer colorrectal [4], y los metaanálisis asocian un consumo alto con un 10 % más de cáncer colorrectal, un 17 % más de colon, un 26 % más de pulmón y un 22 % más de hígado [5]. Por eso la calificamos D: mejor ocasional, con carne magra, a la plancha y con verduras y pan integral en lugar de salsas y patatas fritas.",
    estudios: [
      {
        "pmid": "37264855",
        "titulo": "Red meat consumption, cardiovascular diseases, and diabetes: a systematic review and meta-analysis.",
        "revista": "European heart journal",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37264855/"
      },
      {
        "pmid": "39174161",
        "titulo": "Meat consumption and incident type 2 diabetes: an individual-participant federated meta-analysis of 1·97 million adults with 100 000 incident cases from 31 cohorts in 20 countries.",
        "revista": "The lancet. Diabetes & endocrinology",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39174161/"
      },
      {
        "pmid": "35491892",
        "titulo": "Associations of the consumption of unprocessed red meat and processed meat with the incidence of cardiovascular disease and mortality, and the dose-response relationship: A systematic review and meta-analysis of cohort studies.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35491892/"
      },
      {
        "pmid": "26514947",
        "titulo": "Carcinogenicity of consumption of red and processed meat.",
        "revista": "The Lancet. Oncology",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26514947/"
      },
      {
        "pmid": "34455534",
        "titulo": "Consumption of red meat and processed meat and cancer incidence: a systematic review and meta-analysis of prospective studies.",
        "revista": "European journal of epidemiology",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34455534/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pavo",
        emoji: "🦃", mejor: true,
        kcal: 114, carbs: 0, azucares: 0, proteinas: 24.1, grasas: 1.5, grasasSat: 0.4, fibra: 0, sodio: 60,
        porque: "Carne blanca más magra, con menos grasa saturada y sin el matiz de riesgo de la carne roja."
      }
    ]
  },
  {
    id: "rape",
    nombre: "Rape",
    aliases: ["rape", "rape a la plancha", "cola de rape"],
    categorias: ["Proteínas"],
    emoji: "🐟",
    rating: "B",
    kcal: 76, carbs: 0, azucares: 0, proteinas: 14.5, grasas: 1.5, grasasSat: 0.3, fibra: 0, sodio: 18,
    motivo: "El rape es un pescado blanco muy magro: unos 14,5 g de proteína con solo 1,5 g de grasa por 100 g, y buena fuente de potasio y fósforo. Los pescados magros se han asociado con mejoras en los lípidos de la sangre [1] y el consumo de pescado en general, con menor riesgo cardiovascular y de mortalidad [2]. Lo calificamos B y no A porque aporta colesterol dietético (en torno a 25-30 mg por 100 g) [3].",
    estudios: [
      {
        "pmid": "33942085",
        "titulo": "Lipid-modifying effects of lean fish and fish-derived protein consumption in humans: a systematic review and meta-analysis of randomized controlled trials.",
        "revista": "Nutrition reviews",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33942085/"
      },
      {
        "pmid": "35108375",
        "titulo": "Relations between the Consumption of Fatty or Lean Fish and Risk of Cardiovascular Disease and All-Cause Mortality: A Systematic Review and Meta-Analysis.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35108375/"
      },
      {
        "pmid": "31838890",
        "titulo": "Dietary Cholesterol and Cardiovascular Risk: A Science Advisory From the American Heart Association.",
        "revista": "Circulation",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31838890/"
      }
    ],
    sustitutos: []
  },
  {
    id: "lenguado",
    nombre: "Lenguado",
    aliases: ["lenguado", "lenguados", "filetes de lenguado"],
    categorias: ["Proteínas"],
    emoji: "🐟",
    rating: "B",
    kcal: 70, carbs: 0, azucares: 0, proteinas: 12.4, grasas: 1, grasasSat: 0.3, fibra: 0, sodio: 81,
    motivo: "El lenguado es un pescado blanco magro y de sabor suave: unos 12 g de proteína con 1 g de grasa por 100 g y pocas calorías. Los pescados magros se han asociado con mejoras en los lípidos de la sangre [1]. Lo calificamos B y no A porque aporta colesterol dietético (en torno a 45-50 mg por 100 g) [2]. A la plancha o al horno conserva todas sus ventajas; rebozado y frito, no.",
    estudios: [
      {
        "pmid": "33942085",
        "titulo": "Lipid-modifying effects of lean fish and fish-derived protein consumption in humans: a systematic review and meta-analysis of randomized controlled trials.",
        "revista": "Nutrition reviews",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33942085/"
      },
      {
        "pmid": "31838890",
        "titulo": "Dietary Cholesterol and Cardiovascular Risk: A Science Advisory From the American Heart Association.",
        "revista": "Circulation",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31838890/"
      }
    ],
    sustitutos: []
  },
  {
    id: "sepia",
    nombre: "Sepia",
    aliases: ["sepia", "sepias", "sepia a la plancha"],
    categorias: ["Proteínas"],
    emoji: "🦑",
    rating: "B",
    kcal: 79, carbs: 0.8, azucares: 0, proteinas: 16.2, grasas: 0.7, grasasSat: 0.2, fibra: 0, sodio: 372,
    motivo: "La sepia es un molusco cefalópodo muy magro: unos 16 g de proteína con menos de 1 g de grasa por 100 g, y aporta minerales como hierro, zinc y selenio, propios del marisco [1]. Es de los mariscos con más colesterol (en torno a 110 mg por 100 g) [2] y de forma natural lleva bastante sodio (unos 370 mg por 100 g), por eso la calificamos B y no A. A la plancha o guisada, mejor que rebozada.",
    estudios: [
      {
        "pmid": "33527847",
        "titulo": "Shellfish consumption and health: A comprehensive review of human studies and recommendations for enhanced public policy.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33527847/"
      },
      {
        "pmid": "31838890",
        "titulo": "Dietary Cholesterol and Cardiovascular Risk: A Science Advisory From the American Heart Association.",
        "revista": "Circulation",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31838890/"
      }
    ],
    sustitutos: []
  },
  {
    id: "endibia",
    nombre: "Endibia",
    aliases: ["endibia", "endibias", "endivia", "endivias"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🥬",
    rating: "A",
    kcal: 17, carbs: 4, azucares: 0.2, proteinas: 0.9, grasas: 0.1, grasasSat: 0, fibra: 3.1, sodio: 22,
    motivo: "La endibia es una hoja crujiente y de sabor amargo con solo 17 kcal y más de 3 g de fibra por 100 g. Pertenece a la familia de la achicoria, rica en inulina, una fibra prebiótica [1] (aunque la mayoría de los estudios usan inulina de la raíz, no de la hoja). Como el resto de hortalizas, su consumo habitual se asocia con menor riesgo cardiovascular y de mortalidad [2]. Cruda en ensalada o braseada al horno.",
    estudios: [
      {
        "pmid": "36876591",
        "titulo": "Inulin: properties and health benefits.",
        "revista": "Food & function",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36876591/"
      },
      {
        "pmid": "28338764",
        "titulo": "Fruit and vegetable intake and the risk of cardiovascular disease, total cancer and all-cause mortality-a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "International journal of epidemiology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28338764/"
      }
    ],
    sustitutos: []
  },
  {
    id: "escarola",
    nombre: "Escarola",
    aliases: ["escarola", "escarolas"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🥬",
    rating: "A",
    kcal: 17, carbs: 3.4, azucares: 0.3, proteinas: 1.3, grasas: 0.2, grasasSat: 0.1, fibra: 3.1, sodio: 22,
    motivo: "La escarola es una hoja amarga con solo 17 kcal y más de 3 g de fibra por 100 g, y contiene kaempferol, un flavonoide antioxidante muy estudiado [1]. Como el resto de hortalizas, su consumo habitual se asocia con menor riesgo cardiovascular y de mortalidad [2]. Cruda en ensalada con AOVE y un toque de limón suaviza su amargor.",
    estudios: [
      {
        "pmid": "21428901",
        "titulo": "A review on the dietary flavonoid kaempferol.",
        "revista": "Mini reviews in medicinal chemistry",
        "anio": "2011",
        "url": "https://pubmed.ncbi.nlm.nih.gov/21428901/"
      },
      {
        "pmid": "28338764",
        "titulo": "Fruit and vegetable intake and the risk of cardiovascular disease, total cancer and all-cause mortality-a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "International journal of epidemiology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28338764/"
      }
    ],
    sustitutos: []
  },
  {
    id: "maracuya",
    nombre: "Maracuyá",
    aliases: ["maracuyá", "maracuya", "fruta de la pasión", "fruta de la pasion", "parchita"],
    categorias: ["Frutas"],
    emoji: "🟡",
    rating: "A",
    kcal: 97, carbs: 23.4, azucares: 11.2, proteinas: 2.2, grasas: 0.7, grasasSat: 0.1, fibra: 10.4, sodio: 28,
    motivo: "La maracuyá destaca por su fibra (más de 10 g por 100 g, sobre todo en las pepitas comestibles), su vitamina C y sus polifenoles; las revisiones describen efectos antioxidantes y antiinflamatorios, aunque con evidencia aún preliminar [1]. Es más calórica que otras frutas (97 kcal por 100 g) pero una pieza pesa poco y la fibra compensa. Como el resto de fruta entera, se asocia con menor riesgo cardiovascular y de mortalidad [2].",
    estudios: [
      {
        "pmid": "36076381",
        "titulo": "Purple passion fruit (Passiflora edulis f. edulis): A comprehensive review on the nutritional value, phytochemical profile and associated health effects.",
        "revista": "Food research international (Ottawa, Ont.)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36076381/"
      },
      {
        "pmid": "28338764",
        "titulo": "Fruit and vegetable intake and the risk of cardiovascular disease, total cancer and all-cause mortality-a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "International journal of epidemiology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28338764/"
      }
    ],
    sustitutos: []
  },
  {
    id: "pasas",
    nombre: "Pasas",
    aliases: ["pasas", "pasa", "uvas pasas", "uva pasa"],
    categorias: ["Frutas"],
    emoji: "🍇",
    rating: "B",
    kcal: 299, carbs: 79.2, azucares: 59.2, proteinas: 3.1, grasas: 0.5, grasasSat: 0.1, fibra: 3.7, sodio: 11,
    motivo: "Las pasas son uva deshidratada: conservan polifenoles, fibra y potasio [1][2], pero al quitar el agua concentran el azúcar (unos 59 g por 100 g) y tienen unas cuatro veces las calorías de la uva. Por eso las calificamos B, igual que los dátiles y los higos secos: en pequeñas raciones (una cucharada, 15-20 g) o dentro de una receta, no a puñados.",
    estudios: [
      {
        "pmid": "31878160",
        "titulo": "Is Eating Raisins Healthy?",
        "revista": "Nutrients",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31878160/"
      },
      {
        "pmid": "20851304",
        "titulo": "Polyphenol content and health benefits of raisins.",
        "revista": "Nutrition research (New York, N.Y.)",
        "anio": "2010",
        "url": "https://pubmed.ncbi.nlm.nih.gov/20851304/"
      }
    ],
    sustitutos: []
  },
  {
    id: "castanas",
    nombre: "Castañas",
    aliases: ["castañas", "castaña", "castañas asadas", "castanas", "castana"],
    categorias: ["Frutos Secos"],
    emoji: "🌰",
    rating: "A",
    kcal: 245, carbs: 53, azucares: 10.6, proteinas: 3.2, grasas: 2.2, grasasSat: 0.4, fibra: 5.1, sodio: 27,
    motivo: "A diferencia de otros frutos secos, la castaña es baja en grasa (solo 2 g por 100 g) y rica en carbohidratos complejos, con 5 g de fibra, potasio y vitamina C; sus polifenoles se estudian por su efecto antioxidante [1][2]. Mejor asadas o cocidas y sin azúcar: las castañas glaseadas o en almíbar son otra cosa.",
    estudios: [
      {
        "pmid": "20564434",
        "titulo": "Composition of European chestnut (Castanea sativa Mill.) and association with health effects: fresh and processed products.",
        "revista": "Journal of the science of food and agriculture",
        "anio": "2010",
        "url": "https://pubmed.ncbi.nlm.nih.gov/20564434/"
      },
      {
        "pmid": "36553794",
        "titulo": "Sweet Chestnut (Castanea sativa Mill.) Nutritional and Phenolic Composition Interactions with Chestnut Flavor Physiology.",
        "revista": "Foods (Basel, Switzerland)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36553794/"
      }
    ],
    sustitutos: []
  },
  {
    id: "macadamia",
    nombre: "Nueces de macadamia",
    aliases: ["macadamia", "nueces de macadamia", "nuez de macadamia"],
    categorias: ["Frutos Secos"],
    emoji: "🥜",
    rating: "B",
    kcal: 718, carbs: 13.8, azucares: 4.6, proteinas: 7.9, grasas: 75.8, grasasSat: 12.1, fibra: 8.6, sodio: 5,
    motivo: "La macadamia es el fruto seco más rico en grasa monoinsaturada: un ensayo en hombres con colesterol alto observó una reducción del colesterol total y del LDL al incluirla en la dieta [1], y el consumo de frutos secos en general se asocia con menor mortalidad [2]. La calificamos B y no A por su grasa saturada: con unos 12 g por 100 g lleva bastante más que la mayoría de frutos secos. En una ración habitual de 20-30 g son unos 3 g, así que encaja bien en una dieta variada.",
    estudios: [
      {
        "pmid": "12672919",
        "titulo": "Macadamia nut consumption lowers plasma total and LDL cholesterol levels in hypercholesterolemic men.",
        "revista": "The Journal of nutrition",
        "anio": "2003",
        "url": "https://pubmed.ncbi.nlm.nih.gov/12672919/"
      },
      {
        "pmid": "28875220",
        "titulo": "Nut consumption in relation to all-cause and cause-specific mortality: a meta-analysis 18 prospective studies.",
        "revista": "Food & function",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28875220/"
      }
    ],
    sustitutos: []
  },
  {
    id: "leche_semidesnatada",
    nombre: "Leche semidesnatada",
    aliases: ["leche semidesnatada", "leche semi", "leche semidesnatada sin lactosa"],
    categorias: ["Lácteos"],
    emoji: "🥛",
    rating: "B",
    kcal: 46, carbs: 4.8, azucares: 4.8, proteinas: 3.4, grasas: 1.6, grasasSat: 1, fibra: 0, sodio: 44,
    motivo: "Aporta proteína, calcio y vitaminas del grupo B con 1,6 g de grasa por 100 ml, la mitad que la entera. La revisión más reciente de expertos concluye que el consumo de leche, yogur y queso, sea cual sea su contenido graso, se asocia de forma neutra con el riesgo cardiovascular [1], y los metaanálisis de cohortes no ven más riesgo de obesidad, hipertensión ni diabetes tipo 2 con un consumo habitual de lácteos [2]. La calificamos B: un punto intermedio entre la desnatada (A) y la entera (C).",
    estudios: [
      {
        "pmid": "40088974",
        "titulo": "Regular-fat and low-fat dairy foods and cardiovascular diseases: perspectives for future dietary recommendations.",
        "revista": "The American journal of clinical nutrition",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40088974/"
      },
      {
        "pmid": "36047956",
        "titulo": "Consumption of Dairy Products and the Risk of Overweight or Obesity, Hypertension, and Type 2 Diabetes Mellitus: A Dose-Response Meta-Analysis and Systematic Review of Cohort Studies.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36047956/"
      }
    ],
    sustitutos: []
  },
  {
    id: "queso_manchego",
    nombre: "Queso manchego",
    aliases: ["queso manchego", "manchego"],
    categorias: ["Lácteos"],
    emoji: "🧀",
    rating: "C",
    kcal: 392, carbs: 0.5, azucares: 0.5, proteinas: 28, grasas: 31, grasasSat: 19.5, fibra: 0, sodio: 800,
    motivo: "El manchego aporta mucha proteína y calcio y, como el resto de quesos, los metaanálisis de cohortes no encuentran un aumento claro del riesgo cardiovascular con un consumo moderado [1]; además, sustituir queso por otros lácteos cambia poco los lípidos en sangre [2]. Pero el manchego curado es denso en grasa saturada (casi 20 g por 100 g) y en sodio (unos 800 mg). Por eso lo calificamos C: raciones pequeñas, de unos 30 g.",
    estudios: [
      {
        "pmid": "27517544",
        "titulo": "Cheese consumption and risk of cardiovascular disease: a meta-analysis of prospective studies.",
        "revista": "European journal of nutrition",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27517544/"
      },
      {
        "pmid": "37717700",
        "titulo": "Effect of Isoenergetic Substitution of Cheese with Other Dairy Products on Blood Lipid Markers in the Fasted and Postprandial State: An Updated and Extended Systematic Review and Meta-Analysis of Randomized Controlled Trials in Adults.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37717700/"
      }
    ],
    sustitutos: [
      {
        nombre: "Queso fresco batido 0%",
        emoji: "🧀", mejor: true,
        kcal: 60, carbs: 3.5, azucares: 3.5, proteinas: 8, grasas: 0.2, grasasSat: 0.1, fibra: 0, sodio: 300,
        porque: "Mucha menos grasa saturada y sodio, manteniendo un lácteo fresco y proteico."
      }
    ]
  },
  {
    id: "tortitas_arroz",
    nombre: "Tortitas de arroz",
    aliases: ["tortitas de arroz", "tortita de arroz", "galletas de arroz"],
    categorias: ["Cereales", "Snacks"],
    emoji: "🍘",
    rating: "C",
    kcal: 387, carbs: 81.5, azucares: 0.9, proteinas: 8.2, grasas: 2.8, grasasSat: 0.6, fibra: 4.2, sodio: 29,
    motivo: "Las tortitas de arroz inflado son cereal refinado hinchado con aire: casi todo carbohidrato (más de 80 g por 100 g) de absorción rápida y poca saciedad. La calidad de los carbohidratos importa: los cereales integrales se asocian con menor riesgo cardiovascular y de diabetes que los refinados [1], y las dietas de índice glucémico alto, con más riesgo de diabetes tipo 2 y enfermedad cardiovascular [2]. Por eso las calificamos C: ocasionales y acompañadas de proteína o grasa saludable (queso fresco, aguacate). Ojo con las saladas o con chocolate.",
    estudios: [
      {
        "pmid": "30638909",
        "titulo": "Carbohydrate quality and human health: a series of systematic reviews and meta-analyses.",
        "revista": "Lancet (London, England)",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30638909/"
      },
      {
        "pmid": "38272606",
        "titulo": "Association of glycaemic index and glycaemic load with type 2 diabetes, cardiovascular disease, cancer, and all-cause mortality: a meta-analysis of mega cohorts of more than 100 000 participants.",
        "revista": "The lancet. Diabetes & endocrinology",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38272606/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pan integral",
        emoji: "🌾", mejor: true,
        kcal: 250, carbs: 41, azucares: 3, proteinas: 9, grasas: 3.3, grasasSat: 0.6, fibra: 7, sodio: 450,
        porque: "Más fibra y saciedad, con un perfil de carbohidratos de absorción más lenta."
      }
    ]
  },
  {
    id: "tortilla_trigo",
    nombre: "Tortilla de trigo (wrap)",
    aliases: ["tortilla de trigo", "tortillas de trigo", "wrap", "wraps", "tortilla mexicana", "tortilla de fajita"],
    categorias: ["Cereales"],
    emoji: "🌯",
    rating: "C",
    kcal: 310, carbs: 51, azucares: 3.2, proteinas: 8.5, grasas: 7.5, grasasSat: 2.8, fibra: 2.5, sodio: 680,
    motivo: "Las tortillas de trigo (wraps) se hacen con harina refinada y llevan unos 680 mg de sodio y apenas 2,5 g de fibra por 100 g. Los cereales refinados no aportan la protección frente a la diabetes tipo 2 y la enfermedad cardiovascular que sí se asocia a los integrales [1][2]. Por eso las calificamos C: sirven para montar platos con mucha verdura y proteína, mejor en versión integral y con una sola por ración.",
    estudios: [
      {
        "pmid": "30638909",
        "titulo": "Carbohydrate quality and human health: a series of systematic reviews and meta-analyses.",
        "revista": "Lancet (London, England)",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30638909/"
      },
      {
        "pmid": "28397016",
        "titulo": "Food groups and risk of type 2 diabetes mellitus: a systematic review and meta-analysis of prospective studies.",
        "revista": "European journal of epidemiology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28397016/"
      }
    ],
    sustitutos: [
      {
        nombre: "Tortilla de maíz",
        emoji: "🌽", mejor: true,
        kcal: 218, carbs: 44.6, azucares: 0.9, proteinas: 5.7, grasas: 2.9, grasasSat: 0.4, fibra: 6.4, sodio: 15,
        porque: "Menos calorías por unidad, más fibra relativa y sin gluten, para los mismos rellenos."
      }
    ]
  },
  {
    id: "cacao_soluble",
    nombre: "Cacao soluble azucarado",
    aliases: ["cacao soluble", "colacao", "cola cao", "cacao en polvo azucarado", "batido de cacao en polvo"],
    categorias: ["Dulces", "Bebidas"],
    emoji: "🍫",
    rating: "D",
    kcal: 380, carbs: 78, azucares: 72, proteinas: 5.5, grasas: 3.5, grasasSat: 2, fibra: 6, sodio: 100,
    motivo: "El cacao soluble de desayuno es sobre todo azúcar: más del 70 % de su peso, con apenas 5-6 g de proteína por 100 g. Las revisiones sobre el azúcar libre lo asocian con peores resultados cardiometabólicos y dentales [1], y en la infancia, su principal consumidor, se recomienda limitarlo [2]. Por eso lo calificamos D. Mejor cacao puro sin azúcar con leche, endulzado con un poco de fruta si hace falta.",
    estudios: [
      {
        "pmid": "37019448",
        "titulo": "Dietary sugar consumption and health: umbrella review.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37019448/"
      },
      {
        "pmid": "28922262",
        "titulo": "Sugar in Infants, Children and Adolescents: A Position Paper of the European Society for Paediatric Gastroenterology, Hepatology and Nutrition Committee on Nutrition.",
        "revista": "Journal of pediatric gastroenterology and nutrition",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28922262/"
      }
    ],
    sustitutos: [
      {
        nombre: "Cacao puro en polvo",
        emoji: "🍫", mejor: true,
        kcal: 228, carbs: 58, azucares: 1.8, proteinas: 19.6, grasas: 13.7, grasasSat: 8.1, fibra: 33, sodio: 21,
        porque: "Todo el sabor a cacao y la fibra, sin el 70 % de azúcar del cacao soluble."
      }
    ]
  },
  {
    id: "bolleria_industrial",
    nombre: "Bollería industrial",
    aliases: ["bollería industrial", "bolleria industrial", "bollería", "bolleria", "magdalenas", "magdalena", "donuts", "donut", "bollos"],
    categorias: ["Dulces"],
    emoji: "🧁",
    rating: "E",
    kcal: 430, carbs: 52, azucares: 27, proteinas: 6, grasas: 22, grasasSat: 9, fibra: 1.2, sodio: 350,
    motivo: "Magdalenas, donuts y bollos industriales son ultraprocesados: harina refinada, azúcar (unos 27 g por 100 g), grasas refinadas (a menudo aceite de palma, hasta 9 g de saturada) y aditivos. Los metaanálisis asocian un mayor consumo de ultraprocesados con más riesgo de mortalidad y de enfermedades cardiometabólicas [1][2]. Por eso la calificamos E, igual que el croissant: mejor ocasional, y si se come, que sea un capricho y no un hábito.",
    estudios: [
      {
        "pmid": "38418082",
        "titulo": "Ultra-processed food exposure and adverse health outcomes: umbrella review of epidemiological meta-analyses.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38418082/"
      },
      {
        "pmid": "38688162",
        "titulo": "Ultra-processed foods and human health: An umbrella review and updated meta-analyses of observational evidence.",
        "revista": "Clinical nutrition (Edinburgh, Scotland)",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38688162/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pan integral",
        emoji: "🌾", mejor: true,
        kcal: 250, carbs: 41, azucares: 3, proteinas: 9, grasas: 3.3, grasasSat: 0.6, fibra: 7, sodio: 450,
        porque: "Con aceite y tomate o un poco de fruta: más fibra y mucho menos azúcar y grasa saturada."
      }
    ]
  },
  {
    id: "turron_duro",
    nombre: "Turrón duro",
    aliases: ["turrón", "turron", "turrón duro", "turron duro", "turrón de alicante", "turron de alicante", "turrones"],
    categorias: ["Dulces"],
    emoji: "🍬",
    rating: "D",
    kcal: 490, carbs: 48, azucares: 44, proteinas: 12, grasas: 27, grasasSat: 2.8, fibra: 5, sodio: 10,
    motivo: "El turrón duro es sobre todo azúcar y almendra: unos 44 g de azúcar por 100 g. La almendra aporta grasa insaturada, fibra y proteína, y su consumo se asocia con beneficios cardiovasculares [1], pero el azúcar libre, con efectos adversos descritos sobre varias variables metabólicas [2], pesa más en una porción dulce. Por eso lo calificamos D: un capricho navideño de una o dos onzas, no un snack habitual.",
    estudios: [
      {
        "pmid": "38931317",
        "titulo": "The Effects of Almond Consumption on Cardiovascular Health and Gut Microbiome: A Comprehensive Review.",
        "revista": "Nutrients",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38931317/"
      },
      {
        "pmid": "37019448",
        "titulo": "Dietary sugar consumption and health: umbrella review.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37019448/"
      }
    ],
    sustitutos: [
      {
        nombre: "Almendras",
        emoji: "🌰", mejor: true,
        kcal: 579, carbs: 21.55, azucares: 4.35, proteinas: 21.22, grasas: 49.93, grasasSat: 3.8, fibra: 12.5, sodio: 1,
        porque: "Todo el beneficio del fruto seco (fibra, grasa insaturada, vitamina E) sin el azúcar."
      }
    ]
  },
  {
    id: "perejil",
    nombre: "Perejil",
    aliases: ["perejil", "perejil fresco"],
    categorias: ["Condimentos y Aditivos"],
    emoji: "🌿",
    rating: "A",
    kcal: 36, carbs: 6.3, azucares: 0.9, proteinas: 3, grasas: 0.8, grasasSat: 0.1, fibra: 3.3, sodio: 56,
    motivo: "El perejil fresco es una hierba muy concentrada en nutrientes: vitamina K, vitamina C, folato y flavonoides como la apigenina [1]. En el plato se usan solo unos gramos, así que su aporte es modesto, pero suma sabor sin sal. Los estudios (en su mayoría en animales y células) describen efectos antioxidantes y protectores del hígado y el riñón, sin evidencia clínica sólida aún [1][2]. Por su vitamina K, quien toma anticoagulantes del tipo acenocumarol debe mantener un consumo estable.",
    estudios: [
      {
        "pmid": "38189231",
        "titulo": "Petroselinum crispum (Mill.) Fuss (Parsley): An Updated Review of the Traditional Uses, Phytochemistry, and Pharmacology.",
        "revista": "Journal of agricultural and food chemistry",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38189231/"
      },
      {
        "pmid": "39735703",
        "titulo": "Renal health benefits and therapeutic effects of parsley (Petroselinum crispum): a review.",
        "revista": "Frontiers in medicine",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39735703/"
      }
    ],
    sustitutos: []
  },
  {
    id: "vino_blanco",
    nombre: "Vino blanco",
    aliases: ["vino blanco", "vino blanco seco"],
    categorias: ["Bebidas"],
    emoji: "🥂",
    rating: "E",
    kcal: 82, carbs: 2.6, azucares: 1, proteinas: 0.1, grasas: 0, grasasSat: 0, fibra: 0, sodio: 5,
    motivo: "Como el vino tinto, el blanco no aporta nada que compense el alcohol. El alcohol es un carcinógeno para las personas (grupo 1 de la IARC) [3]: causa cáncer de boca, faringe, laringe, esófago, hígado, colon y recto y mama, y el riesgo aumenta con la cantidad [4]. El mayor metaanálisis de mortalidad (107 estudios, 4,8 millones de personas) no encontró ningún beneficio en consumos bajos, y el riesgo de morir subió un 19 % con 45-64 g de alcohol al día y un 35 % con 65 g o más [1]. El análisis global más amplio concluye que el nivel de consumo que minimiza el riesgo para la salud es cero [2]. Por eso lo calificamos E: evidentemente, lo recomendable es 0 g de alcohol al día, y cualquier otra cifra es peligrosa.",
    estudios: [
      {
        "pmid": "37000449",
        "titulo": "Association Between Daily Alcohol Intake and Risk of All-Cause Mortality: A Systematic Review and Meta-analyses.",
        "revista": "JAMA network open",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37000449/"
      },
      {
        "pmid": "30146330",
        "titulo": "Alcohol use and burden for 195 countries and territories, 1990-2016: a systematic analysis for the Global Burden of Disease Study 2016.",
        "revista": "Lancet (London, England)",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30146330/"
      },
      {
        "pmid": "27353523",
        "titulo": "Carcinogenic compounds in alcoholic beverages: an update.",
        "revista": "Archives of toxicology",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27353523/"
      },
      {
        "pmid": "25422909",
        "titulo": "Alcohol consumption and site-specific cancer risk: a comprehensive dose-response meta-analysis.",
        "revista": "British journal of cancer",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25422909/"
      }
    ],
    sustitutos: [
      {
        nombre: "Agua con gas y limón",
        emoji: "💧", mejor: true,
        kcal: 0, carbs: 0, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 5,
        porque: "Cero calorías y sin alcohol; con gas, limón y hielo cumple el mismo papel en la mesa."
      }
    ]
  },
  {
    id: "ia_nispero",
    nombre: "Níspero",
    aliases: ["níspero", "nispero", "nísperos", "nisperos", "níspero japonés", "nispero japones"],
    categorias: ["Frutas"],
    emoji: "🟠",
    rating: "A",
    kcal: 47, carbs: 12.1, azucares: 8.3, proteinas: 0.4, grasas: 0.2, grasasSat: 0.04, fibra: 1.7, sodio: 1,
    motivo: "El níspero es una fruta ligera (47 kcal por 100 g) con fibra, vitamina C, potasio y vitamina A en forma de carotenoides. Su fruto contiene polifenoles y ácidos fenólicos con capacidad antioxidante [2], y en ratones alimentados con una dieta rica en grasa y azúcar mejoró el metabolismo de los lípidos y la esteatosis hepática [1], igual que un extracto polifenólico de su piel [3]: son estudios con animales, que no demuestran el mismo efecto en personas. Como el resto de la fruta entera, su consumo se asocia con menor riesgo cardiovascular y de mortalidad [4]. Se come con piel fina y sin el hueso.",
    estudios: [
      {
        "pmid": "39371510",
        "titulo": "Nutritional Composition and Effect of Loquat Fruit (Eriobotrya japonica L. var. Navela) on Lipid Metabolism and Liver Steatosis in High-Fat High-Sucrose Diet-Fed Mice.",
        "revista": "Preventive nutrition and food science",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39371510/"
      },
      {
        "pmid": "38203258",
        "titulo": "Dynamic Changes of Phenolic Composition, Antioxidant Capacity, and Gene Expression in 'Snow White' Loquat (Eriobotrya japonica Lindl.) Fruit throughout Development and Ripening.",
        "revista": "International journal of molecular sciences",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38203258/"
      },
      {
        "pmid": "37498560",
        "titulo": "Polyphenol-rich extract from loquat fruit peel prevents hyperlipidemia and hepato-nephrotoxicity in mice: in vivo study and in silico prediction of possible mechanisms involving identified polyphenols and/or their circulating metabolites.",
        "revista": "Food & function",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37498560/"
      },
      {
        "pmid": "28338764",
        "titulo": "Fruit and vegetable intake and the risk of cardiovascular disease, total cancer and all-cause mortality-a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "International journal of epidemiology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28338764/"
      }
    ],
    sustitutos: []
  },
  {
    id: "boquerones",
    nombre: "Boquerones (frescos)",
    aliases: ["boquerones", "boquerón", "boqueron", "boquerones frescos"],
    categorias: ["Proteínas"],
    emoji: "🐟",
    rating: "B",
    kcal: 131, carbs: 0, azucares: 0, proteinas: 20.4, grasas: 4.8, grasasSat: 1.3, fibra: 0, sodio: 104,
    motivo: "Los boquerones son un pescado azul pequeño: unos 20 g de proteína por 100 g, con ácidos grasos omega-3, calcio y vitamina D, sobre todo si se comen enteros. El consumo de pescado, graso o magro, se asocia con menor riesgo cardiovascular y de mortalidad [1]. Los calificamos B y no A porque aportan colesterol dietético (en torno a 60 mg por 100 g) [2]. Mejor al horno o a la plancha que fritos y rebozados.",
    estudios: [
      {
        "pmid": "35108375",
        "titulo": "Relations between the Consumption of Fatty or Lean Fish and Risk of Cardiovascular Disease and All-Cause Mortality: A Systematic Review and Meta-Analysis.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35108375/"
      },
      {
        "pmid": "31838890",
        "titulo": "Dietary Cholesterol and Cardiovascular Risk: A Science Advisory From the American Heart Association.",
        "revista": "Circulation",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31838890/"
      }
    ],
    sustitutos: []
  },
  {
    id: "langostinos",
    nombre: "Langostinos",
    aliases: ["langostinos", "langostino", "langostinos cocidos"],
    categorias: ["Proteínas"],
    emoji: "🦐",
    rating: "B",
    kcal: 92, carbs: 0.3, azucares: 0, proteinas: 19, grasas: 1.3, grasasSat: 0.2, fibra: 0, sodio: 150,
    motivo: "Los langostinos son proteína muy magra (unos 19 g por 100 g con poco más de 1 g de grasa) y fuente de yodo, selenio y zinc, propios del marisco [1]. Los calificamos B y no A porque los crustáceos son de los mariscos con más colesterol (en torno a 150 mg por 100 g) [2] y llevan bastante sodio de forma natural. A la plancha o cocidos, mejor que rebozados o en salsas.",
    estudios: [
      {
        "pmid": "33527847",
        "titulo": "Shellfish consumption and health: A comprehensive review of human studies and recommendations for enhanced public policy.",
        "revista": "Critical reviews in food science and nutrition",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33527847/"
      },
      {
        "pmid": "31838890",
        "titulo": "Dietary Cholesterol and Cardiovascular Risk: A Science Advisory From the American Heart Association.",
        "revista": "Circulation",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31838890/"
      }
    ],
    sustitutos: []
  },
  {
    id: "mero",
    nombre: "Mero",
    aliases: ["mero", "filetes de mero", "mero a la plancha"],
    categorias: ["Proteínas"],
    emoji: "🐟",
    rating: "B",
    kcal: 92, carbs: 0, azucares: 0, proteinas: 19.4, grasas: 1, grasasSat: 0.3, fibra: 0, sodio: 53,
    motivo: "El mero es un pescado blanco muy magro: unos 19 g de proteína con solo 1 g de grasa por 100 g, y firme y de sabor suave. Los pescados magros se han asociado con mejoras en los lípidos de la sangre [1] y el consumo de pescado en general, con menor riesgo cardiovascular y de mortalidad [2]. Lo calificamos B y no A por el colesterol dietético del pescado (en torno a 40-50 mg por 100 g) [3].",
    estudios: [
      {
        "pmid": "33942085",
        "titulo": "Lipid-modifying effects of lean fish and fish-derived protein consumption in humans: a systematic review and meta-analysis of randomized controlled trials.",
        "revista": "Nutrition reviews",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33942085/"
      },
      {
        "pmid": "35108375",
        "titulo": "Relations between the Consumption of Fatty or Lean Fish and Risk of Cardiovascular Disease and All-Cause Mortality: A Systematic Review and Meta-Analysis.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35108375/"
      },
      {
        "pmid": "31838890",
        "titulo": "Dietary Cholesterol and Cardiovascular Risk: A Science Advisory From the American Heart Association.",
        "revista": "Circulation",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31838890/"
      }
    ],
    sustitutos: []
  },
  {
    id: "pez_espada",
    nombre: "Pez espada",
    aliases: ["pez espada", "emperador", "pez espada a la plancha"],
    categorias: ["Proteínas"],
    emoji: "🐟",
    rating: "C",
    kcal: 144, carbs: 0, azucares: 0, proteinas: 19.8, grasas: 6.7, grasasSat: 1.7, fibra: 0, sodio: 90,
    motivo: "El pez espada es un pescado azul con unos 20 g de proteína por 100 g, omega-3 y vitamina D. Pero, como otros peces depredadores grandes, acumula metilmercurio: las revisiones sitúan a los peces pelágicos grandes entre los de mayor contenido en mercurio [1], y se ha seguido la exposición en adolescentes españoles [2]. El equilibrio entre el beneficio de sus omega-3 y el riesgo depende de la especie y de la cantidad [3]. Por eso lo calificamos C: ocasional, y las autoridades sanitarias recomiendan evitarlo en embarazo, lactancia y niños pequeños.",
    estudios: [
      {
        "pmid": "36509349",
        "titulo": "Mercury in oceanic upper trophic level sharks and bony fishes - A systematic review.",
        "revista": "Environmental pollution (Barking, Essex : 1987)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36509349/"
      },
      {
        "pmid": "37211180",
        "titulo": "Exposure to mercury among Spanish adolescents: Eleven years of follow-up.",
        "revista": "Environmental research",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37211180/"
      },
      {
        "pmid": "17913692",
        "titulo": "Contaminants in fish: risk-benefit considerations.",
        "revista": "Arhiv za higijenu rada i toksikologiju",
        "anio": "2007",
        "url": "https://pubmed.ncbi.nlm.nih.gov/17913692/"
      }
    ],
    sustitutos: []
  },
  {
    id: "morcilla",
    nombre: "Morcilla",
    aliases: ["morcilla", "morcilla de burgos", "morcilla de cebolla", "morcilla de arroz"],
    categorias: ["Cárnicos"],
    emoji: "🥩",
    rating: "E",
    kcal: 300, carbs: 6, azucares: 1, proteinas: 14, grasas: 23, grasasSat: 8.5, fibra: 0.5, sodio: 780,
    motivo: "La morcilla aporta proteína y hierro hemo, pero es un embutido: grasa saturada elevada (unos 8-9 g por 100 g) y cerca de 800 mg de sodio. La IARC (OMS) clasifica la carne procesada como carcinógena para las personas (grupo 1): hay evidencia suficiente de que causa cáncer colorrectal [1]. En los metaanálisis, un consumo alto se asocia con un 18 % más de cáncer colorrectal, un 21 % más de colon, un 22 % más de recto y un 12 % más de pulmón [2]. El riesgo aumenta con la cantidad y no se conoce un nivel de consumo sin riesgo. Por eso la calificamos E: lo recomendable es no incluirla en la alimentación habitual.",
    estudios: [
      {
        "pmid": "26514947",
        "titulo": "Carcinogenicity of consumption of red and processed meat.",
        "revista": "The Lancet. Oncology",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26514947/"
      },
      {
        "pmid": "34455534",
        "titulo": "Consumption of red meat and processed meat and cancer incidence: a systematic review and meta-analysis of prospective studies.",
        "revista": "European journal of epidemiology",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34455534/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pechuga de pollo",
        emoji: "🍗", mejor: true,
        kcal: 165, carbs: 0, azucares: 0, proteinas: 31, grasas: 3.6, grasasSat: 1, fibra: 0, sodio: 74,
        porque: "Carne blanca magra, fresca y sin curar: sin el sodio ni los aditivos del embutido."
      }
    ]
  },
  {
    id: "jamon_iberico",
    nombre: "Jamón ibérico",
    aliases: ["jamón ibérico", "jamon iberico", "jamón de bellota", "jamon de bellota", "paleta ibérica", "paleta iberica"],
    categorias: ["Cárnicos", "Proteínas"],
    emoji: "🍖",
    rating: "E",
    kcal: 375, carbs: 0, azucares: 0, proteinas: 30, grasas: 28, grasasSat: 10, fibra: 0, sodio: 1900,
    motivo: "El jamón ibérico tiene una grasa rica en ácido oleico y el curado genera péptidos con actividad biológica descrita [1], pero sigue siendo una carne procesada curada: unos 1.900 mg de sodio por 100 g y 10 g de grasa saturada. La IARC (OMS) clasifica la carne procesada como carcinógena para las personas (grupo 1): hay evidencia suficiente de que causa cáncer colorrectal [2]. En los metaanálisis, un consumo alto se asocia con un 18 % más de cáncer colorrectal, un 21 % más de colon, un 22 % más de recto y un 12 % más de pulmón [3]. El riesgo aumenta con la cantidad y no se conoce un nivel de consumo sin riesgo. Por eso lo calificamos E, igual que el jamón serrano: que sea el mejor jamón no cambia que sea carne procesada, y lo recomendable es no incluirlo en la alimentación habitual.",
    estudios: [
      {
        "pmid": "40867906",
        "titulo": "Bioactivities Derived from Dry-Cured Ham Peptides: A Review.",
        "revista": "Antioxidants (Basel, Switzerland)",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40867906/"
      },
      {
        "pmid": "26514947",
        "titulo": "Carcinogenicity of consumption of red and processed meat.",
        "revista": "The Lancet. Oncology",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26514947/"
      },
      {
        "pmid": "34455534",
        "titulo": "Consumption of red meat and processed meat and cancer incidence: a systematic review and meta-analysis of prospective studies.",
        "revista": "European journal of epidemiology",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34455534/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pechuga de pollo",
        emoji: "🍗", mejor: true,
        kcal: 165, carbs: 0, azucares: 0, proteinas: 31, grasas: 3.6, grasasSat: 1, fibra: 0, sodio: 74,
        porque: "Carne blanca magra, fresca y sin curar: sin el sodio ni los nitritos del jamón curado."
      }
    ]
  },
  {
    id: "canonigos",
    nombre: "Canónigos",
    aliases: ["canónigos", "canonigos", "canónigo", "canonigo"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🥬",
    rating: "A",
    kcal: 21, carbs: 3.6, azucares: 0.8, proteinas: 2, grasas: 0.4, grasasSat: 0.1, fibra: 1.8, sodio: 4,
    motivo: "Los canónigos son una hoja tierna de sabor suave con solo 21 kcal por 100 g, fibra, vitamina C, folato y carotenoides como la luteína. Las verduras de hoja verde se asocian con menor riesgo cardiovascular y con otros beneficios para la salud [1], y el consumo de hortalizas en general con menor riesgo de mortalidad [2]. Se comen crudos, sin cocinar, y combinan bien con frutas, frutos secos y queso fresco.",
    estudios: [
      {
        "pmid": "34034049",
        "titulo": "Green leafy vegetable and lutein intake and multiple health outcomes.",
        "revista": "Food chemistry",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34034049/"
      },
      {
        "pmid": "28338764",
        "titulo": "Fruit and vegetable intake and the risk of cardiovascular disease, total cancer and all-cause mortality-a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "International journal of epidemiology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28338764/"
      }
    ],
    sustitutos: []
  },
  {
    id: "nabo",
    nombre: "Nabo",
    aliases: ["nabo", "nabos", "nabo cocido"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🟣",
    rating: "A",
    kcal: 28, carbs: 6.4, azucares: 3.8, proteinas: 0.9, grasas: 0.1, grasasSat: 0, fibra: 1.8, sodio: 67,
    motivo: "El nabo es una crucífera con solo 28 kcal por 100 g, fibra, vitamina C y glucosinolatos, compuestos que las revisiones han estudiado por su actividad antioxidante [1]. Las verduras se asocian con menor riesgo cardiovascular y de mortalidad [2]. Cocido en caldos y potajes, asado o en láminas finas crudo, aporta volumen y saciedad con muy pocas calorías.",
    estudios: [
      {
        "pmid": "30561035",
        "titulo": "Phytochemical and Health-Beneficial Progress of Turnip (Brassica rapa).",
        "revista": "Journal of food science",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30561035/"
      },
      {
        "pmid": "28338764",
        "titulo": "Fruit and vegetable intake and the risk of cardiovascular disease, total cancer and all-cause mortality-a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "International journal of epidemiology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28338764/"
      }
    ],
    sustitutos: []
  },
  {
    id: "calcots",
    nombre: "Calçots",
    aliases: ["calçots", "calcots", "calçot", "calcot", "cebolleta", "cebolla tierna", "cebolletas"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🌱",
    rating: "A",
    kcal: 32, carbs: 7.3, azucares: 2.3, proteinas: 1.8, grasas: 0.2, grasasSat: 0, fibra: 2.6, sodio: 16,
    motivo: "Los calçots son una cebolla tierna de la familia de los puerros y las cebollas, con unos 32 kcal por 100 g, fibra y vitamina C. Las verduras del género Allium contienen compuestos azufrados y flavonoides estudiados por sus efectos antioxidantes [1], y las verduras en general se asocian con mejor salud cardiovascular [2]. Asados a la brasa o al horno, sin la salsa pesada, son un plato de temporada muy ligero.",
    estudios: [
      {
        "pmid": "34420186",
        "titulo": "Chemical constituents and medicinal properties of Allium species.",
        "revista": "Molecular and cellular biochemistry",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34420186/"
      },
      {
        "pmid": "29751617",
        "titulo": "Cardiovascular Health Benefits of Specific Vegetable Types: A Narrative Review.",
        "revista": "Nutrients",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29751617/"
      }
    ],
    sustitutos: []
  },
  {
    id: "guayaba",
    nombre: "Guayaba",
    aliases: ["guayaba", "guayabas"],
    categorias: ["Frutas"],
    emoji: "🍈",
    rating: "A",
    kcal: 68, carbs: 14.3, azucares: 8.9, proteinas: 2.6, grasas: 1, grasasSat: 0.3, fibra: 5.4, sodio: 2,
    motivo: "La guayaba destaca por su vitamina C (en torno a 230 mg por 100 g, mucho más que la naranja) y por su fibra: más de 5 g por 100 g, en buena parte en las semillas comestibles. La mayoría de los estudios sobre sus compuestos bioactivos son experimentales y se centran en las hojas y los extractos [1], así que sus efectos terapéuticos no están demostrados en personas; como el resto de la fruta entera, su consumo se asocia con menor riesgo cardiovascular y de mortalidad [2].",
    estudios: [
      {
        "pmid": "28989253",
        "titulo": "Psidium guajava: A Single Plant for Multiple Health Problems of Rural Indian Population.",
        "revista": "Pharmacognosy reviews",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28989253/"
      },
      {
        "pmid": "28338764",
        "titulo": "Fruit and vegetable intake and the risk of cardiovascular disease, total cancer and all-cause mortality-a systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "International journal of epidemiology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28338764/"
      }
    ],
    sustitutos: []
  },
  {
    id: "judias_pintas",
    nombre: "Judías pintas (cocidas)",
    aliases: ["judías pintas", "judias pintas", "judías pintas cocidas", "frijoles pintos", "frijoles"],
    categorias: ["Proteína vegetal"],
    emoji: "🫘",
    rating: "A",
    kcal: 143, carbs: 26.2, azucares: 0.3, proteinas: 9, grasas: 0.7, grasasSat: 0.1, fibra: 9, sodio: 1,
    motivo: "Las judías pintas cocidas aportan 9 g de proteína vegetal y 9 g de fibra por 100 g con casi nada de grasa, además de hierro, folato y potasio. Las revisiones sobre legumbres como las judías asocian su consumo con mejor salud cardiometabólica [1][2]. Remojadas y bien cocidas se digieren mejor; en conserva, conviene aclararlas para quitarles parte de la sal.",
    estudios: [
      {
        "pmid": "33562498",
        "titulo": "Health Benefits of Plant-Based Nutrition: Focus on Beans in Cardiometabolic Diseases.",
        "revista": "Nutrients",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33562498/"
      },
      {
        "pmid": "36988580",
        "titulo": "Health benefits of legume seeds.",
        "revista": "Journal of the science of food and agriculture",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36988580/"
      }
    ],
    sustitutos: []
  },
  {
    id: "espelta",
    nombre: "Espelta (cocida)",
    aliases: ["espelta", "espelta cocida", "granos de espelta", "espelta integral"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "A",
    kcal: 127, carbs: 26.4, azucares: 0.5, proteinas: 5.5, grasas: 0.8, grasasSat: 0.1, fibra: 3.9, sodio: 8,
    motivo: "La espelta es un trigo antiguo que, en grano integral, aporta algo más de proteína y fibra que el trigo común, con minerales como magnesio, hierro y zinc; sus compuestos bioactivos se estudian por su posible papel en el control de la glucosa [1]. Los cereales integrales se asocian con menor riesgo cardiovascular, de cáncer y de mortalidad [2]. Contiene gluten, así que no es apta para personas celíacas, y la harina refinada de espelta pierde buena parte de estas ventajas.",
    estudios: [
      {
        "pmid": "29068605",
        "titulo": "The potential role of selected bioactive compounds from spelt and common wheat in glycemic control.",
        "revista": "Advances in clinical and experimental medicine : official organ Wroclaw Medical University",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29068605/"
      },
      {
        "pmid": "27301975",
        "titulo": "Whole grain consumption and risk of cardiovascular disease, cancer, and all cause and cause specific mortality: systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27301975/"
      }
    ],
    sustitutos: []
  },
  {
    id: "queso_azul",
    nombre: "Queso azul",
    aliases: ["queso azul", "roquefort", "cabrales", "gorgonzola", "queso azul curado"],
    categorias: ["Lácteos"],
    emoji: "🧀",
    rating: "C",
    kcal: 353, carbs: 2.3, azucares: 0.5, proteinas: 21.4, grasas: 28.7, grasasSat: 18.7, fibra: 0, sodio: 1395,
    motivo: "El queso azul aporta mucha proteína y calcio y, como el resto de quesos, los metaanálisis de cohortes no encuentran un aumento claro del riesgo cardiovascular con un consumo moderado [1]; además, sustituir queso por otros lácteos cambia poco los lípidos en sangre [2]. Pero es de los quesos más salados (cerca de 1.400 mg de sodio por 100 g) y con casi 19 g de grasa saturada. Por eso lo calificamos C: un trocito pequeño, de unos 20-30 g, para dar sabor.",
    estudios: [
      {
        "pmid": "27517544",
        "titulo": "Cheese consumption and risk of cardiovascular disease: a meta-analysis of prospective studies.",
        "revista": "European journal of nutrition",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27517544/"
      },
      {
        "pmid": "37717700",
        "titulo": "Effect of Isoenergetic Substitution of Cheese with Other Dairy Products on Blood Lipid Markers in the Fasted and Postprandial State: An Updated and Extended Systematic Review and Meta-Analysis of Randomized Controlled Trials in Adults.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37717700/"
      }
    ],
    sustitutos: [
      {
        nombre: "Queso fresco batido 0%",
        emoji: "🧀", mejor: true,
        kcal: 60, carbs: 3.5, azucares: 3.5, proteinas: 8, grasas: 0.2, grasasSat: 0.1, fibra: 0, sodio: 300,
        porque: "Mucha menos grasa saturada y sodio, manteniendo un lácteo fresco y proteico."
      }
    ]
  },
  {
    id: "cava",
    nombre: "Cava",
    aliases: ["cava", "champán", "champan", "espumoso", "vino espumoso", "cava brut"],
    categorias: ["Bebidas"],
    emoji: "🥂",
    rating: "E",
    kcal: 68, carbs: 1.1, azucares: 0.6, proteinas: 0.2, grasas: 0, grasasSat: 0, fibra: 0, sodio: 5,
    motivo: "Como cualquier bebida alcohólica, el cava no aporta nada que compense el alcohol. El alcohol es un carcinógeno para las personas (grupo 1 de la IARC) [3]: causa cáncer de boca, faringe, laringe, esófago, hígado, colon y recto y mama, y el riesgo aumenta con la cantidad [4]. El mayor metaanálisis de mortalidad (107 estudios, 4,8 millones de personas) no encontró ningún beneficio en consumos bajos, y el riesgo de morir subió un 19 % con 45-64 g de alcohol al día y un 35 % con 65 g o más [1]. El análisis global más amplio concluye que el nivel de consumo que minimiza el riesgo para la salud es cero [2]. Por eso lo calificamos E: evidentemente, lo recomendable es 0 g de alcohol al día, y cualquier otra cifra es peligrosa.",
    estudios: [
      {
        "pmid": "37000449",
        "titulo": "Association Between Daily Alcohol Intake and Risk of All-Cause Mortality: A Systematic Review and Meta-analyses.",
        "revista": "JAMA network open",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37000449/"
      },
      {
        "pmid": "30146330",
        "titulo": "Alcohol use and burden for 195 countries and territories, 1990-2016: a systematic analysis for the Global Burden of Disease Study 2016.",
        "revista": "Lancet (London, England)",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30146330/"
      },
      {
        "pmid": "27353523",
        "titulo": "Carcinogenic compounds in alcoholic beverages: an update.",
        "revista": "Archives of toxicology",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27353523/"
      },
      {
        "pmid": "25422909",
        "titulo": "Alcohol consumption and site-specific cancer risk: a comprehensive dose-response meta-analysis.",
        "revista": "British journal of cancer",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25422909/"
      }
    ],
    sustitutos: [
      {
        nombre: "Agua con gas y limón",
        emoji: "💧", mejor: true,
        kcal: 0, carbs: 0, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 5,
        porque: "Cero calorías y sin alcohol; con gas, limón y hielo cumple el mismo papel en un brindis."
      }
    ]
  },
  {
    id: "gominolas",
    nombre: "Gominolas",
    aliases: ["gominolas", "gominola", "chuches", "golosinas", "caramelos de goma", "ositos de goma"],
    categorias: ["Dulces"],
    emoji: "🍬",
    rating: "E",
    kcal: 343, carbs: 77, azucares: 47, proteinas: 6.9, grasas: 0.1, grasasSat: 0, fibra: 0, sodio: 30,
    motivo: "Las gominolas son prácticamente azúcar y jarabe de glucosa (unos 47 g de azúcares por 100 g) con gelatina, colorantes y aromas, sin apenas fibra ni micronutrientes. Las revisiones sobre el azúcar libre lo asocian con peores resultados cardiometabólicos y dentales [1], y en la infancia, su principal consumidor, se recomienda limitarlo [2]. Por eso las calificamos E: un capricho muy ocasional, y mejor tras las comidas que entre horas por el efecto sobre los dientes.",
    estudios: [
      {
        "pmid": "37019448",
        "titulo": "Dietary sugar consumption and health: umbrella review.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37019448/"
      },
      {
        "pmid": "28922262",
        "titulo": "Sugar in Infants, Children and Adolescents: A Position Paper of the European Society for Paediatric Gastroenterology, Hepatology and Nutrition Committee on Nutrition.",
        "revista": "Journal of pediatric gastroenterology and nutrition",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28922262/"
      }
    ],
    sustitutos: [
      {
        nombre: "Fresas",
        emoji: "🍓", mejor: true,
        kcal: 32, carbs: 7.7, azucares: 4.9, proteinas: 0.7, grasas: 0.3, grasasSat: 0.02, fibra: 2, sodio: 1,
        porque: "Dulzor natural con fibra, vitamina C y sin azúcar añadido."
      }
    ]
  },
  {
    id: "agua_coco",
    nombre: "Agua de coco",
    aliases: ["agua de coco", "agua de coco natural"],
    categorias: ["Bebidas"],
    emoji: "🥥",
    rating: "B",
    kcal: 19, carbs: 3.7, azucares: 2.6, proteinas: 0.7, grasas: 0.2, grasasSat: 0.2, fibra: 1.1, sodio: 105,
    motivo: "El agua de coco es un líquido ligero con unas 19 kcal por 100 ml, rico en potasio y con algo de sodio. Las revisiones la sitúan como una alternativa natural a las bebidas deportivas para rehidratarse tras un ejercicio moderado [1], con resultados similares a otras bebidas con electrolitos en los ensayos más recientes [2]; pero para el día a día el agua sigue siendo la mejor opción. La calificamos B: elige la natural, sin azúcar añadido, y no la confundas con la leche de coco.",
    estudios: [
      {
        "pmid": "37755860",
        "titulo": "Coconut Water: A Sports Drink Alternative?",
        "revista": "Sports (Basel, Switzerland)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37755860/"
      },
      {
        "pmid": "41359932",
        "titulo": "Rehydration After Exercise-Induced Fluid Losses: Comparing Flavored Water, Coconut Water, and Carbohydrate-Electrolyte Sports Beverage.",
        "revista": "Journal of strength and conditioning research",
        "anio": "2026",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41359932/"
      }
    ],
    sustitutos: []
  },
  {
    id: "pan_pita",
    nombre: "Pan de pita",
    aliases: ["pan de pita", "pita", "pan pita", "pan árabe", "pan arabe", "pan de kebab"],
    categorias: ["Cereales"],
    emoji: "🫓",
    rating: "C",
    kcal: 275, carbs: 55.7, azucares: 1.3, proteinas: 9.1, grasas: 1.2, grasasSat: 0.2, fibra: 2.2, sodio: 536,
    motivo: "El pan de pita blanco es un pan de harina refinada: poca fibra (2 g por 100 g) y unos 540 mg de sodio. La calidad de los carbohidratos importa: los cereales integrales se asocian con menor riesgo cardiovascular y de diabetes que los refinados [1], con un efecto que crece con la cantidad consumida [2]. Por eso lo calificamos C: sirve para rellenar con hummus, verduras y proteína, mejor en versión integral.",
    estudios: [
      {
        "pmid": "30638909",
        "titulo": "Carbohydrate quality and human health: a series of systematic reviews and meta-analyses.",
        "revista": "Lancet (London, England)",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30638909/"
      },
      {
        "pmid": "27301975",
        "titulo": "Whole grain consumption and risk of cardiovascular disease, cancer, and all cause and cause specific mortality: systematic review and dose-response meta-analysis of prospective studies.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27301975/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pan integral",
        emoji: "🌾", mejor: true,
        kcal: 250, carbs: 41, azucares: 3, proteinas: 9, grasas: 3.3, grasasSat: 0.6, fibra: 7, sodio: 450,
        porque: "Más fibra y saciedad, con carbohidratos de absorción más lenta."
      }
    ]
  },
  {
    id: "pan_de_molde",
    nombre: "Pan de molde blanco",
    aliases: ["pan de molde", "pan molde", "pan de molde blanco", "pan bimbo", "pan de sándwich", "pan de sandwich"],
    categorias: ["Cereales"],
    emoji: "🍞",
    rating: "C",
    kcal: 268, carbs: 49, azucares: 4.5, proteinas: 8.5, grasas: 3.5, grasasSat: 0.8, fibra: 2.7, sodio: 490,
    motivo: "El pan de molde blanco es un pan de harina refinada, de los ultraprocesados más habituales (suele llevar azúcar, emulsionantes y conservantes): unos 4,5 g de azúcar, 490 mg de sodio y menos de 3 g de fibra por 100 g. Sustituir cereales refinados por integrales se asocia con menos riesgo: en un gran análisis, quienes más fibra y cereales integrales consumían tenían entre un 15 % y un 30 % menos de mortalidad y de enfermedad cardiovascular, diabetes tipo 2 y cáncer colorrectal [1]; para los refinados, la evidencia es de baja calidad y hay que interpretarla con cautela [2]. Lo calificamos C, igual que el pan blanco: vale para un bocadillo ocasional, mejor integral de verdad (con harina integral como primer ingrediente).",
    estudios: [
      {
        "pmid": "30638909",
        "titulo": "Carbohydrate quality and human health: a series of systematic reviews and meta-analyses.",
        "revista": "Lancet (London, England)",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30638909/"
      },
      {
        "pmid": "36789934",
        "titulo": "Consumption of whole grains and refined grains and associated risk of cardiovascular disease events and all-cause mortality: a systematic review and dose-response meta-analysis of prospective cohort studies.",
        "revista": "The American journal of clinical nutrition",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36789934/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pan integral",
        emoji: "🌾", mejor: true,
        kcal: 250, carbs: 41, azucares: 3, proteinas: 9, grasas: 3.3, grasasSat: 0.6, fibra: 7, sodio: 450,
        porque: "Más fibra y saciedad, con carbohidratos de absorción más lenta."
      }
    ]
  },
  {
    id: "destilados",
    nombre: "Licores y destilados (whisky, ron, ginebra, vodka)",
    aliases: ["whisky", "whiskey", "ron", "ginebra", "vodka", "brandy", "coñac", "tequila", "licor", "destilado", "destilados", "licores"],
    categorias: ["Bebidas"],
    emoji: "🥃",
    rating: "E",
    kcal: 231, carbs: 0, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 1,
    motivo: "Whisky, ron, ginebra, vodka o brandy tienen en torno a un 40 % de alcohol: unas 230 kcal por 100 ml (unas 115 kcal por un chupito de 50 ml) y ningún nutriente. El alcohol es un carcinógeno para las personas (grupo 1 de la IARC) [4]: causa cáncer de boca, faringe, laringe, esófago, hígado, colon y recto y mama, y el riesgo aumenta con la cantidad [5]. El mayor metaanálisis de mortalidad (107 estudios, 4,8 millones de personas) no encontró ningún beneficio en consumos bajos, y el riesgo de morir subió un 19 % con 45-64 g de alcohol al día y un 35 % con 65 g o más [6]. El análisis global más amplio concluye que el nivel de consumo que minimiza el riesgo para la salud es cero [1]. En 599.912 bebedores, a más alcohol, menos años de vida: beber 100-200 g a la semana ya se asoció con unos 6 meses menos de esperanza de vida a los 40 años, y más de 350 g, con 4-5 años menos [2]. En el UK Biobank (340.924 personas), el alcohol de destilados, incluso en consumos bajos o moderados, se asoció con más mortalidad (HR de 1,07 a 1,83 según la causa) [3]. Por eso lo calificamos E: evidentemente, lo recomendable es 0 g de alcohol al día, y cualquier otra cifra es peligrosa.",
    estudios: [
      {
        "pmid": "30146330",
        "titulo": "Alcohol use and burden for 195 countries and territories, 1990-2016: a systematic analysis for the Global Burden of Disease Study 2016.",
        "revista": "Lancet (London, England)",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30146330/"
      },
      {
        "pmid": "29676281",
        "titulo": "Risk thresholds for alcohol consumption: combined analysis of individual-participant data for 599 912 current drinkers in 83 prospective studies.",
        "revista": "Lancet (London, England)",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/29676281/"
      },
      {
        "pmid": "42902373",
        "titulo": "Total and beverage-specific alcohol use at mid-life and all-cause and cause-specific mortality: a prospective cohort study.",
        "revista": "Nutrition journal",
        "anio": "2026",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42902373/"
      },
      {
        "pmid": "27353523",
        "titulo": "Carcinogenic compounds in alcoholic beverages: an update.",
        "revista": "Archives of toxicology",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27353523/"
      },
      {
        "pmid": "25422909",
        "titulo": "Alcohol consumption and site-specific cancer risk: a comprehensive dose-response meta-analysis.",
        "revista": "British journal of cancer",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25422909/"
      },
      {
        "pmid": "37000449",
        "titulo": "Association Between Daily Alcohol Intake and Risk of All-Cause Mortality: A Systematic Review and Meta-analyses.",
        "revista": "JAMA network open",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37000449/"
      }
    ],
    sustitutos: [
      {
        nombre: "Agua con gas y limón",
        emoji: "💧", mejor: true,
        kcal: 0, carbs: 0, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 5,
        porque: "Cero calorías y sin alcohol; con gas, limón y hielo cumple el mismo papel en la copa."
      }
    ]
  },
  {
    id: "sidra",
    nombre: "Sidra",
    aliases: ["sidra", "sidra natural", "sidra asturiana", "sidra espumosa"],
    categorias: ["Bebidas"],
    emoji: "🍎",
    rating: "E",
    kcal: 41, carbs: 2, azucares: 0.8, proteinas: 0.1, grasas: 0, grasasSat: 0, fibra: 0, sodio: 4,
    motivo: "La sidra natural tiene un 5-6 % de alcohol y unas 40 kcal por 100 ml (la espumosa y la dulce suelen llevar más azúcar). Aunque se perciba como una bebida suave, el alcohol es el mismo: en el UK Biobank, el consumo de cerveza o sidra, incluso bajo o moderado, se asoció con más mortalidad que no beber o beber ocasionalmente (HR de 1,07 a 1,83 según la causa) [1]. El alcohol es un carcinógeno para las personas (grupo 1 de la IARC) [3]: causa cáncer de boca, faringe, laringe, esófago, hígado, colon y recto y mama, y el riesgo aumenta con la cantidad [4]. El mayor metaanálisis de mortalidad (107 estudios, 4,8 millones de personas) no encontró ningún beneficio en consumos bajos, y el riesgo de morir subió un 19 % con 45-64 g de alcohol al día y un 35 % con 65 g o más [5]. El análisis global más amplio concluye que el nivel de consumo que minimiza el riesgo para la salud es cero [2]. Por eso la calificamos E: evidentemente, lo recomendable es 0 g de alcohol al día, y cualquier otra cifra es peligrosa.",
    estudios: [
      {
        "pmid": "42902373",
        "titulo": "Total and beverage-specific alcohol use at mid-life and all-cause and cause-specific mortality: a prospective cohort study.",
        "revista": "Nutrition journal",
        "anio": "2026",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42902373/"
      },
      {
        "pmid": "30146330",
        "titulo": "Alcohol use and burden for 195 countries and territories, 1990-2016: a systematic analysis for the Global Burden of Disease Study 2016.",
        "revista": "Lancet (London, England)",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30146330/"
      },
      {
        "pmid": "27353523",
        "titulo": "Carcinogenic compounds in alcoholic beverages: an update.",
        "revista": "Archives of toxicology",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27353523/"
      },
      {
        "pmid": "25422909",
        "titulo": "Alcohol consumption and site-specific cancer risk: a comprehensive dose-response meta-analysis.",
        "revista": "British journal of cancer",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25422909/"
      },
      {
        "pmid": "37000449",
        "titulo": "Association Between Daily Alcohol Intake and Risk of All-Cause Mortality: A Systematic Review and Meta-analyses.",
        "revista": "JAMA network open",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37000449/"
      }
    ],
    sustitutos: [
      {
        nombre: "Agua con gas y limón",
        emoji: "💧", mejor: true,
        kcal: 0, carbs: 0, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 5,
        porque: "Cero calorías y sin alcohol; el burbujeo y el limón mantienen el ritual del escanciado."
      }
    ]
  },
  {
    id: "vermut",
    nombre: "Vermut",
    aliases: ["vermut", "vermú", "vermouth", "vermut rojo", "vermut blanco"],
    categorias: ["Bebidas"],
    emoji: "🍸",
    rating: "E",
    kcal: 150, carbs: 15, azucares: 15, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 10,
    motivo: "El vermut es vino aromatizado y encabezado: tiene un 15-18 % de alcohol y mucho azúcar (el rojo, unos 15 g por 100 ml), con unas 150 kcal por 100 ml. Suma, por tanto, alcohol y azúcar. El alcohol es un carcinógeno para las personas (grupo 1 de la IARC) [3]: causa cáncer de boca, faringe, laringe, esófago, hígado, colon y recto y mama, y el riesgo aumenta con la cantidad [1]. El mayor metaanálisis de mortalidad (107 estudios, 4,8 millones de personas) no encontró ningún beneficio en consumos bajos, y el riesgo de morir subió un 19 % con 45-64 g de alcohol al día y un 35 % con 65 g o más [4]. El análisis global más amplio concluye que el nivel de consumo que minimiza el riesgo para la salud es cero [2]. Por eso lo calificamos E: evidentemente, lo recomendable es 0 g de alcohol al día, y cualquier otra cifra es peligrosa.",
    estudios: [
      {
        "pmid": "25422909",
        "titulo": "Alcohol consumption and site-specific cancer risk: a comprehensive dose-response meta-analysis.",
        "revista": "British journal of cancer",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25422909/"
      },
      {
        "pmid": "30146330",
        "titulo": "Alcohol use and burden for 195 countries and territories, 1990-2016: a systematic analysis for the Global Burden of Disease Study 2016.",
        "revista": "Lancet (London, England)",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30146330/"
      },
      {
        "pmid": "27353523",
        "titulo": "Carcinogenic compounds in alcoholic beverages: an update.",
        "revista": "Archives of toxicology",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27353523/"
      },
      {
        "pmid": "37000449",
        "titulo": "Association Between Daily Alcohol Intake and Risk of All-Cause Mortality: A Systematic Review and Meta-analyses.",
        "revista": "JAMA network open",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37000449/"
      }
    ],
    sustitutos: [
      {
        nombre: "Agua con gas y limón",
        emoji: "💧", mejor: true,
        kcal: 0, carbs: 0, azucares: 0, proteinas: 0, grasas: 0, grasasSat: 0, fibra: 0, sodio: 5,
        porque: "Cero calorías y sin alcohol; con hielo, naranja y gas cumple el mismo papel en el aperitivo."
      }
    ]
  },
  {
    id: "fiambre_pavo",
    nombre: "Fiambre de pavo (lonchas)",
    aliases: ["fiambre de pavo", "pavo en lonchas", "pechuga de pavo en lonchas", "pechuga de pavo cocida", "jamón de pavo", "jamon de pavo", "fiambre de pollo"],
    categorias: ["Cárnicos"],
    emoji: "🦃",
    rating: "E",
    kcal: 100, carbs: 1.5, azucares: 1, proteinas: 17.5, grasas: 2.2, grasasSat: 0.6, fibra: 0, sodio: 950,
    motivo: "El fiambre de pavo parece una opción ligera (unas 100 kcal y 17 g de proteína por 100 g), pero es carne procesada: lleva sal y aditivos y casi 1.000 mg de sodio por 100 g. La IARC (OMS) clasifica la carne procesada como carcinógena para las personas (grupo 1): hay evidencia suficiente de que causa cáncer colorrectal [1]. En los metaanálisis, un mayor consumo se asocia con un 18 % más de riesgo de cáncer colorrectal [2] y, por cada ración diaria, con un 15 % más de mortalidad total y cardiovascular [3]. El riesgo aumenta con la cantidad y no se conoce un nivel de consumo sin riesgo. Por eso lo calificamos E aunque sea de pavo: lo recomendable es no incluirlo en la alimentación habitual.",
    estudios: [
      {
        "pmid": "26514947",
        "titulo": "Carcinogenicity of consumption of red and processed meat.",
        "revista": "The Lancet. Oncology",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26514947/"
      },
      {
        "pmid": "34455534",
        "titulo": "Consumption of red meat and processed meat and cancer incidence: a systematic review and meta-analysis of prospective studies.",
        "revista": "European journal of epidemiology",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34455534/"
      },
      {
        "pmid": "26143683",
        "titulo": "Red and processed meat consumption and mortality: dose-response meta-analysis of prospective cohort studies.",
        "revista": "Public health nutrition",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26143683/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pavo",
        emoji: "🦃", mejor: true,
        kcal: 114, carbs: 0, azucares: 0, proteinas: 24.1, grasas: 1.5, grasasSat: 0.4, fibra: 0, sodio: 60,
        porque: "Pavo fresco cocinado en casa: misma proteína, sin aditivos y con mucho menos sodio."
      }
    ]
  },
  {
    id: "lomo_embuchado",
    nombre: "Lomo embuchado",
    aliases: ["lomo embuchado", "lomo curado", "lomo ibérico", "lomo iberico", "caña de lomo", "cana de lomo"],
    categorias: ["Cárnicos"],
    emoji: "🥩",
    rating: "E",
    kcal: 275, carbs: 0.5, azucares: 0.5, proteinas: 40, grasas: 11.5, grasasSat: 4, fibra: 0, sodio: 2400,
    motivo: "El lomo embuchado es carne de cerdo curada con sal: muy proteico (unos 40 g por 100 g) pero con unos 2.400 mg de sodio por 100 g. Es carne procesada: la IARC (OMS) la clasifica como carcinógena para las personas (grupo 1), con evidencia suficiente de que causa cáncer colorrectal [1]. Por cada ración diaria se asocia con un 15 % más de mortalidad total y cardiovascular [2] y con un 23 % más de mortalidad total en otro metaanálisis de grupos de alimentos [3]. El riesgo aumenta con la cantidad y no se conoce un nivel de consumo sin riesgo. Por eso lo calificamos E, igual que el resto de embutidos y el jamón: lo recomendable es no incluirlo en la alimentación habitual.",
    estudios: [
      {
        "pmid": "26514947",
        "titulo": "Carcinogenicity of consumption of red and processed meat.",
        "revista": "The Lancet. Oncology",
        "anio": "2015",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26514947/"
      },
      {
        "pmid": "26143683",
        "titulo": "Red and processed meat consumption and mortality: dose-response meta-analysis of prospective cohort studies.",
        "revista": "Public health nutrition",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26143683/"
      },
      {
        "pmid": "28446499",
        "titulo": "Food groups and risk of all-cause mortality: a systematic review and meta-analysis of prospective studies.",
        "revista": "The American journal of clinical nutrition",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28446499/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pechuga de pollo",
        emoji: "🍗", mejor: true,
        kcal: 165, carbs: 0, azucares: 0, proteinas: 31, grasas: 3.6, grasasSat: 1, fibra: 0, sodio: 74,
        porque: "Misma proteína sin curar: pechuga a la plancha, con una fracción del sodio."
      }
    ]
  },
  {
    id: "higado_ternera",
    nombre: "Hígado de ternera",
    aliases: ["hígado", "higado", "hígado de ternera", "higado de ternera", "hígado de vaca", "higado de vaca", "hígado de buey"],
    categorias: ["Cárnicos", "Proteínas"],
    emoji: "🥩",
    rating: "C",
    kcal: 135, carbs: 3.9, azucares: 0, proteinas: 20.4, grasas: 3.6, grasasSat: 1.2, fibra: 0, sodio: 69,
    motivo: "El hígado de ternera es un alimento muy denso en nutrientes (hierro, vitamina B12, folato), pero concentra vitamina A ya formada: unos 5.000 µg por 100 g crudo, más que el máximo diario tolerable para un adulto (3.000 µg), además de unos 275 mg de colesterol. Un exceso mantenido de vitamina A es tóxico para el hígado, desde la esteatosis hasta la fibrosis y la cirrosis, con síntomas como náuseas y dolor óseo [1]; con 25.000-50.000 UI al día durante meses aparecen efectos adversos múltiples, y los niños y las embarazadas son especialmente vulnerables [2]. En el embarazo es un riesgo real: más de 15.000 UI de vitamina A al día (alimentos y suplementos) multiplicaron por 3,5 la prevalencia de defectos en tejidos derivados de la cresta neural craneal [3]. Por eso lo calificamos C: ocasional, en ración pequeña (unos 100 g como mucho, de vez en cuando) y mejor evitarlo en el embarazo.",
    estudios: [
      {
        "pmid": "40901583",
        "titulo": "Vitamin A toxicity and hepatic pathology: A comprehensive review.",
        "revista": "World journal of hepatology",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40901583/"
      },
      {
        "pmid": "2197848",
        "titulo": "Evaluation of vitamin A toxicity.",
        "revista": "The American journal of clinical nutrition",
        "anio": "1990",
        "url": "https://pubmed.ncbi.nlm.nih.gov/2197848/"
      },
      {
        "pmid": "7477116",
        "titulo": "Teratogenicity of high vitamin A intake.",
        "revista": "The New England journal of medicine",
        "anio": "1995",
        "url": "https://pubmed.ncbi.nlm.nih.gov/7477116/"
      }
    ],
    sustitutos: []
  },
  {
    id: "queso_crema",
    nombre: "Queso crema untable",
    aliases: ["queso crema", "queso de untar", "queso untable", "philadelphia", "queso crema para untar"],
    categorias: ["Lácteos"],
    emoji: "🧀",
    rating: "D",
    kcal: 253, carbs: 3.7, azucares: 3.4, proteinas: 5.5, grasas: 23, grasasSat: 15, fibra: 0, sodio: 320,
    motivo: "El queso crema untable (tipo Philadelphia) es un queso fresco muy cremoso, pobre en proteína (5,5 g por 100 g) y con 23 g de grasa, 15 de ellas saturadas: unas 250 kcal por 100 g. En general, el queso se asocia con un riesgo cardiovascular neutro o ligeramente menor [1], pero este es de los más grasos y de los que menos proteína aportan, y reducir la grasa saturada bajó un 21 % los eventos cardiovasculares en ensayos largos [2]. Lo calificamos D: una capa fina, mejor en versión ligera o con queso fresco batido.",
    estudios: [
      {
        "pmid": "37328108",
        "titulo": "Cheese consumption and multiple health outcomes: an umbrella review and updated meta-analysis of prospective studies.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37328108/"
      },
      {
        "pmid": "32428300",
        "titulo": "Reduction in saturated fat intake for cardiovascular disease.",
        "revista": "The Cochrane database of systematic reviews",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32428300/"
      }
    ],
    sustitutos: [
      {
        nombre: "Queso fresco batido 0%",
        emoji: "🧀", mejor: true,
        kcal: 60, carbs: 3.5, azucares: 3.5, proteinas: 8, grasas: 0.2, grasasSat: 0.1, fibra: 0, sodio: 300,
        porque: "Más proteína y casi sin grasa saturada, con una textura suave similar."
      }
    ]
  },
  {
    id: "leche_condensada",
    nombre: "Leche condensada azucarada",
    aliases: ["leche condensada", "condensada", "leche condensada azucarada"],
    categorias: ["Lácteos", "Dulces"],
    emoji: "🥛",
    rating: "E",
    kcal: 321, carbs: 54.4, azucares: 54.4, proteinas: 7.9, grasas: 8.7, grasasSat: 5.5, fibra: 0, sodio: 127,
    motivo: "La leche condensada azucarada es leche concentrada con azúcar: más de la mitad de su peso es azúcar (unos 54 g por 100 g) y aporta unas 320 kcal. El azúcar libre influye en el peso: en ensayos con dieta libre, reducirlo hizo perder 0,8 kg y aumentarlo hizo ganar 0,75 kg [1]; y la revisión de revisiones del BMJ recomienda mantener los azúcares libres por debajo de 25 g al día [2]. Dos cucharadas soperas de leche condensada (unos 40 g) ya aportan unos 22 g de azúcar. Por eso la calificamos E.",
    estudios: [
      {
        "pmid": "23321486",
        "titulo": "Dietary sugars and body weight: systematic review and meta-analyses of randomised controlled trials and cohort studies.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2012",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23321486/"
      },
      {
        "pmid": "37019448",
        "titulo": "Dietary sugar consumption and health: umbrella review.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37019448/"
      }
    ],
    sustitutos: [
      {
        nombre: "Leche desnatada",
        emoji: "🥛", mejor: true,
        kcal: 34, carbs: 5, azucares: 5, proteinas: 3.4, grasas: 0.1, grasasSat: 0.1, fibra: 0, sodio: 42,
        porque: "Sin azúcar añadido: endulza el postre con fruta o una pizca de miel."
      }
    ]
  },
  {
    id: "copos_maiz",
    nombre: "Copos de maíz (corn flakes)",
    aliases: ["copos de maíz", "copos de maiz", "corn flakes", "cornflakes", "cereales de maíz", "cereales de maiz"],
    categorias: ["Cereales"],
    emoji: "🥣",
    rating: "C",
    kcal: 378, carbs: 84, azucares: 8, proteinas: 7, grasas: 0.9, grasasSat: 0.2, fibra: 3, sodio: 440,
    motivo: "Los copos de maíz clásicos llevan poco azúcar (unos 8 g por 100 g) y suelen estar fortificados, pero son un cereal refinado y ultraprocesado, de índice glucémico alto, con solo 3 g de fibra y unos 440 mg de sodio por 100 g. En estudios observacionales, quienes toman cereales de desayuno listos para comer pesan algo menos y tienen mejor calidad de dieta, aunque en los ensayos no son mejores que otras opciones [1]; por su parte, las dietas de índice glucémico alto se asociaron con un 27 % más de diabetes tipo 2 y un 15 % más de enfermedad cardiovascular [2]. Los calificamos C: mejor avena o copos integrales sin azúcar.",
    estudios: [
      {
        "pmid": "37149263",
        "titulo": "The Relationship of Ready-to-Eat Cereal Intake and Body Weight in Adults: A Systematic Review of Observational Studies and Controlled Trials.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37149263/"
      },
      {
        "pmid": "38272606",
        "titulo": "Association of glycaemic index and glycaemic load with type 2 diabetes, cardiovascular disease, cancer, and all-cause mortality: a meta-analysis of mega cohorts of more than 100 000 participants.",
        "revista": "The lancet. Diabetes & endocrinology",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38272606/"
      }
    ],
    sustitutos: [
      {
        nombre: "Avena integral",
        emoji: "🌾", mejor: true,
        kcal: 389, carbs: 66, azucares: 0.8, proteinas: 17, grasas: 7, grasasSat: 1.2, fibra: 10, sodio: 2,
        porque: "Más fibra (betaglucanos) y menor índice glucémico, sin sodio añadido."
      }
    ]
  },
  {
    id: "muesli",
    nombre: "Muesli sin azúcar añadido",
    aliases: ["muesli", "müsli", "musli", "muesli sin azúcar", "muesli sin azucar"],
    categorias: ["Cereales"],
    emoji: "🥣",
    rating: "B",
    kcal: 360, carbs: 63, azucares: 12, proteinas: 10, grasas: 6.5, grasasSat: 1, fibra: 8, sodio: 30,
    motivo: "El muesli sin azúcar añadido mezcla copos de avena u otros cereales integrales con frutos secos y fruta desecada: unos 8 g de fibra por 100 g. La avena aporta betaglucanos: una mediana de 3,5 g al día bajó el colesterol LDL (−0,19 mmol/l) en 58 ensayos [1], y quienes más avena consumen tienen un 22 % menos de diabetes tipo 2 en los estudios de seguimiento [2]. Lo calificamos B y no A porque la fruta desecada concentra azúcar (unos 12 g por 100 g) y calorías (360 kcal), y muchos muesli comerciales llevan azúcar añadido: conviene leer la etiqueta.",
    estudios: [
      {
        "pmid": "27724985",
        "titulo": "The effect of oat β-glucan on LDL-cholesterol, non-HDL-cholesterol and apoB for CVD risk reduction: a systematic review and meta-analysis of randomised-controlled trials.",
        "revista": "The British journal of nutrition",
        "anio": "2016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/27724985/"
      },
      {
        "pmid": "34444718",
        "titulo": "Oat Intake and Risk of Type 2 Diabetes, Cardiovascular Disease and All-Cause Mortality: A Systematic Review and Meta-Analysis.",
        "revista": "Nutrients",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34444718/"
      }
    ],
    sustitutos: []
  },
  {
    id: "fideos_instantaneos",
    nombre: "Fideos instantáneos (noodles)",
    aliases: ["fideos instantáneos", "fideos instantaneos", "noodles", "noodles instantáneos", "fideos chinos", "sopa de fideos instantánea", "yakisoba instantáneo"],
    categorias: ["Cereales", "Platos Preparados"],
    emoji: "🍜",
    rating: "E",
    kcal: 450, carbs: 62, azucares: 2.5, proteinas: 10, grasas: 18.5, grasasSat: 8.5, fibra: 2.5, sodio: 1900,
    motivo: "Los fideos instantáneos (el bloque seco con su sobre de sazonador) son un ultraprocesado: pasta refinada frita en aceite (unos 18,5 g de grasa y 8,5 g de saturada por 100 g) con unos 1.900 mg de sodio por 100 g en seco, casi 5 g de sal. En una encuesta con 10.711 adultos coreanos, comerlos dos o más veces por semana se asoció con más síndrome metabólico en mujeres (OR 1,68) [1], y un consumo alto de sal se asocia con un 23 % más de riesgo de ictus [2]. Si los tomas, usa solo parte del sobre y añade verdura y huevo.",
    estudios: [
      {
        "pmid": "24966409",
        "titulo": "Instant noodle intake and dietary patterns are associated with distinct cardiometabolic risk factors in Korea.",
        "revista": "The Journal of nutrition",
        "anio": "2014",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24966409/"
      },
      {
        "pmid": "19934192",
        "titulo": "Salt intake, stroke, and cardiovascular disease: meta-analysis of prospective studies.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2009",
        "url": "https://pubmed.ncbi.nlm.nih.gov/19934192/"
      }
    ],
    sustitutos: [
      {
        nombre: "Pasta integral (cocida)",
        emoji: "🌾", mejor: true,
        kcal: 124, carbs: 25, azucares: 0.8, proteinas: 5.3, grasas: 1.1, grasasSat: 0.2, fibra: 3.9, sodio: 3,
        porque: "Más fibra, sin freír y sin el sazonador salado: tú pones la sal."
      }
    ]
  },
  {
    id: "nueces_brasil",
    nombre: "Nueces de Brasil",
    aliases: ["nueces de brasil", "nuez de brasil", "nueces de pará", "castañas de brasil", "castaña de brasil"],
    categorias: ["Frutos Secos"],
    emoji: "🌰",
    rating: "B",
    kcal: 659, carbs: 11.7, azucares: 2.3, proteinas: 14.3, grasas: 67.1, grasasSat: 15.1, fibra: 7.5, sodio: 3,
    motivo: "Las nueces de Brasil son la mayor fuente natural de selenio: una sola nuez puede cubrir o superar la ingesta diaria recomendada [1]. En los ensayos aumentan el selenio en sangre y la actividad antioxidante, sin cambios claros en el colesterol [2]. Y ahí está el riesgo: la relación del selenio con la salud tiene forma de U; quien ya tiene un aporte adecuado no obtiene beneficio con más, e incluso podría aumentar el riesgo de diabetes tipo 2 [3]. Con 1 o 2 nueces al día basta. Además aportan unos 67 g de grasa por 100 g (15 g saturada), por lo que las calificamos B y no A, como el resto de frutos secos.",
    estudios: [
      {
        "pmid": "28888463",
        "titulo": "Brazil nuts: Nutritional composition, health benefits and safety aspects.",
        "revista": "Food research international (Ottawa, Ont.)",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28888463/"
      },
      {
        "pmid": "35204285",
        "titulo": "Effect of Brazil Nuts on Selenium Status, Blood Lipids, and Biomarkers of Oxidative Stress and Inflammation: A Systematic Review and Meta-Analysis of Randomized Clinical Trials.",
        "revista": "Antioxidants (Basel, Switzerland)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35204285/"
      },
      {
        "pmid": "22381456",
        "titulo": "Selenium and human health.",
        "revista": "Lancet (London, England)",
        "anio": "2012",
        "url": "https://pubmed.ncbi.nlm.nih.gov/22381456/"
      }
    ],
    sustitutos: []
  },
  {
    id: "salsa_soja",
    nombre: "Salsa de soja",
    aliases: ["salsa de soja", "soja salsa", "salsa soja", "salsa de soya", "shoyu"],
    categorias: ["Salsas"],
    emoji: "🥢",
    rating: "C",
    kcal: 53, carbs: 4.9, azucares: 0.4, proteinas: 8.1, grasas: 0.6, grasasSat: 0.1, fibra: 0.8, sodio: 5493,
    motivo: "La salsa de soja normal es muy salada: unos 5.500 mg de sodio por 100 ml, es decir, unos 14 g de sal por cada 100 ml. Una cucharada sopera (15 ml) aporta unos 2 g de sal, un tercio del tope de 5 g diarios que recomienda la OMS. Un consumo alto de sal se asocia con un 23 % más de riesgo de ictus [1], y reducir el sodio baja la tensión arterial (−3,4 mm Hg de sistólica de media) [2]. Se usa en pequeñas cantidades, por eso la calificamos C y no más baja; existe una versión baja en sodio.",
    estudios: [
      {
        "pmid": "19934192",
        "titulo": "Salt intake, stroke, and cardiovascular disease: meta-analysis of prospective studies.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2009",
        "url": "https://pubmed.ncbi.nlm.nih.gov/19934192/"
      },
      {
        "pmid": "23558163",
        "titulo": "Effect of lower sodium intake on health: systematic review and meta-analyses.",
        "revista": "BMJ (Clinical research ed.)",
        "anio": "2013",
        "url": "https://pubmed.ncbi.nlm.nih.gov/23558163/"
      }
    ],
    sustitutos: [
      {
        nombre: "Salsa de soja (baja en sodio)",
        emoji: "🍶", mejor: true,
        kcal: 53, carbs: 4.9, azucares: 0.4, proteinas: 8, grasas: 0.1, grasasSat: 0, fibra: 0.8, sodio: 3300,
        porque: "El mismo sabor umami con bastante menos sodio."
      }
    ]
  },
  {
    id: "altramuces",
    nombre: "Altramuces",
    aliases: ["altramuces", "altramuz", "lupino", "lupinos", "chochos", "tarwi"],
    categorias: ["Proteína vegetal"],
    emoji: "🫘",
    rating: "A",
    kcal: 116, carbs: 9.3, azucares: 0.3, proteinas: 15.6, grasas: 2.9, grasasSat: 0.3, fibra: 2.8, sodio: 240,
    motivo: "Los altramuces (lupinos) son una legumbre muy proteica: unos 16 g de proteína por 100 g ya cocidos, con casi 3 g de fibra y 116 kcal. En ensayos cruzados, un pan enriquecido con harina de altramuz aumentó la saciedad y redujo la energía ingerida en la comida siguiente (unos 117 kcal menos) [1]. Pero tienen riesgos reales. Son alérgenos de declaración obligatoria y se relacionan con el cacahuete: en un estudio pequeño con 43 personas alérgicas al cacahuete, el 44 % resultó también alérgica al altramuz, la anafilaxia fue la reacción más frecuente y bastó 1 g de harina para provocarla [2]. Y el altramuz amargo, sin desamargar, contiene alcaloides: hay casos descritos de síndrome anticolinérgico tras consumir harina de altramuz amargo [3]. Compra solo altramuces ya desamargados y no los tomes si eres alérgico al cacahuete salvo indicación de tu alergólogo. Los de bote o bolsa vienen en salmuera: cuenta con su sal. Los calificamos A para quien no es alérgico.",
    estudios: [
      {
        "pmid": "17093146",
        "titulo": "Lupin-enriched bread increases satiety and reduces energy intake acutely.",
        "revista": "The American journal of clinical nutrition",
        "anio": "2006",
        "url": "https://pubmed.ncbi.nlm.nih.gov/17093146/"
      },
      {
        "pmid": "36191849",
        "titulo": "High prevalence of lupin allergy among patients with peanut allergy: Identification of γ-conglutin as major allergen.",
        "revista": "Annals of allergy, asthma & immunology : official publication of the American College of Allergy, Asthma, & Immunology",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36191849/"
      },
      {
        "pmid": "19645650",
        "titulo": "Two cases of anticholinergic syndrome associated with consumption of bitter lupin flour.",
        "revista": "The Medical journal of Australia",
        "anio": "2009",
        "url": "https://pubmed.ncbi.nlm.nih.gov/19645650/"
      }
    ],
    sustitutos: []
  },
  {
    id: "yuca",
    nombre: "Yuca (mandioca)",
    aliases: ["yuca", "mandioca", "cassava", "aipim", "casabe"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🥔",
    rating: "A",
    kcal: 160, carbs: 38.1, azucares: 1.7, proteinas: 1.4, grasas: 0.3, grasasSat: 0.1, fibra: 1.8, sodio: 14,
    motivo: "La yuca (mandioca) es una raíz muy energética: unas 160 kcal por 100 g (datos en crudo y pelada), casi todo almidón, con 1,4 g de proteína y 1,8 g de fibra. Hay que pelarla y cocinarla siempre; nunca se come cruda. Contiene glucósidos cianogénicos y, mal procesada, libera cianuro: su consumo insuficientemente procesado se asocia con el konzo, una enfermedad neurológica paralizante, con epidemias de más de 1.100 casos en Mozambique en 1981 [2]. Los más expuestos son quienes la toman en grandes cantidades con una dieta pobre en proteína; bien procesada es segura, pero una dieta basada solo en yuca es deficiente en proteína [1]. El índice glucémico estimado depende de cómo se prepare (54-67 en la masa de gari, y más lento en el fufu) [3]. La calificamos A como fuente de hidratos de carbono bien cocinada, dentro de una dieta con proteína; nunca cruda ni mal procesada.",
    estudios: [
      {
        "pmid": "16619750",
        "titulo": "Chronic poisoning by hydrogen cyanide in cassava and its prevention in Africa and Latin America.",
        "revista": "Food and nutrition bulletin",
        "anio": "2002",
        "url": "https://pubmed.ncbi.nlm.nih.gov/16619750/"
      },
      {
        "pmid": "20654676",
        "titulo": "Konzo and continuing cyanide intoxication from cassava in Mozambique.",
        "revista": "Food and chemical toxicology : an international journal published for the British Industrial Biological Research Association",
        "anio": "2011",
        "url": "https://pubmed.ncbi.nlm.nih.gov/20654676/"
      },
      {
        "pmid": "33813203",
        "titulo": "Effect of processing and variety on starch digestibility and glycemic index of popular foods made from cassava (Manihot esculenta).",
        "revista": "Food chemistry",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33813203/"
      }
    ],
    sustitutos: []
  },
  {
    id: "platano_macho",
    nombre: "Plátano macho (hervido)",
    aliases: ["plátano macho", "platano macho", "plátano verde", "platano verde", "plátano de cocinar", "platano de cocinar", "patacones", "tostones", "maduros", "plantain"],
    categorias: ["Frutas", "Verduras y Hortalizas"],
    emoji: "🍌",
    rating: "A",
    kcal: 121, carbs: 29.2, azucares: 2.4, proteinas: 1.1, grasas: 0.1, grasasSat: 0.1, fibra: 2.6, sodio: 2,
    motivo: "El plátano macho verde y hervido es sobre todo almidón: unas 121 kcal por 100 g, apenas 2 g de azúcares, 2,6 g de fibra y casi nada de sodio. Se cocina como una patata, no se come como un plátano. El método de cocción cambia el índice glucémico: en un estudio con 10 voluntarios, los alimentos asados u horneados tuvieron un índice glucémico más alto que los hervidos o fritos [1], aunque una estimación posterior situó el índice más alto en el hervido [2]; los resultados no coinciden. En un ensayo con 80 niños con diarrea persistente, una dieta de plátano macho verde cocido acortó la diarrea 18 horas frente a una de yogur [3]. Frito (patacones, tostones, maduros fritos) absorbe mucho aceite y pasa a ser un plato calórico, no una guarnición ligera. La evidencia es limitada; lo calificamos A hervido, al vapor o al horno, y bastante peor frito.",
    estudios: [
      {
        "pmid": "16925852",
        "titulo": "Food processing methods influence the glycaemic indices of some commonly eaten West Indian carbohydrate-rich foods.",
        "revista": "The British journal of nutrition",
        "anio": "2006",
        "url": "https://pubmed.ncbi.nlm.nih.gov/16925852/"
      },
      {
        "pmid": "37539198",
        "titulo": "Nutritional composition and in vitro digestibility of two Plantain Cultivars (Musa Paradisiaca spp.) in Puerto Rico.",
        "revista": "Heliyon",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37539198/"
      },
      {
        "pmid": "19828902",
        "titulo": "Beneficial role of green plantain [Musa paradisiaca] in the management of persistent diarrhea: a prospective randomized trial.",
        "revista": "Journal of the American College of Nutrition",
        "anio": "2009",
        "url": "https://pubmed.ncbi.nlm.nih.gov/19828902/"
      }
    ],
    sustitutos: []
  },
  {
    id: "judias_negras",
    nombre: "Judías negras (cocidas)",
    aliases: ["judías negras", "judias negras", "frijoles negros", "alubias negras", "caraotas negras", "frijol negro"],
    categorias: ["Proteína vegetal"],
    emoji: "🫘",
    rating: "A",
    kcal: 132, carbs: 23.7, azucares: 0.3, proteinas: 8.9, grasas: 0.5, grasasSat: 0.1, fibra: 8.7, sodio: 1,
    motivo: "Las judías negras (frijoles negros) cocidas aportan unas 132 kcal, casi 9 g de proteína y 8,7 g de fibra por 100 g. Un mayor consumo de legumbres se asocia con menor mortalidad total (HR 0,94; el análisis es por cada 50 g al día) [1] y con menos enfermedad coronaria (RR 0,90), con el máximo beneficio hacia los 400 g a la semana [2]. En un ensayo con 60 personas con colesterol algo alto por grupo, 120 g al día de judías durante 6 semanas redujeron el LDL frente al arroz [3]. Riesgo: las legumbres crudas o poco cocidas contienen lectinas (fitohemaglutinina). En 2018, 200 personas enfermaron en un comedor militar de Francia por judías rojas crudas mal cocinadas en un chili [4]. Remójalas y cuécelas bien; nunca las comas crudas ni las cocines a baja temperatura. Las calificamos A.",
    estudios: [
      {
        "pmid": "36811595",
        "titulo": "Legume Consumption and Risk of All-Cause and Cause-Specific Mortality: A Systematic Review and Dose-Response Meta-Analysis of Prospective Studies.",
        "revista": "Advances in nutrition (Bethesda, Md.)",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36811595/"
      },
      {
        "pmid": "36411221",
        "titulo": "Intake of legumes and cardiovascular disease: A systematic review and dose-response meta-analysis.",
        "revista": "Nutrition, metabolism, and cardiovascular diseases : NMCD",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36411221/"
      },
      {
        "pmid": "39357673",
        "titulo": "A Comparison of Dry Bean and Pea Consumption on Serum Cholesterol: A Randomized Controlled Trial in Adults with Mild Hypercholesterolemia.",
        "revista": "The Journal of nutrition",
        "anio": "2024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39357673/"
      },
      {
        "pmid": "37505726",
        "titulo": "From Foodborne Disease Outbreak (FBDO) to Investigation: The Plant Toxin Trap, Brittany, France, 2018.",
        "revista": "Toxins",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37505726/"
      }
    ],
    sustitutos: []
  },
  {
    id: "nopal",
    nombre: "Nopal (cocido)",
    aliases: ["nopal", "nopales", "pala de nopal", "penca", "cactus", "chumbera"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🌵",
    rating: "A",
    kcal: 15, carbs: 3.3, azucares: 1.1, proteinas: 1.4, grasas: 0.1, grasasSat: 0, fibra: 2, sodio: 20,
    motivo: "El nopal (la pala del cactus Opuntia) es una verdura muy ligera: unas 15 kcal por 100 g cocinado, con 2 g de fibra. En 14 personas con diabetes tipo 2, añadir 300 g de nopal al vapor a un desayuno rico en hidratos redujo el área bajo la curva de glucosa (287 frente a 443) [1]. Las revisiones apuntan a un efecto hipoglucemiante, pero faltan estudios a largo plazo [2]. Ojo si tomas medicación para la diabetes: hay un caso descrito de hipoglucemias (49-68 mg/dL) en un paciente que tomaba nopal crudo a diario junto con glipizida y metformina [3]. Consúltalo con tu médico antes de usarlo como ayuda. Lo calificamos A.",
    estudios: [
      {
        "pmid": "25132122",
        "titulo": "The effect of nopal (Opuntia ficus indica) on postprandial blood glucose, incretins, and antioxidant activity in Mexican patients with type 2 diabetes after consumption of two different composition breakfasts.",
        "revista": "Journal of the Academy of Nutrition and Dietetics",
        "anio": "2014",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25132122/"
      },
      {
        "pmid": "35208623",
        "titulo": "Prickly Pear Cacti (Opuntia spp.) Cladodes as a Functional Ingredient for Hyperglycemia Management: A Brief Narrative Review.",
        "revista": "Medicina (Kaunas, Lithuania)",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35208623/"
      },
      {
        "pmid": "20516361",
        "titulo": "Probable hypoglycemic adverse drug reaction associated with prickly pear cactus, glipizide, and metformin in a patient with type 2 diabetes mellitus.",
        "revista": "The Annals of pharmacotherapy",
        "anio": "2010",
        "url": "https://pubmed.ncbi.nlm.nih.gov/20516361/"
      }
    ],
    sustitutos: []
  },
  {
    id: "wakame",
    nombre: "Alga wakame",
    aliases: ["wakame", "alga wakame", "algas wakame", "ensalada de algas"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🌿",
    rating: "C",
    kcal: 45, carbs: 9.1, azucares: 0.7, proteinas: 3, grasas: 0.6, grasasSat: 0.1, fibra: 0.5, sodio: 872,
    motivo: "El wakame es un alga con pocas calorías (unas 45 kcal por 100 g, valor en crudo) pero salada: unos 870 mg de sodio por 100 g. En 26 personas, 4 g de wakame seco con 200 g de arroz redujeron la glucosa y la insulina posteriores a la comida frente al arroz solo [1], y un metaanálisis de 29 ensayos encontró que las algas bajan la tensión sistólica unos 2 mmHg [2]. Los riesgos son el yodo y los metales: el exceso de yodo puede causar hipertiroidismo, hipotiroidismo o bocio, sobre todo en quien ya tiene enfermedad tiroidea, y el hipertiroidismo por yodo puede ser potencialmente mortal en algunas personas [3]. La EFSA encontró ingestas medias de yodo superiores a 20 µg/kg de peso al día entre consumidores de kombu y nori [4], y en 112 preparados de algas vendidos en España todas las muestras de hiziki superaron el límite de arsénico inorgánico (evítalo) [5]. Quien tenga problemas de tiroides o esté embarazada debería consultarlo antes. Lo calificamos C: ocasional y en poca cantidad, no a diario.",
    estudios: [
      {
        "pmid": "31418121",
        "titulo": "Effects of Undaria pinnatifida (Wakame) on Postprandial Glycemia and Insulin Levels in Humans: a Randomized Crossover Trial.",
        "revista": "Plant foods for human nutrition (Dordrecht, Netherlands)",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31418121/"
      },
      {
        "pmid": "40726022",
        "titulo": "Edible Algae Reduce Blood Pressure in Humans: A Systematic Review and Meta-Analysis of Randomised Controlled Trials.",
        "revista": "Journal of human nutrition and dietetics : the official journal of the British Dietetic Association",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40726022/"
      },
      {
        "pmid": "30891786",
        "titulo": "Excess iodine intake: sources, assessment, and effects on thyroid function.",
        "revista": "Annals of the New York Academy of Sciences",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30891786/"
      },
      {
        "pmid": "36742462",
        "titulo": "Dietary exposure to heavy metals and iodine intake via consumption of seaweeds and halophytes in the European population.",
        "revista": "EFSA journal. European Food Safety Authority",
        "anio": "2023",
        "url": "https://pubmed.ncbi.nlm.nih.gov/36742462/"
      },
      {
        "pmid": "16901603",
        "titulo": "Total arsenic, inorganic arsenic, lead and cadmium contents in edible seaweed sold in Spain.",
        "revista": "Food and chemical toxicology : an international journal published for the British Industrial Biological Research Association",
        "anio": "2006",
        "url": "https://pubmed.ncbi.nlm.nih.gov/16901603/"
      }
    ],
    sustitutos: [
      {
        nombre: "Espinacas",
        emoji: "🥬", mejor: true,
        kcal: 23, carbs: 3.6, azucares: 0.4, proteinas: 2.9, grasas: 0.4, grasasSat: 0.06, fibra: 2.2, sodio: 79,
        porque: "Minerales y folato sin el yodo ni la sal de las algas."
      }
    ]
  },
  {
    id: "chucrut",
    nombre: "Chucrut",
    aliases: ["chucrut", "chucrute", "sauerkraut", "col fermentada", "repollo fermentado"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🥬",
    rating: "B",
    kcal: 19, carbs: 4.3, azucares: 1.8, proteinas: 0.9, grasas: 0.1, grasasSat: 0, fibra: 2.9, sodio: 661,
    motivo: "El chucrut es col fermentada: solo 19 kcal por 100 g y casi 3 g de fibra, pero con 661 mg de sodio por 100 g (unos 330 mg en una ración de 50 g). En un ensayo piloto con 34 personas con colon irritable, tomarlo durante 6 semanas mejoró los síntomas, aunque era un estudio pequeño [1]; en 87 voluntarios sanos, 4 semanas de chucrut cambiaron algunas especies de la microbiota, que en conjunto resistió bien el cambio [2]. Riesgos: en las dietas bajas en histamina, los fermentados son el único grupo que todas excluyen [3], y con antidepresivos inhibidores de la MAO las aminas de los alimentos fermentados (como la tiramina) pueden provocar una crisis hipertensiva [4]. Además, los metaanálisis asocian el consumo alto de encurtidos en salmuera, sobre todo asiáticos, con más cáncer de estómago (+15 % por cada 40 g al día) [5]; no hay estudios que midan el chucrut en concreto. Lo calificamos B: en cantidad pequeña, no como guarnición diaria.",
    estudios: [
      {
        "pmid": "30256365",
        "titulo": "Lacto-fermented sauerkraut improves symptoms in IBS patients independent of product pasteurisation - a pilot study.",
        "revista": "Food & function",
        "anio": "2018",
        "url": "https://pubmed.ncbi.nlm.nih.gov/30256365/"
      },
      {
        "pmid": "39940045",
        "titulo": "The impact of regular sauerkraut consumption on the human gut microbiota: a crossover intervention trial.",
        "revista": "Microbiome",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39940045/"
      },
      {
        "pmid": "33919293",
        "titulo": "Low-Histamine Diets: Is the Exclusion of Foods Justified by Their Histamine Content?",
        "revista": "Nutrients",
        "anio": "2021",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33919293/"
      },
      {
        "pmid": "3525654",
        "titulo": "Dietary tyramine and other pressor amines in MAOI regimens: a review.",
        "revista": "Journal of the American Dietetic Association",
        "anio": "1986",
        "url": "https://pubmed.ncbi.nlm.nih.gov/3525654/"
      },
      {
        "pmid": "32316595",
        "titulo": "Pickled Vegetable and Salted Fish Intake and the Risk of Gastric Cancer: Two Prospective Cohort Studies and a Meta-Analysis.",
        "revista": "Cancers",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32316595/"
      }
    ],
    sustitutos: [
      {
        nombre: "Repollo",
        emoji: "🥬", mejor: true,
        kcal: 25, carbs: 5.8, azucares: 3.2, proteinas: 1.3, grasas: 0.1, grasasSat: 0.02, fibra: 2.5, sodio: 18,
        porque: "Mismos 3 g de fibra y vitamina C, sin la salmuera ni los 660 mg de sodio."
      }
    ]
  },
  {
    id: "kimchi",
    nombre: "Kimchi",
    aliases: ["kimchi", "kimchee", "kimchi coreano"],
    categorias: ["Verduras y Hortalizas"],
    emoji: "🌶️",
    rating: "C",
    kcal: 15, carbs: 2.4, azucares: 1.1, proteinas: 1.1, grasas: 0.5, grasasSat: 0.1, fibra: 1.6, sodio: 498,
    motivo: "El kimchi es verdura fermentada y muy salada: 15 kcal por 100 g, 1,6 g de fibra y 498 mg de sodio por 100 g. En un metaanálisis de 5 ensayos con 205 personas, el kimchi fermentado redujo la glucosa en ayunas (−1,9 mg/dL) y, tras excluir los estudios más heterogéneos, los triglicéridos (−29 mg/dL) y la tensión sistólica (−3,5 mmHg) [1]; en 22 personas con sobrepeso, el fermentado mejoró más los parámetros metabólicos que el fresco [2]. Pero el consumo alto de encurtidos salados se asocia con más cáncer de estómago: en un metaanálisis de 60 estudios, los encurtidos subieron el riesgo un 52 % (OR 1,52), y un 89 % en los estudios coreanos [3]; y por cada 40 g al día de encurtidos, un 15 % más [4]. En un metaanálisis de la población coreana, el kimchi se asoció con un OR de 2,21 de cáncer gástrico [5]. Son estudios observacionales, pero la relación es consistente y creciente con la cantidad. Por eso lo calificamos C: pequeñas cantidades y no a diario.",
    estudios: [
      {
        "pmid": "39545368",
        "titulo": "Effects of Fermented Kimchi Consumption on Anthropometric and Blood Cardiometabolic Indicators: A Systematic Review and Meta-Analysis of Intervention Studies and Prospective Cohort Studies.",
        "revista": "Nutrition reviews",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39545368/"
      },
      {
        "pmid": "21745625",
        "titulo": "Fermented kimchi reduces body weight and improves metabolic parameters in overweight and obese patients.",
        "revista": "Nutrition research (New York, N.Y.)",
        "anio": "2011",
        "url": "https://pubmed.ncbi.nlm.nih.gov/21745625/"
      },
      {
        "pmid": "22499775",
        "titulo": "Pickled food and risk of gastric cancer--a systematic review and meta-analysis of English and Chinese literature.",
        "revista": "Cancer epidemiology, biomarkers & prevention : a publication of the American Association for Cancer Research, cosponsored by the American Society of Preventive Oncology",
        "anio": "2012",
        "url": "https://pubmed.ncbi.nlm.nih.gov/22499775/"
      },
      {
        "pmid": "32316595",
        "titulo": "Pickled Vegetable and Salted Fish Intake and the Risk of Gastric Cancer: Two Prospective Cohort Studies and a Meta-Analysis.",
        "revista": "Cancers",
        "anio": "2020",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32316595/"
      },
      {
        "pmid": "25339056",
        "titulo": "Diet and cancer risk in the Korean population: a meta- analysis.",
        "revista": "Asian Pacific journal of cancer prevention : APJCP",
        "anio": "2014",
        "url": "https://pubmed.ncbi.nlm.nih.gov/25339056/"
      }
    ],
    sustitutos: [
      {
        nombre: "Repollo",
        emoji: "🥬", mejor: true,
        kcal: 25, carbs: 5.8, azucares: 3.2, proteinas: 1.3, grasas: 0.1, grasasSat: 0.02, fibra: 2.5, sodio: 18,
        porque: "Misma fibra y vitamina C, sin salmuera ni sodio añadido."
      }
    ]
  },
  {
    id: "nueces_pecanas",
    nombre: "Nueces pecanas",
    aliases: ["nueces pecanas", "nuez pecana", "pecanas", "pecana", "pecán", "pecan", "pacanas"],
    categorias: ["Frutos Secos"],
    emoji: "🌰",
    rating: "A",
    kcal: 691, carbs: 13.9, azucares: 4, proteinas: 9.2, grasas: 72, grasasSat: 6.2, fibra: 9.6, sodio: 0,
    motivo: "Las nueces pecanas son muy calóricas (691 kcal por 100 g, unas 207 kcal en un puñado de 30 g) pero con grasa mayoritariamente insaturada y 9,6 g de fibra por 100 g. Un metaanálisis de 10 ensayos aleatorizados halló que reducen el colesterol total (−8,5 mg/dL), el LDL (−7,4 mg/dL) y los triglicéridos (−14 mg/dL), con poco efecto sobre el peso o la glucosa [1]. En 138 adultos con riesgo cardiometabólico, sustituir sus tentempiés por 57 g al día de pecanas durante 12 semanas mejoró la apolipoproteína B y las partículas de LDL [2]. Si eres alérgico a los frutos secos, evítalas: la alergia a frutos secos de cáscara puede ser grave y el tratamiento es la evitación estricta [3]. Cuenta las calorías: un puñado, no un cuenco. Las calificamos A.",
    estudios: [
      {
        "pmid": "42298717",
        "titulo": "The effect of pecan consumption on cardiometabolic risk factors: a systematic review and meta-analysis of randomized controlled trials.",
        "revista": "Diabetology & metabolic syndrome",
        "anio": "2026",
        "url": "https://pubmed.ncbi.nlm.nih.gov/42298717/"
      },
      {
        "pmid": "40113170",
        "titulo": "Pecan Intake Improves Lipoprotein Particle Concentrations Compared with Usual Intake in Adults at Increased Risk of Cardiometabolic Diseases: A Randomized Controlled Trial.",
        "revista": "The Journal of nutrition",
        "anio": "2025",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40113170/"
      },
      {
        "pmid": "28836701",
        "titulo": "BSACI guideline for the diagnosis and management of peanut and tree nut allergy.",
        "revista": "Clinical and experimental allergy : journal of the British Society for Allergy and Clinical Immunology",
        "anio": "2017",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28836701/"
      }
    ],
    sustitutos: []
  },
  {
    id: "amaranto",
    nombre: "Amaranto (cocido)",
    aliases: ["amaranto", "amaranth", "kiwicha"],
    categorias: ["Cereales"],
    emoji: "🌾",
    rating: "A",
    kcal: 102, carbs: 18.7, azucares: 1.7, proteinas: 3.8, grasas: 1.6, grasasSat: 0.4, fibra: 2.1, sodio: 6,
    motivo: "El amaranto es un pseudocereal sin gluten: cocido, unas 102 kcal, casi 4 g de proteína y 2 g de fibra por 100 g, y el grano crudo aporta de media unos 186 mg de calcio y 280 mg de magnesio por 100 g [1]. Es una opción útil en la dieta sin gluten de las personas celíacas, junto con la quinoa, el mijo y el trigo sarraceno [2]. Su efecto sobre el colesterol no está demostrado en personas: los estudios piloto no fueron convincentes [3], y en un ensayo cruzado el aceite de amaranto subió el colesterol total y el LDL frente al aceite de colza [4] (es el aceite, no el grano). Desventaja: es una fuente alta de oxalato (unos 229 mg por 100 g de grano) y la cocción no reduce el total [1], aunque la mayor parte es insoluble y por su calcio y magnesio podría absorberse poco; si has tenido cálculos renales de oxalato, consúltalo con tu médico. Lo calificamos A, igual que la quinoa.",
    estudios: [
      {
        "pmid": "17511467",
        "titulo": "Oxalate in grain amaranth.",
        "revista": "Journal of agricultural and food chemistry",
        "anio": "2007",
        "url": "https://pubmed.ncbi.nlm.nih.gov/17511467/"
      },
      {
        "pmid": "35186332",
        "titulo": "The Role of Pseudocereals in Celiac Disease: Reducing Nutritional Deficiencies to Improve Well-Being and Health.",
        "revista": "Journal of nutrition and metabolism",
        "anio": "2022",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35186332/"
      },
      {
        "pmid": "31757630",
        "titulo": "Amaranth as a potential dietary adjunct of lifestyle modification to improve cardiovascular risk profile.",
        "revista": "Nutrition research (New York, N.Y.)",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31757630/"
      },
      {
        "pmid": "31888234",
        "titulo": "Amaranth Oil Increases Total and LDL Cholesterol Levels without Influencing Early Markers of Atherosclerosis in an Overweight and Obese Population: A Randomized Double-Blind Cross-Over Study in Comparison with Rapeseed Oil Supplementation.",
        "revista": "Nutrients",
        "anio": "2019",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31888234/"
      }
    ],
    sustitutos: []
  }
];

// Normaliza texto: minúsculas y sin acentos, para poder comparar alias e input del usuario.
function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim();
}

// Índice alias normalizado -> alimento, ordenado por longitud de alias descendente
// para que "pan integral" se detecte antes que "pan".
const INDICE_ALIAS = FOODS.flatMap(food =>
  food.aliases.map(alias => ({ alias: normalizar(alias), food }))
).sort((a, b) => b.alias.length - a.alias.length);
