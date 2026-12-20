// ========================================================================
// BASE DE DATOS DE PREGUNTAS: INTRODUCCIÓN AL ANÁLISIS DE DATOS (UNED)
// TEMA 1: CONCEPTOS BÁSICOS Y ORGANIZACIÓN DE DATOS (50 PREGUNTAS)
// ========================================================================

const BBDD_PREGUNTAS = [
    // --- BLOQUE 1: EJERCICIOS RESUELTOS (1.1 a 1.25) ---
    {
    "tema": "Unidad 1",
    "pregunta": "1.1. ¿Qué característica define a la nutrición como proceso biológico?",
    "opciones": [
      "Es un proceso voluntario, consciente y educable",
      "Depende exclusivamente de factores culturales y económicos",
      "Es un proceso involuntario e inconsciente mediante el cual el organismo aprovecha los nutrientes",
      "Se limita únicamente a la ingestión y masticación de los alimentos"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.2. Según la Organización Mundial de la Salud (OMS), ¿cómo se define la nutrición?",
    "opciones": [
      "La ingesta de alimentos teniendo en cuenta las necesidades dietéticas del organismo",
      "La selección voluntaria de platos en función del apetito",
      "El conjunto de técnicas culinarias aplicadas a los alimentos crudos",
      "La restricción calórica destinada a mantener el peso corporal"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.3. ¿Cuál es la diferencia fundamental entre alimentación y nutrición?",
    "opciones": [
      "La alimentación es involuntaria y la nutrición es voluntaria",
      "La alimentación es un acto voluntario y consciente, mientras que la nutrición es un proceso involuntario e inconsciente",
      "Son términos exactamente sinónimos en ciencias de la salud",
      "La nutrición ocurre antes de ingerir el alimento y la alimentación después"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.4. ¿Cuál de las siguientes NO es una función propia de la nutrición?",
    "opciones": [
      "Cubrir las necesidades energéticas del organismo",
      "Formar y mantener las estructuras corporales",
      "Regular los procesos metabólicos y prevenir enfermedades relacionadas con la alimentación",
      "Sustituir la necesidad de hidratación diaria mediante grasas"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.5. ¿Qué secuencia de procesos fisiológicos abarca la nutrición en el organismo?",
    "opciones": [
      "Compra, cocinado, emplatado y degustación",
      "Ingestión, digestión, absorción, transporte, distribución, metabolismo, almacenamiento y excreción",
      "Masticación, deglución y únicamente excreción renal",
      "Selección dietética, etiquetado nutricional y conservación"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.6. ¿Por qué se considera que la nutrición es una ciencia integradora?",
    "opciones": [
      "Porque se apoya en múltiples disciplinas como la fisiología, bioquímica, química, microbiología, bromatología, economía y sociología",
      "Porque integra únicamente los conocimientos de la gastronomía tradicional",
      "Porque solo estudia alimentos integrales sin refinar",
      "Porque agrupa a todos los nutrientes en una única molécula"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.7. ¿Qué disciplina científica en la que se apoya la nutrición estudia la composición, propiedades y conservación de los alimentos?",
    "opciones": [
      "Fisiología",
      "Sociología",
      "Bromatología",
      "Economía"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.8. ¿Por qué comer para dejar de tener hambre no garantiza estar bien nutrido?",
    "opciones": [
      "Porque el hambre solo desaparece al beber agua",
      "Porque la saciedad impide la absorción de vitaminas",
      "Porque la digestión se detiene cuando se ingieren alimentos sólidos",
      "Porque se puede ingerir comida sin aportar todos los nutrientes esenciales que el organismo necesita"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.9. ¿Qué organismo impulsa la Estrategia NAOS en España?",
    "opciones": [
      "El Ministerio de Industria y Turismo",
      "La Agencia Española de Consumo, Seguridad Alimentaria y Nutrición (AECOSAN/AESAN)",
      "El Consejo Superior de Deportes en exclusiva",
      "La Organización de las Naciones Unidas para la Educación (UNESCO)"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.10. ¿Cuál es el lema característico de la Estrategia NAOS?",
    "opciones": [
      "¡Come sano y muévete!",
      "Cinco comidas, cero grasas",
      "Nutrición para el siglo XXI",
      "Aliméntate sin calorías"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.11. ¿Cuál es el objetivo principal de la Estrategia NAOS?",
    "opciones": [
      "Aumentar la exportación de productos ultraprocesados",
      "Regular el precio de venta de los alimentos frescos",
      "Invertir la tendencia de la obesidad fomentando una alimentación saludable y la práctica de actividad física",
      "Sustituir la dieta mediterránea por suplementos nutricionales"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.12. ¿Cómo se define el concepto de alimentación?",
    "opciones": [
      "La degradación enzimática de los macronutrientes en las células",
      "El proceso voluntario, consciente y educable de seleccionar, preparar e ingerir alimentos",
      "El transporte sanguíneo de glucosa hacia los tejidos",
      "La síntesis endógena de aminoácidos en el hígado"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.13. Para lograr una nutrición adecuada, ¿cómo debe ser la alimentación?",
    "opciones": [
      "Rígida, monótona e igual para toda la población",
      "Exclusivamente rica en proteínas y libre de hidratos de carbono",
      "Basada solo en alimentos de origen animal",
      "Saludable, adecuada, equilibrada, variada y adaptada a cada persona"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.14. En el contexto de la alimentación saludable, ¿qué significa que una dieta sea inocua?",
    "opciones": [
      "Que su consumo habitual no implica riesgos para la salud por estar libre de patógenos, toxinas y contaminantes",
      "Que no aporta calorías al organismo",
      "Que carece de sabor y olor",
      "Que está compuesta exclusivamente por alimentos crudos"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.15. ¿Qué implica que una alimentación sea variada?",
    "opciones": [
      "Comer siempre el mismo alimento cocinado de distintas formas",
      "Cambiar de dieta restrictiva cada semana",
      "Incluir alimentos diferentes de todos los grupos para asegurar el aporte de todos los nutrientes",
      "Consumir únicamente productos importados de otros países"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.16. En nutrición y dietética, ¿qué significa en sentido estricto el término «dieta»?",
    "opciones": [
      "Un régimen hipocalórico diseñado únicamente para perder peso",
      "El conjunto de alimentos y bebidas que una persona consume habitualmente",
      "La eliminación total de grasas y azúcares durante un mes",
      "Un tratamiento farmacológico para enfermedades metabólicas"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.17. Según el Código Alimentario Español (CAE), ¿qué es un alimento?",
    "opciones": [
      "Toda sustancia o producto de cualquier naturaleza que, por sus características y aplicaciones, se utiliza normalmente para la nutrición humana o como fruitivo",
      "Cualquier compuesto químico puro sintetizado en laboratorio con fines terapéuticos",
      "Únicamente los productos de origen vegetal que contienen fibra",
      "Cualquier sustancia ingerida, incluidos los medicamentos y el tabaco"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.18. ¿Cómo se clasifican los alimentos según su origen?",
    "opciones": [
      "Simples, complejos y compuestos",
      "Hidrosolubles y liposolubles",
      "Esenciales y no esenciales",
      "De origen animal, de origen vegetal y de origen mineral"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.19. Según su función predominante en el organismo, los alimentos se clasifican en:",
    "opciones": [
      "Dulces, salados y ácidos",
      "Crudos, cocinados y fermentados",
      "Energéticos, plásticos (o constructores) y reguladores",
      "Orgánicos, sintéticos y biológicos"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.20. Según la clasificación de los alimentos por su composición, ¿cuál es la función principal de los glúcidos o hidratos de carbono?",
    "opciones": [
      "Proveer energía al organismo",
      "Formar anticuerpos y enzimas exclusivamente",
      "Actuar como principal aislante térmico subcutáneo",
      "Transportar oxígeno en los glóbulos rojos"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.21. En la clasificación nutricional básica, ¿en qué dos grandes categorías se dividen los hidratos de carbono?",
    "opciones": [
      "Saturados e insaturados",
      "Simples y complejos",
      "Esenciales y condicionalmente esenciales",
      "Hidrosolubles y liposolubles"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.22. ¿Qué conjunto de funciones desempeñan las proteínas en el organismo?",
    "opciones": [
      "Únicamente función energética inmediata",
      "Solo actúan como reserva térmica",
      "Exclusivamente absorción de vitaminas liposolubles",
      "Funciones estructurales, reguladoras, de transporte, energética y defensiva"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.23. Además de proveer energía, ¿para qué son esenciales las grasas o lípidos?",
    "opciones": [
      "Para hidratar directamente el plasma sanguíneo",
      "Para sustituir la función de los minerales en el hueso",
      "Para la asimilación de vitaminas, síntesis hormonal y como reserva energética y térmica",
      "Para sintetizar celulosa en el intestino delgado"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.24. ¿Qué grupo de vitaminas requiere la presencia de lípidos en la dieta para su adecuada absorción y asimilación?",
    "opciones": [
      "Las vitaminas hidrosolubles (C y complejo B)",
      "Las vitaminas liposolubles (A, D, E y K)",
      "Únicamente la vitamina C",
      "Ninguna vitamina depende de los lípidos"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.25. ¿Qué alimentos pertenecen principalmente al grupo de alimentos energéticos?",
    "opciones": [
      "Cereales, derivados, patatas, aceites y grasas",
      "Verduras de hoja verde y frutas cítricas",
      "Agua mineral y sal común",
      "Infusiones sin azúcar y especias"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.26. ¿Qué característica define a los alimentos plásticos o constructores?",
    "opciones": [
      "Son ricos en azúcares simples y proporcionan energía rápida",
      "Contienen exclusivamente agua y electrolitos",
      "Son ricos en proteínas y participan en la formación y reparación de tejidos",
      "Carecen de valor calórico y solo aportan fibra"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.27. ¿Qué grupo de alimentos destaca por su función reguladora gracias a su alto contenido en vitaminas, minerales y fibra?",
    "opciones": [
      "Aceites vegetales y mantequilla",
      "Carnes rojas y embutidos",
      "Azúcar refinado y bollería",
      "Frutas, verduras y hortalizas"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.28. ¿Cuántos grupos de alimentos contempla la Rueda de los Alimentos actual (SEDCA)?",
    "opciones": [
      "4 grupos",
      "6 grupos",
      "9 grupos",
      "12 grupos"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.29. En la Rueda de los Alimentos, ¿qué función predominante se atribuye a los lácteos y derivados?",
    "opciones": [
      "Función plástica (formadores de estructuras)",
      "Función exclusivamente energética",
      "Función únicamente hidratante",
      "No forman parte de la Rueda de los Alimentos"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.30. ¿Cómo se caracteriza un alimento ultraprocesado?",
    "opciones": [
      "Es un alimento fresco sometido únicamente a lavado y corte",
      "Es un alimento congelado sin ingredientes añadidos",
      "Es cualquier alimento cocido al vapor en casa",
      "Es una formulación industrial elaborada a partir de ingredientes refinados y aditivos, habitualmente rica en azúcares, grasas no saludables y sal"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.31. ¿Qué son los nutrientes o nutrimentos?",
    "opciones": [
      "Los platos elaborados que componen el menú diario",
      "Elementos o compuestos químicos contenidos en los alimentos necesarios para el metabolismo y mantenimiento del organismo",
      "Sustancias artificiales añadidas solo para dar color a los alimentos",
      "Microorganismos beneficiosos presentes en el aire"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.32. ¿Qué define a los nutrientes esenciales?",
    "opciones": [
      "Son nutrientes que el organismo puede fabricar en cantidades ilimitadas",
      "Son nutrientes que solo se necesitan durante la infancia",
      "Son aquellos que el cuerpo no puede sintetizar por sí mismo y deben incorporarse obligatoriamente a través de los alimentos",
      "Son sustancias que aportan más de 9 kcal por gramo"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.33. ¿Qué son los nutrientes no esenciales?",
    "opciones": [
      "Aquellos que el organismo puede producir a partir de otros componentes",
      "Sustancias tóxicas que el cuerpo debe eliminar de inmediato",
      "Nutrientes que no cumplen ninguna función en el cuerpo humano",
      "Vitaminas que solo se encuentran en suplementos farmacéuticos"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.34. ¿Por qué se considera al agua un nutriente esencial aunque a menudo se excluya de las listas clásicas?",
    "opciones": [
      "Porque aporta 4 kcal por cada gramo ingerido",
      "Porque es el único nutriente de origen orgánico",
      "Porque el organismo la sintetiza en exceso y nunca falta",
      "Porque es el componente más abundante del cuerpo, imprescindible para la vida y debe ingerirse a diario"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.35. Respecto al almacenamiento de agua en el cuerpo humano, ¿cuál es la afirmación correcta?",
    "opciones": [
      "El cuerpo humano dispone de reservas ilimitadas de agua para varias semanas",
      "El cuerpo humano tiene una capacidad limitada para almacenar agua, por lo que es imprescindible ingerirla a diario",
      "El agua solo se almacena en el tejido adiposo",
      "Solo es necesario beber agua cuando se realiza ejercicio intenso"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.36. Según la cantidad en la que el organismo los necesita, los nutrientes se dividen en:",
    "opciones": [
      "Macronutrientes y micronutrientes",
      "Solubles e insolubles",
      "Animales y vegetales",
      "Primarios y terciarios"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.37. ¿Qué grupo constituye los macronutrientes energéticos de la dieta?",
    "opciones": [
      "Vitaminas, minerales y agua",
      "Fibra insoluble, sodio y potasio",
      "Hidratos de carbono, lípidos y proteínas",
      "Antioxidantes, colorantes y conservantes"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.38. ¿Cuáles son los micronutrientes, necesarios en pequeñas cantidades pero indispensables para el organismo?",
    "opciones": [
      "Hidratos de carbono y grasas",
      "Proteínas y aminoácidos",
      "Almidón y glucógeno",
      "Vitaminas y minerales"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.39. Según su naturaleza química, ¿qué nutrientes se clasifican como inorgánicos?",
    "opciones": [
      "Proteínas y lípidos",
      "Agua y minerales",
      "Hidratos de carbono y vitaminas",
      "Aminoácidos esenciales y ácidos grasos"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.40. ¿Qué nutrientes cumplen función reguladora y NO aportan energía (calorías)?",
    "opciones": [
      "Vitaminas y minerales",
      "Hidratos de carbono simples y complejos",
      "Triglicéridos y fosfolípidos",
      "Proteínas animales y vegetales"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.41. ¿Qué nutriente desempeña de forma predominante la función plástica o estructural en células y tejidos?",
    "opciones": [
      "La sacarosa",
      "La vitamina C",
      "Las proteínas",
      "El almidón"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.42. ¿Qué macronutrientes actúan principalmente como reserva energética a largo plazo y aislante térmico?",
    "opciones": [
      "Las vitaminas hidrosolubles",
      "Los lípidos o grasas",
      "Los monosacáridos",
      "Los minerales traza"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.43. Además de los nutrientes, ¿qué otros componentes no nutritivos pueden contener los alimentos?",
    "opciones": [
      "Únicamente proteínas de alto valor biológico",
      "Solo glucosa y fructosa",
      "Exclusivamente vitaminas liposolubles",
      "Compuestos bioactivos (fitoquímicos), sustancias aromáticas, aditivos y antinutrientes"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.44. ¿Qué son los fitoquímicos o compuestos bioactivos presentes en los alimentos de origen vegetal?",
    "opciones": [
      "Sustancias no nutritivas (como polifenoles o carotenoides) que pueden ejercer efectos beneficiosos sobre la salud",
      "Aditivos sintéticos obligatorios en toda conserva vegetal",
      "Macronutrientes que aportan 9 kcal por gramo",
      "Bacterias patógenas que degradan las frutas"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.45. ¿Cómo se denomina a las sustancias presentes en algunos alimentos que pueden interferir en la absorción o aprovechamiento de ciertos nutrientes?",
    "opciones": [
      "Micronutrientes esenciales",
      "Enzimas digestivas",
      "Antinutrientes (como fitatos u oxalatos)",
      "Probióticos"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.46. ¿Cómo se define la dietética?",
    "opciones": [
      "El estudio exclusivo de la composición química del agua potable",
      "La ciencia y el arte de utilizar los alimentos de forma adecuada para cubrir las necesidades nutricionales y promover la salud",
      "La rama de la medicina que estudia las infecciones bacterianas",
      "La técnica industrial de envasado al vacío"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.47. ¿En qué se diferencia la dietoterapia de la dietética aplicada a personas sanas?",
    "opciones": [
      "La dietoterapia solo se aplica a deportistas de élite",
      "La dietoterapia prohíbe el consumo de agua",
      "No existe ninguna diferencia entre ambos conceptos",
      "La dietoterapia adapta la alimentación para tratar, controlar o aliviar enfermedades específicas"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.48. ¿Cuál es el enfoque principal de la dietética preventiva?",
    "opciones": [
      "Diseñar pautas alimentarias en personas sanas para mantener la salud y reducir el riesgo de enfermedades futuras",
      "Prescribir fármacos hipolipemiantes en pacientes hospitalizados",
      "Elaborar dietas estrictas únicamente tras una cirugía",
      "Eliminar todos los hidratos de carbono de la alimentación poblacional"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.49. Al ser la alimentación un acto voluntario, ¿qué factores condicionan la elección de alimentos?",
    "opciones": [
      "Únicamente el código genético del individuo",
      "Solo la velocidad de vaciado gástrico",
      "Factores culturales, sociales, económicos, geográficos, psicológicos y educativos",
      "Ningún factor externo, ya que es un acto puramente reflejo"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 1",
    "pregunta": "1.50. ¿Por qué se afirma que una alimentación equilibrada debe ser «adaptada»?",
    "opciones": [
      "Porque debe adaptarse únicamente a las modas publicitarias del momento",
      "Porque debe ajustarse a la edad, sexo, actividad física, situación fisiológica, gustos y cultura de cada persona",
      "Porque todas las personas adultas deben ingerir exactamente 2.000 kcal sin excepción",
      "Porque debe evitar siempre los alimentos de temporada"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.1. ¿A qué tipo de población van enfocados los valores nutricionales de referencia?",
    "opciones": [
      "Exclusivamente a pacientes hospitalizados con patologías crónicas",
      "A personas sanas, teniendo un papel orientativo para los profesionales sanitarios",
      "Únicamente a deportistas de alto rendimiento",
      "A personas con malnutrición severa como objetivo terapéutico obligatorio"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.2. ¿Con qué nombre actualizado suele encontrarse el término «ingesta recomendada» (IR)?",
    "opciones": [
      "Ingestas dietéticas de referencia (IDR)",
      "Índice de masa nutricional (IMN)",
      "Cuota calórica obligatoria (CCO)",
      "Balance metabólico basal (BMB)"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.3. ¿Según qué criterios se clasifican las cifras de Ingestas Recomendadas (IR) para evaluar una dieta?",
    "opciones": [
      "Solo según el peso corporal y la estatura",
      "Únicamente por comunidad autónoma y nivel socioeconómico",
      "Edad, sexo, actividad física y situación fisiológica o metabólica",
      "Exclusivamente por el tipo de patología diagnosticada"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.4. Según el Reglamento (UE) Nº 1169/2011, ¿cuál es el valor energético de referencia diario para un adulto medio?",
    "opciones": [
      "6.200 kJ / 1.500 kcal",
      "10.500 kJ / 2.500 kcal",
      "7.500 kJ / 1.800 kcal",
      "8.400 kJ / 2.000 kcal"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.5. Según la tabla de Ingestas de Referencia de adultos (Reglamento UE Nº 1169/2011), ¿cuál es la ingesta de referencia para la grasa total?",
    "opciones": [
      "70 g",
      "20 g",
      "50 g",
      "90 g"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.6. Según el Reglamento (UE) Nº 1169/2011, ¿qué cantidad diaria se establece como ingesta de referencia para los ácidos grasos saturados?",
    "opciones": [
      "50 g",
      "20 g",
      "70 g",
      "6 g"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.7. En el Reglamento (UE) Nº 1169/2011, ¿cuáles son las ingestas de referencia de hidratos de carbono y proteínas para un adulto medio?",
    "opciones": [
      "150 g de hidratos de carbono y 90 g de proteínas",
      "300 g de hidratos de carbono y 70 g de proteínas",
      "260 g de hidratos de carbono y 50 g de proteínas",
      "200 g de hidratos de carbono y 40 g de proteínas"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.8. Según el Reglamento (UE) Nº 1169/2011, ¿cuál es la ingesta de referencia diaria para la sal en el etiquetado nutricional?",
    "opciones": [
      "2 g",
      "10 g",
      "12 g",
      "6 g"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.9. ¿Qué concluyeron los expertos de la EFSA en 2021 respecto a los azúcares libres y añadidos?",
    "opciones": [
      "Que su ingesta debe ser lo más baja posible",
      "Que deben representar al menos el 25% de la energía diaria",
      "Que deben sustituir a los hidratos de carbono complejos",
      "Que no requieren ningún límite en población adulta"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.10. ¿Qué diferencia existe entre las «ingestas recomendadas» y las «ingestas seguras recomendadas»?",
    "opciones": [
      "Las ingestas seguras recomendadas siempre son superiores a las ingestas recomendadas",
      "Las ingestas seguras recomendadas previenen signos clínicos de deficiencia y son un valor inferior a las ingestas recomendadas",
      "Ambas expresan exactamente la misma cifra en todas las tablas",
      "Las ingestas recomendadas solo se aplican a vitaminas y las seguras solo a proteínas"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.11. ¿Por qué las IDR tienen un uso limitado para juzgar directamente la adecuación de la ingesta individual de una persona?",
    "opciones": [
      "Porque solo miden el contenido en agua de la dieta",
      "Porque siempre están por debajo de las necesidades reales",
      "Porque la cifra que muestran casi siempre es superior a la que realmente necesita la mayoría de la población",
      "Porque están prohibidas en la consulta dietética"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.12. ¿Cómo se definen las Cantidades Diarias Recomendadas (CDR) aplicadas al etiquetado de alimentos?",
    "opciones": [
      "El peso máximo de un envase comercial permitido por la ley",
      "La cantidad mínima de calorías para bajar de peso",
      "El número de comidas diarias obligatorias en España",
      "La cantidad de un nutriente que una persona sana debe ingerir al día a través de la dieta para mantener un buen estado de salud"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.13. ¿En qué unidades suelen expresarse habitualmente la energía, los macronutrientes y los micronutrientes en el etiquetado nutricional?",
    "opciones": [
      "Energía en kcal o kJ; macronutrientes en gramos (g); micronutrientes en miligramos (mg) o microgramos (μg)",
      "Todos los nutrientes se expresan exclusivamente en kilogramos",
      "Energía en gramos; macronutrientes en miligramos; micronutrientes en litros",
      "Únicamente en porcentajes sin unidades de masa ni energía"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.14. ¿Cuál de los siguientes es un sistema complementario de etiquetado nutricional frontal diseñado para mejorar la comprensión del consumidor?",
    "opciones": [
      "El código de barras EAN-13",
      "NutriScore, el semáforo nutricional, la cerradura o los octógonos de advertencia",
      "El número de lote de fabricación",
      "La fecha de consumo preferente"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.15. Según la tabla de CDR-VRN de vitaminas de la Unión Europea, ¿cuál es el valor de referencia para la vitamina C?",
    "opciones": [
      "20 mg",
      "12 mg",
      "80 mg",
      "200 mg"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.16. Según la tabla de CDR-VRN de la Unión Europea, ¿cuál es el valor de referencia para la vitamina D?",
    "opciones": [
      "800 μg",
      "50 μg",
      "75 μg",
      "5 μg"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.17. Según la tabla de CDR-VRN de la Unión Europea, ¿qué valor corresponde al ácido fólico y a la vitamina B12 respectivamente?",
    "opciones": [
      "200 μg de ácido fólico y 2,5 μg de vitamina B12",
      "800 μg de ácido fólico y 12 μg de vitamina B12",
      "50 μg de ácido fólico y 80 μg de vitamina B12",
      "1,4 mg de ácido fólico y 16 mg de vitamina B12"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.18. ¿Qué precaución culinaria debe recomendarse para preservar la vitamina C de verduras como el pimiento o el brócoli?",
    "opciones": [
      "Hervirlos en abundante agua durante más de una hora",
      "Evitar cocinarlos a temperaturas muy altas, durante mucho tiempo o en hervido, ya que la vitamina C se degrada",
      "Freírlos a máxima temperatura para fijar la vitamina",
      "Congelarlos y descongelarlos repetidas veces antes de hervirlos"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.19. ¿En qué niveles resulta fundamental aplicar la educación nutricional y alimentaria?",
    "opciones": [
      "Únicamente a nivel hospitalario",
      "Solo a nivel individual en consulta privada",
      "A nivel individual, grupal y comunitario",
      "Exclusivamente en centros escolares de educación primaria"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.20. Según Mataix, J., ¿cuál de las siguientes funciones forma parte del papel del educador nutricional?",
    "opciones": [
      "Prescribir tratamientos quirúrgicos para la obesidad",
      "Imponer una única dieta idéntica sin adaptar el discurso",
      "Trabajar siempre de forma aislada sin otros profesionales sanitarios",
      "Diseñar y ejecutar programas de educación nutricional, comunicar de forma adaptada y trabajar en equipo con otros profesionales de la salud"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.21. Según Mataix, J. (2002), ¿cuántas fases se distinguen al realizar estrategias de educación nutricional?",
    "opciones": [
      "Tres fases",
      "Dos fases",
      "Cinco fases",
      "Siete fases"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.22. En las estrategias de educación nutricional de Mataix, J., ¿en qué consiste la Fase 1?",
    "opciones": [
      "Sancionar las conductas alimentarias inadecuadas",
      "Conocer las preocupaciones de la población respecto a temas relacionados con la nutrición y alimentación",
      "Evaluar la aceptación final de los nuevos hábitos",
      "Publicar guías alimentarias internacionales"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.23. En el modelo de tres fases de educación nutricional de Mataix, J., ¿qué caracteriza a la Fase 2 y a la Fase 3?",
    "opciones": [
      "Fase 2 de diagnóstico clínico y Fase 3 de alta médica",
      "Fase 2 de compra de alimentos y Fase 3 de cocinado",
      "Fase 2 de incentivar y motivar a la población, y Fase 3 de aceptación y modificación de hábitos alimentarios",
      "Fase 2 de restricción calórica y Fase 3 de suplementación"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.24. ¿Por qué se afirma que los objetivos nutricionales son provisionales?",
    "opciones": [
      "Porque caducan automáticamente cada mes",
      "Porque solo se aplican durante las estaciones frías",
      "Porque carecen de base científica",
      "Porque dependen de la evidencia científica y están sometidos a revisiones y adaptaciones"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.25. ¿Qué cuatro determinantes del estado de salud establece el modelo de Marc Lalonde?",
    "opciones": [
      "Biología humana, medioambiente, estilos y hábitos de vida, y sistema sanitario",
      "Edad, peso, talla y perímetro abdominal",
      "Hidratos de carbono, proteínas, lípidos y agua",
      "Genética, salario, clima y horas de sueño"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.26. ¿Qué son las guías alimentarias o guías dietéticas?",
    "opciones": [
      "Recetarios comerciales elaborados por la industria alimentaria",
      "Herramientas utilizadas por profesionales y autoridades sanitarias para traducir los objetivos nutricionales y mejorar la alimentación y el estilo de vida de la población",
      "Listados obligatorios de precios máximos de alimentos básicos",
      "Tablas químicas destinadas exclusivamente a laboratorios"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.27. ¿En qué año diseñó el Departamento de Agricultura de EE. UU. su guía en pirámide y en qué año publicó la SENC la primera pirámide en España?",
    "opciones": [
      "EE. UU. en 1975 y España en 1980",
      "EE. UU. en 2005 y España en 2018",
      "EE. UU. en 1991 y España en 1995",
      "EE. UU. en 1985 y España en 2000"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.28. Según las recomendaciones de la OMS sobre alimentación saludable, ¿cuál es la ingesta mínima diaria recomendada de frutas, verduras y hortalizas?",
    "opciones": [
      "Al menos 100 g o 1 ración al día",
      "Al menos 200 g o 2 raciones al día",
      "Al menos 800 g o 10 raciones al día",
      "Al menos 400 g o 5 raciones al día"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.29. Según las recomendaciones de la OMS, ¿qué límite se establece para los azúcares libres y añadidos en la dieta?",
    "opciones": [
      "Menos del 10% de la ingesta calórica total (con mayores beneficios si es menor del 5%)",
      "Entre el 15% y el 20% de la ingesta calórica total",
      "Exactamente 90 g diarios obligatorios",
      "Menos del 25% de la ingesta calórica total"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.30. Según la OMS, ¿cuál es el límite máximo diario recomendado de sal y de sodio?",
    "opciones": [
      "Menos de 10 g de sal y menos de 5 g de sodio",
      "Menos de 5 g de sal diarios y menos de 2 g de sodio diarios",
      "Menos de 8 g de sal y menos de 4 g de sodio",
      "Menos de 2 g de sal y menos de 5 g de sodio"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.31. ¿Qué entidad española elaboró la Pirámide de la Alimentación Saludable actualizada en 2018 junto con la Pirámide de la Hidratación Saludable?",
    "opciones": [
      "La Organización Mundial de la Salud (OMS)",
      "La Unión Vegetariana Española (UVE)",
      "La Sociedad Española de Nutrición Comunitaria (SENC)",
      "El Instituto Flamenco de Vida Saludable"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.32. En la base de la Pirámide de la Alimentación Saludable de la SENC 2018, ¿qué elementos de estilo de vida saludable se incluyen?",
    "opciones": [
      "Bollería industrial, embutidos y bebidas fermentadas",
      "Suplementos dietéticos y comida rápida",
      "Únicamente cereales refinados y patatas",
      "Actividad física diaria (60 minutos), equilibrio emocional, balance energético, técnicas culinarias saludables y consumo de agua (4-6 vasos al día)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.33. En la Pirámide de la Hidratación Saludable de la SENC 2018, ¿qué bebidas ocupan la base de consumo diario prioritario?",
    "opciones": [
      "Aguas minerales, aguas de manantial o de grifo de bajo contenido salino",
      "Zumos comerciales y refrescos azucarados",
      "Bebidas alcohólicas fermentadas de baja graduación",
      "Bebidas energéticas para deportistas"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.34. A nivel general, ¿cómo suelen distribuirse los alimentos en las pirámides de alimentación saludable tradicionales?",
    "opciones": [
      "Consumo diario en la cúspide y consumo ocasional en la base",
      "Consumo diario en la base, consumo semanal en el tramo intermedio y consumo ocasional o a evitar en la cúspide",
      "Ordenados exclusivamente por orden alfabético",
      "Ordenados según su precio de mercado"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.35. ¿Qué grupos de alimentos ocupan la base de la Pirámide de la Alimentación Saludable Australiana?",
    "opciones": [
      "Cereales refinados y derivados lácteos",
      "Carnes magras, pescados y huevos",
      "Verduras, hortalizas, frutas y legumbres",
      "Aceite de oliva virgen, frutos secos y pescado azul"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.36. ¿Qué característica destaca de la cúspide y advertencias de la Pirámide Australiana respecto a otras pirámides?",
    "opciones": [
      "Incluye bollería y bebidas alcohólicas en la cúspide",
      "Prohíbe el uso de hierbas aromáticas y especias",
      "Sitúa las carnes procesadas como alimento diario",
      "Sitúa las grasas saludables en la cúspide, no incluye bollería ni alcohol y advierte limitar la sal y el azúcar añadido"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.37. ¿Qué rasgo gráfico caracteriza al Triángulo Belga desarrollado por el Instituto Flamenco de Vida Saludable?",
    "opciones": [
      "Es un triángulo invertido con los alimentos más recomendados en la parte superior más grande y un círculo rojo aparte para ultraprocesados y alcohol",
      "Es un círculo dividido en cuatro cuadrantes iguales",
      "Es una pirámide clásica con el alcohol en la base",
      "Es una tabla numérica sin representaciones visuales"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.38. Además de priorizar frutas, verduras, aceite de oliva y cereales integrales en su base, ¿qué otros aspectos suma la Pirámide de la Dieta Mediterránea?",
    "opciones": [
      "El consumo diario de suplementos vitamínicos",
      "La convivencia, el descanso adecuado, la actividad física, la biodiversidad y los productos locales y de temporada",
      "La eliminación total de las legumbres y los frutos secos",
      "El consumo exclusivo de alimentos crudos"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.39. ¿Dentro de qué programa se enmarca la Pirámide NAOS y cuál es su objetivo principal?",
    "opciones": [
      "Dentro del programa EuroFir, para estudiar alimentos europeos",
      "Dentro del programa UVE, para promover dietas veganas",
      "Dentro del programa Perseo (AECOSAN), para luchar contra la obesidad infantil y promover estilos de vida saludables",
      "Dentro del programa USDA, para regular exportaciones agrícolas"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.40. ¿Qué entidad elaboró la Pirámide de la Alimentación Vegana y cuál es otra guía gráfica destacada de origen estadounidense?",
    "opciones": [
      "La SENC y el Triángulo Belga",
      "La FEN y la Rueda de los Alimentos",
      "La EFSA y la Pirámide Australiana",
      "La Unión Vegetariana Española (UVE) y el Plato de Harvard (Plato para Comer Saludable)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.41. ¿Para qué sirven las Tablas de Composición de Alimentos (TCA)?",
    "opciones": [
      "Para conocer la composición en energía y nutrientes de los alimentos y así planificar y evaluar dietas, políticas nutricionales, investigaciones y nuevos productos",
      "Únicamente para calcular el precio de la cesta de la compra",
      "Exclusivamente para medir la fecha de caducidad de los alimentos",
      "Solo para diagnosticar alergias alimentarias en laboratorio"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.42. ¿Cuál de los siguientes factores influye en la composición nutricional real de un alimento recogida en las TCA?",
    "opciones": [
      "El color del envase en el que se comercializa",
      "La variedad, el tipo de cultivo o alimentación animal, la frescura/madurez, el almacenamiento y la preparación culinaria",
      "El día de la semana en que se realiza la compra",
      "La altura sobre el nivel del mar del supermercado"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.43. ¿Cuál de las siguientes es una base de datos española de composición de alimentos muy utilizada?",
    "opciones": [
      "USDA FoodData Central",
      "McCance y Widdowson",
      "BEDCA (Base de Datos Española de Composición de Alimentos)",
      "Souci"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.44. ¿A qué países o ámbitos corresponden las tablas USDA FoodData Central, EuroFir y McCance y Widdowson?",
    "opciones": [
      "España, Francia y Bélgica respectivamente",
      "Alemania, Italia y Dinamarca respectivamente",
      "Australia, España y Alemania respectivamente",
      "Estados Unidos, Europa (varios países europeos) e Inglaterra respectivamente"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.45. En las Tablas de Composición de Alimentos (TCA), ¿qué significan los símbolos «N», «Tr» y «0»?",
    "opciones": [
      "N = valores desconocidos sin información fiable; Tr = valores traza detectables pero no significativos; 0 = nutriente ausente o no detectable",
      "N = nutriente normal; Tr = transgénico; 0 = 0% de agua",
      "N = nitrógeno; Tr = triglicéridos; 0 = sin etiqueta",
      "N = negativo; Tr = tratado térmicamente; 0 = porción no comestible"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.46. ¿A qué cantidad de alimento suelen corresponder los datos de nutrientes que aparecen en las TCA?",
    "opciones": [
      "A 100 g de peso bruto con cáscaras, huesos y espinas",
      "A 100 g de porción comestible (peso neto sin desperdicio)",
      "A 1 kg de alimento cocinado",
      "A una ración estándar de 250 g sin pelar"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.47. Si una manzana tiene un peso bruto de 200 g, una porción comestible del 84% y aporta 50 kcal por cada 100 g de porción comestible, ¿cuál es su peso neto y su aporte energético?",
    "opciones": [
      "Peso neto: 200 g; Energía: 100 kcal",
      "Peso neto: 84 g; Energía: 42 kcal",
      "Peso neto: 168 g; Energía: 84 kcal",
      "Peso neto: 168 g; Energía: 50 kcal"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.48. ¿Cuándo NO es necesario aplicar el factor de porción comestible al calcular nutrientes con una TCA?",
    "opciones": [
      "Cuando el alimento tiene huesos o cáscara gruesa",
      "Cuando el alimento supera los 100 g",
      "Cuando el cálculo se realiza para niños",
      "Cuando el peso que tomamos corresponde ya al alimento sin desperdicio (peso neto)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.49. Según la Federación Española de Nutrición (FEN), ¿cómo se definen los hábitos alimentarios?",
    "opciones": [
      "Comportamientos conscientes, colectivos y repetitivos que conducen a las personas a seleccionar, consumir y utilizar determinados alimentos o dietas en respuesta a influencias sociales y culturales",
      "Reacciones reflejas involuntarias del aparato digestivo tras ingerir nutrientes",
      "Normas legales obligatorias sobre el horario de las comidas",
      "Preferencias exclusivamente genéticas imposibles de aprender"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 2",
    "pregunta": "2.50. Respecto a la consolidación de los hábitos alimentarios, ¿por qué son tan importantes las etapas iniciales de la vida?",
    "opciones": [
      "Porque en la infancia no influyen los factores sociales",
      "Porque los hábitos se consolidan con el tiempo y en la etapa adulta y en personas mayores resulta muy difícil modificarlos",
      "Porque los adultos no necesitan una alimentación equilibrada",
      "Porque la alimentación deja de formar parte de la vida social en la edad adulta"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.1. ¿Qué establece la Primera Ley de la Termodinámica aplicada a los sistemas biológicos?",
    "opciones": [
      "La energía no se crea ni se destruye, solo se transforma de una forma a otra",
      "La entropía del universo tiende siempre a disminuir",
      "Toda la energía química de los alimentos se convierte al 100% en trabajo mecánico",
      "Los seres vivos pueden generar energía a partir de la nada en situaciones de ayuno"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.2. ¿Qué afirma la Segunda Ley de la Termodinámica?",
    "opciones": [
      "La energía total de un sistema aislado aumenta continuamente",
      "En todo proceso espontáneo, la entropía (desorden) del universo tiende a aumentar y parte de la energía se disipa en forma de calor",
      "Las reacciones exergónicas nunca liberan calor",
      "El calor fluye espontáneamente de un cuerpo frío a uno caliente"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.3. Desde el punto de vista termodinámico, ¿qué tipo de sistema son los seres vivos?",
    "opciones": [
      "Sistemas aislados que no intercambian materia ni energía",
      "Sistemas cerrados que solo intercambian calor",
      "Sistemas abiertos que intercambian materia y energía con su entorno",
      "Sistemas en equilibrio termodinámico estático"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.4. ¿Qué representa la energía libre de Gibbs (ΔG) en una reacción bioquímica?",
    "opciones": [
      "El volumen total de oxígeno consumido en reposo",
      "La temperatura corporal media en ayunas",
      "La cantidad total de agua intracelular",
      "La cantidad de energía disponible para realizar trabajo útil a temperatura y presión constantes"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.5. ¿Cómo se clasifica una reacción química cuando la variación de energía libre de Gibbs es negativa (ΔG < 0)?",
    "opciones": [
      "Exergónica y espontánea (libera energía)",
      "Endergónica y no espontánea (requiere aporte de energía)",
      "En equilibrio químico sin intercambio energético",
      "Exclusivamente anabólica y reductora"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.6. ¿Qué caracteriza a una reacción endergónica (ΔG > 0) en el metabolismo celular?",
    "opciones": [
      "Ocurre de forma espontánea liberando ATP",
      "Requiere un aporte externo de energía para producirse, habitualmente acoplándose a la hidrólisis del ATP",
      "Siempre corresponde a la degradación de glucosa",
      "Disminuye la cantidad de energía almacenada en los productos"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.7. ¿Qué magnitud termodinámica mide el contenido calórico o calor intercambiado en una reacción a presión constante?",
    "opciones": [
      "Entropía (S)",
      "Cociente respiratorio (CR)",
      "Entalpía (H)",
      "Tasa metabólica basal (TMB)"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.8. ¿Cuál es la ecuación fundamental que relaciona la energía libre de Gibbs (ΔG), la entalpía (ΔH), la temperatura absoluta (T) y la entropía (ΔS)?",
    "opciones": [
      "ΔG = ΔH + T · ΔS",
      "ΔG = T · ΔS / ΔH",
      "ΔG = ΔH · ΔS - T",
      "ΔG = ΔH - T · ΔS"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.9. ¿Cuál es la función principal del ATP (adenosín trifosfato) en las células?",
    "opciones": [
      "Actuar como moneda energética universal acoplando reacciones exergónicas con reacciones endergónicas",
      "Almacenar energía a largo plazo durante meses en el tejido adiposo",
      "Transportar oxígeno desde los pulmones a los tejidos",
      "Regular la acidez del jugo gástrico"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.10. ¿Qué componentes forman la estructura química de una molécula de ATP?",
    "opciones": [
      "Una glucosa, una fructosa y dos grupos fosfato",
      "Una base nitrogenada (adenina), un azúcar pentosa (ribosa) y tres grupos fosfato",
      "Un ácido graso, un glicerol y tres aminoácidos",
      "Una timina, una desoxirribosa y un grupo fosfato"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.11. ¿Qué ocurre cuando se hidroliza el enlace fosfoanhídrido terminal del ATP?",
    "opciones": [
      "Se absorbe gran cantidad de energía y se forma glucosa",
      "Se sintetiza directamente un triglicérido",
      "Se libera energía útil y se produce ADP (adenosín difosfato) más fosfato inorgánico (Pi)",
      "Se destruye la ribosa y la adenina"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.12. Según su fuente de carbono y energía, ¿cómo se clasifican los seres humanos?",
    "opciones": [
      "Fotoautótrofos",
      "Quimioautótrofos",
      "Fotoheterótrofos",
      "Quimioheterótrofos (obtienen energía y carbono de compuestos orgánicos sintetizados por otros seres vivos)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.13. ¿Qué diferencia a los organismos autótrofos de los heterótrofos?",
    "opciones": [
      "Los autótrofos sintetizan materia orgánica a partir de compuestos inorgánicos (como CO2), mientras que los heterótrofos dependen de materia orgánica preformada",
      "Los autótrofos no utilizan ATP en sus células",
      "Los heterótrofos realizan la fotosíntesis en presencia de luz solar",
      "Los autótrofos solo pueden vivir en ausencia de agua"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.14. ¿Qué caracteriza a las rutas metabólicas catabólicas?",
    "opciones": [
      "Son rutas de síntesis que consumen ATP",
      "Son rutas degradativas y oxidativas que descomponen moléculas complejas en otras más simples liberando energía",
      "Solo ocurren durante el crecimiento fetal",
      "Transforman agua y CO2 en almidón"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.15. ¿Qué caracteriza a las rutas metabólicas anabólicas?",
    "opciones": [
      "Degradan proteínas para obtener energía inmediata",
      "Siempre tienen un ΔG negativo y no requieren ATP",
      "Son rutas biosintéticas y reductoras que construyen moléculas complejas a partir de precursores sencillos consumiendo energía (ATP)",
      "Únicamente se producen en el intestino grueso"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.16. ¿Cuál es la unidad oficial de energía en el Sistema Internacional (SI)?",
    "opciones": [
      "La caloría (cal)",
      "El vatio (W)",
      "El gramo (g)",
      "El julio (J), expresado habitualmente en nutrición como kilojulio (kJ)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.17. ¿Cómo se define una kilocaloría (kcal)?",
    "opciones": [
      "La cantidad de calor necesaria para elevar en 1 °C la temperatura de 1 kg (1 litro) de agua (de 14,5 °C a 15,5 °C)",
      "La cantidad de calor necesaria para hervir 10 litros de agua",
      "La energía que aporta 1 gramo de agua pura",
      "El trabajo realizado al levantar 1 kg a 1 metro de altura"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.18. ¿Cuál es la equivalencia exacta entre kilocalorías (kcal) y kilojulios (kJ)?",
    "opciones": [
      "1 kcal = 1 kJ",
      "1 kcal = 4,184 kJ (aproximadamente 4,2 kJ)",
      "1 kcal = 9,0 kJ",
      "1 kJ = 4,184 kcal"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.19. Si un alimento aporta 200 kcal, ¿a cuántos kilojulios (kJ) equivale aproximadamente?",
    "opciones": [
      "48 kJ",
      "418 kJ",
      "837 kJ",
      "1.800 kJ"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.20. Según los factores de Atwater utilizados en nutrición humana, ¿cuál es el valor energético neto de los hidratos de carbono, proteínas y lípidos?",
    "opciones": [
      "Hidratos de carbono: 9 kcal/g; Proteínas: 4 kcal/g; Lípidos: 4 kcal/g",
      "Hidratos de carbono: 7 kcal/g; Proteínas: 4 kcal/g; Lípidos: 9 kcal/g",
      "Hidratos de carbono: 4 kcal/g; Proteínas: 7 kcal/g; Lípidos: 9 kcal/g",
      "Hidratos de carbono: 4 kcal/g; Proteínas: 4 kcal/g; Lípidos: 9 kcal/g"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.21. ¿Cuántas kilocalorías por gramo aporta el alcohol (etanol), aunque no se considere un nutriente?",
    "opciones": [
      "7 kcal/g",
      "4 kcal/g",
      "9 kcal/g",
      "2 kcal/g"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.22. ¿Qué instrumento se emplea en laboratorio para medir el valor calórico bruto (calor de combustión) de un alimento?",
    "opciones": [
      "El espirómetro portátil",
      "La bomba calorimétrica",
      "El plicómetro cutáneo",
      "El bioimpedanciómetro"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.23. ¿Por qué el valor energético fisiológico de las proteínas en el organismo (4 kcal/g) es menor que su calor de combustión en bomba calorimétrica (~5,65 kcal/g)?",
    "opciones": [
      "Porque las proteínas no se absorben en el intestino",
      "Porque el cuerpo solo aprovecha las proteínas durante el sueño",
      "Porque el nitrógeno de las proteínas no se oxida completamente y se excreta principalmente en forma de urea por la orina, además de las pérdidas digestivas",
      "Porque las proteínas contienen un 50% de fibra insoluble"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.24. ¿Cuántas kcal aporta aproximadamente la fibra fermentable según el Reglamento europeo de etiquetado nutricional?",
    "opciones": [
      "0 kcal/g en todos los casos",
      "4 kcal/g",
      "7 kcal/g",
      "2 kcal/g"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.25. ¿Qué energía total aporta un alimento que contiene 20 g de hidratos de carbono, 10 g de proteínas y 5 g de grasas?",
    "opciones": [
      "165 kcal",
      "140 kcal",
      "215 kcal",
      "190 kcal"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.26. ¿Qué ocurre cuando existe un balance energético positivo mantenido en el tiempo?",
    "opciones": [
      "El peso corporal disminuye progresivamente",
      "La ingesta energética supera al gasto energético y el exceso se almacena principalmente en forma de grasa corporal, aumentando el peso",
      "El peso corporal se mantiene exactamente constante",
      "Se detiene la tasa metabólica basal"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.27. ¿Cuáles son los tres componentes principales del Gasto Energético Total (GET) en un adulto sano?",
    "opciones": [
      "Ingesta de agua, sueño y sudoración",
      "Anabolismo, catabolismo y respiración",
      "Gasto Energético Basal (GEB/TMB), Efecto Térmico de los Alimentos (ETA/TID) y Gasto por Actividad Física (GAF)",
      "Peso neto, peso bruto y porción comestible"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.28. ¿Qué componente representa habitualmente la mayor proporción (60%–75%) del Gasto Energético Total en una persona sedentaria o moderadamente activa?",
    "opciones": [
      "El Efecto Térmico de los Alimentos (ETA)",
      "La actividad física programada",
      "La termorregulación por frío extremo",
      "El Gasto Energético Basal (GEB) o Tasa Metabólica Basal (TMB)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.29. ¿Qué mide exactamente la Tasa Metabólica Basal (TMB)?",
    "opciones": [
      "La energía mínima necesaria para mantener las funciones vitales del organismo en reposo absoluto, ayuno de 10-12 horas y ambiente termoneutro",
      "La energía consumida durante una hora de carrera continua",
      "El gasto energético exclusivamente de la digestión",
      "Las calorías máximas que se pueden ingerir en una comida"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.30. ¿Cuál es la diferencia práctica entre Gasto Energético Basal (GEB) y Gasto Energético en Reposo (GER)?",
    "opciones": [
      "El GEB es siempre un 50% mayor que el GER",
      "El GER se mide en condiciones menos estrictas de ayuno y reposo que el GEB, resultando aproximadamente un 10% superior al GEB",
      "El GER solo se calcula en niños y el GEB solo en ancianos",
      "Son dos formas de medir únicamente el gasto deportivo"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.31. ¿Qué factor fisiológico es el principal determinante individual de la Tasa Metabólica Basal?",
    "opciones": [
      "El color del cabello y los ojos",
      "La cantidad de grasa subcutánea exclusivamente",
      "La masa libre de grasa (masa magra o tejido metabólicamente activo)",
      "El número de comidas realizadas el día anterior"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.32. ¿Cómo influye la edad adulta avanzada sobre la Tasa Metabólica Basal?",
    "opciones": [
      "La aumenta progresivamente cada década",
      "La mantiene idéntica desde los 20 hasta los 90 años",
      "La duplica a partir de los 65 años",
      "La disminuye progresivamente, en gran parte por la pérdida de masa muscular (sarcopenia)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.33. ¿Por qué los hombres suelen presentar una Tasa Metabólica Basal ligeramente superior a la de las mujeres de igual peso?",
    "opciones": [
      "Porque suelen tener una mayor proporción de masa muscular (masa magra) y menor porcentaje de grasa corporal",
      "Porque digieren los alimentos el doble de rápido",
      "Porque su temperatura corporal normal es 2 °C más alta",
      "Porque no presentan efecto térmico de los alimentos"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.34. ¿Qué situaciones fisiológicas o patológicas INCREMENTAN la Tasa Metabólica Basal?",
    "opciones": [
      "El ayuno prolongado y el hipotiroidismo",
      "La fiebre, el hipertiroidismo, el embarazo, la lactancia y el crecimiento",
      "El sueño profundo y el reposo en cama prolongado",
      "La desnutrición severa crónica"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.35. ¿Qué es el Efecto Térmico de los Alimentos (ETA) o Termogénesis Inducida por la Dieta (TID)?",
    "opciones": [
      "El calor que desprende la cocina al preparar los alimentos",
      "La temperatura a la que se sirve un plato caliente",
      "El gasto energético adicional necesario para digerir, absorber, transportar y metabolizar los nutrientes ingeridos (aprox. 10% del GET)",
      "La energía perdida exclusivamente por sudoración"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.36. ¿Qué macronutriente genera el mayor Efecto Térmico de los Alimentos (mayor gasto energético en su digestión y metabolismo)?",
    "opciones": [
      "Los lípidos o grasas (0%–3%)",
      "El agua (0%)",
      "Los hidratos de carbono simples (5%–10%)",
      "Las proteínas (20%–30%)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.37. ¿Qué componente del Gasto Energético Total es el más variable y modificable de forma voluntaria?",
    "opciones": [
      "El gasto energético por actividad física",
      "La tasa metabólica basal",
      "El efecto térmico de los alimentos",
      "El gasto de la respiración celular en reposo"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.38. ¿En qué consiste la calorimetría directa para medir el gasto energético?",
    "opciones": [
      "En estimar las calorías mediante una encuesta de recuerdo de 24 horas",
      "En medir directamente el calor disipado por el cuerpo humano dentro de una cámara calorimétrica aislada",
      "En calcular el consumo de oxígeno mediante una mascarilla",
      "En aplicar la fórmula matemática de Harris-Benedict"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.39. ¿En qué se basa la calorimetría indirecta?",
    "opciones": [
      "En pesar el alimento antes y después de cocinarlo",
      "En medir la temperatura de la piel con un termómetro infrarrojo",
      "En medir el consumo de oxígeno (O2) y la producción de dióxido de carbono (CO2) para calcular el gasto energético",
      "En medir la frecuencia cardíaca únicamente durante el sueño"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.40. ¿Cómo se define el Cociente Respiratorio (CR)?",
    "opciones": [
      "La relación entre la frecuencia cardíaca y la frecuencia respiratoria",
      "La relación entre el oxígeno consumido y el peso corporal (O2 / kg)",
      "El porcentaje de proteínas oxidadas en 24 horas",
      "La relación entre el volumen de CO2 producido y el volumen de O2 consumido (VCO2 / VO2)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.41. ¿Entre qué valores suele situarse el Cociente Respiratorio (CR) en una dieta mixta habitual?",
    "opciones": [
      "Entre 0,7 y 1",
      "Entre 1,5 y 2,5",
      "Entre 0,1 y 0,4",
      "Exactamente 4,18"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.42. ¿Qué sustrato energético se está oxidando predominantemente cuando el Cociente Respiratorio (CR) es igual a 1,0 frente a cuando es 0,7?",
    "opciones": [
      "CR = 1,0 indica oxidación de grasas y CR = 0,7 indica oxidación de hidratos de carbono",
      "CR = 1,0 indica oxidación de hidratos de carbono y CR = 0,7 indica oxidación de grasas",
      "Ambos valores indican oxidación exclusiva de proteínas",
      "CR = 1,0 indica ausencia total de respiración celular"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.43. ¿Por qué técnicas como la calorimetría directa o el agua doblemente marcada se usan poco en la consulta dietética diaria?",
    "opciones": [
      "Porque son completamente inexactas",
      "Porque están prohibidas en adultos sanos",
      "Debido a su elevada complejidad técnica y alto coste económico",
      "Porque solo miden el agua corporal"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.44. ¿Qué variables se utilizan habitualmente en las ecuaciones predictivas del GEB como Harris-Benedict o Mifflin-St Jeor?",
    "opciones": [
      "Únicamente la edad y el grupo sanguíneo",
      "Solo el peso y el número de horas de sueño",
      "El colesterol sanguíneo, la tensión arterial y la talla",
      "Sexo, peso, talla (altura) y edad"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.45. En el cálculo del Gasto Energético Total (GET) mediante ecuaciones predictivas, ¿qué se hace una vez estimada la Tasa Metabólica Basal (TMB)?",
    "opciones": [
      "Se multiplica la TMB por el Factor de Actividad Física (FA) correspondiente al nivel de actividad del individuo",
      "Se divide la TMB entre la edad del paciente",
      "Se resta el peso corporal a la TMB",
      "Se multiplica la TMB siempre por 4,184"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.46. Según la ecuación clásica de Harris-Benedict para hombres (66,5 + 13,75·P + 5·T(cm) - 6,78·E), ¿cuál es aproximadamente la TMB del Sr. Pérez (42 años, 175 cm, 80 kg)?",
    "opciones": [
      "Aproximadamente 1.250 kcal/día",
      "Aproximadamente 1.757 kcal/día",
      "Aproximadamente 2.650 kcal/día",
      "Aproximadamente 980 kcal/día"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.47. Si el Sr. Pérez camina a buen ritmo de 3 a 5 días a la semana, ¿qué nivel de Factor de Actividad Física (escala Harris-Benedict) le corresponde?",
    "opciones": [
      "Sedentario (1,2)",
      "Muy intenso / atleta profesional (1,9)",
      "Actividad moderada (1,55)",
      "Reposo absoluto en cama (1,0)"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.48. ¿Qué es el perfil calórico de una dieta?",
    "opciones": [
      "El número total de comidas repartidas a lo largo del día",
      "La lista de alimentos ordenados de menor a mayor precio",
      "El peso total en gramos de todos los alimentos ingeridos",
      "El porcentaje de energía total que aporta cada uno de los macronutrientes (hidratos de carbono, proteínas y lípidos)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.49. ¿Cuál es la distribución estándar recomendada del perfil calórico en una dieta equilibrada para adultos sanos?",
    "opciones": [
      "Hidratos de carbono: 50%–55%; Lípidos: 30%–35%; Proteínas: 10%–15%",
      "Hidratos de carbono: 20%–25%; Lípidos: 50%–55%; Proteínas: 25%–30%",
      "Hidratos de carbono: 75%–80%; Lípidos: 10%; Proteínas: 10%",
      "Hidratos de carbono: 33%; Lípidos: 33%; Proteínas: 34%"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 3",
    "pregunta": "3.50. En una dieta de 2.000 kcal diarias con un perfil calórico de 50% hidratos de carbono, 15% proteínas y 35% lípidos, ¿cuántos gramos de cada macronutriente corresponden?",
    "opciones": [
      "100 g de HC, 150 g de proteínas y 100 g de lípidos",
      "250 g de HC, 75 g de proteínas y ~77,8 g de lípidos",
      "500 g de HC, 300 g de proteínas y 700 g de lípidos",
      "200 g de HC, 50 g de proteínas y 120 g de lípidos"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.1. ¿Qué elementos químicos componen fundamentalmente a los hidratos de carbono o glúcidos?",
    "opciones": [
      "Carbono, hidrógeno y oxígeno",
      "Carbono, nitrógeno, fósforo y azufre",
      "Hidrógeno, oxígeno, calcio y hierro",
      "Carbono, oxígeno y sodio exclusivamente"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.2. Desde el punto de vista químico, ¿cómo se definen los hidratos de carbono simples?",
    "opciones": [
      "Ésteres de ácidos grasos con glicerol",
      "Polihidroxialdehídos o polihidroxicetonas (compuestos con grupos hidroxilo y un grupo aldehído o cetona)",
      "Cadenas lineales de aminoácidos unidos por enlaces peptídicos",
      "Polímeros inorgánicos de fosfato y calcio"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.3. ¿Cuál es el valor energético fisiológico estándar que aportan los hidratos de carbono digeribles?",
    "opciones": [
      "9 kcal por gramo",
      "7 kcal por gramo",
      "4 kcal por gramo",
      "2 kcal por gramo"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.4. Según su estructura química, ¿en qué cinco grandes grupos se clasifican los hidratos de carbono?",
    "opciones": [
      "Saturados, monoinsaturados, poliinsaturados, trans y colesterol",
      "Esenciales, no esenciales, semiesenciales, animales y vegetales",
      "Hidrosolubles, liposolubles, minerales, oligoelementos y agua",
      "Monosacáridos, disacáridos, oligosacáridos, polisacáridos digeribles y polisacáridos no digeribles"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.5. Según la clasificación química de los monosacáridos, ¿cuáles de los siguientes son pentosas?",
    "opciones": [
      "D-xilosa, D-ribosa y D-arabinosa",
      "D-glucosa, D-fructosa y D-galactosa",
      "Sacarosa, lactosa y maltosa",
      "Almidón, glucógeno y celulosa"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.6. ¿Cuáles son las tres hexosas (monosacáridos de 6 carbonos) más importantes en la alimentación humana?",
    "opciones": [
      "D-ribosa, D-xilosa y D-arabinosa",
      "D-glucosa, D-fructosa y D-galactosa",
      "Maltosa, sacarosa y lactosa",
      "Rafinosa, maltotriosa y maltodextrina"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.7. ¿Por qué es tan relevante la glucosa en el metabolismo humano?",
    "opciones": [
      "Porque no puede ser utilizada por el cerebro",
      "Porque solo se obtiene a partir de la digestión de las grasas",
      "Porque es el principal combustible energético celular y la fuente prioritaria para el sistema nervioso central y los eritrocitos",
      "Porque es un polisacárido no digerible que actúa como fibra"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.8. ¿Cuál es el monosacárido con mayor poder edulcorante natural, abundante en frutas y miel?",
    "opciones": [
      "Galactosa",
      "Ribosa",
      "Xilosa",
      "Fructosa"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.9. ¿Dónde se encuentra principalmente la galactosa en la dieta habitual?",
    "opciones": [
      "Formando parte de la lactosa en la leche y productos lácteos",
      "En estado libre en grandes cantidades en el aceite de oliva",
      "Exclusivamente en las carnes rojas",
      "Como componente principal del almidón de la patata"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.10. ¿Qué función biológica destacada cumple la pentosa D-ribosa en el organismo?",
    "opciones": [
      "Actuar como principal reserva energética muscular",
      "Formar parte estructural de los ácidos nucleicos (ARN) y de moléculas energéticas como el ATP",
      "Emulsionar las grasas en el duodeno",
      "Regular el pH del estómago"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.11. ¿Qué tipo de enlace químico une a dos monosacáridos para formar un disacárido?",
    "opciones": [
      "Enlace peptídico",
      "Enlace éster fosfórico",
      "Enlace glucosídico (u O-glucosídico)",
      "Puente disulfuro"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.12. ¿Por qué monosacáridos está formada la sacarosa (azúcar de mesa)?",
    "opciones": [
      "Glucosa + glucosa",
      "Galactosa + glucosa",
      "Fructosa + fructosa",
      "Glucosa + fructosa"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.13. ¿Qué dos monosacáridos constituyen el disacárido lactosa?",
    "opciones": [
      "Galactosa y glucosa",
      "Glucosa y fructosa",
      "Glucosa y glucosa",
      "Fructosa y galactosa"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.14. ¿Cómo está compuesta la maltosa y dónde aparece habitualmente?",
    "opciones": [
      "Por glucosa y fructosa; aparece en la caña de azúcar",
      "Por dos moléculas de glucosa; aparece en cereales germinados (malta) y como producto intermedio de la digestión del almidón",
      "Por galactosa y glucosa; aparece en la leche materna",
      "Por ribosa y glucosa; aparece en las verduras de hoja verde"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.15. ¿Qué grupo de hidratos de carbono incluye a las maltodextrinas, la maltotriosa y la rafinosa?",
    "opciones": [
      "Monosacáridos",
      "Disacáridos",
      "Oligosacáridos",
      "Polisacáridos digeribles"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.16. ¿Por qué oligosacáridos presentes en las legumbres como la rafinosa y la estaquiosa suelen producir gases (flatulencia)?",
    "opciones": [
      "Porque se absorben demasiado rápido en el estómago",
      "Porque reaccionan con el agua en la boca",
      "Porque inhiben la secreción de bilis",
      "Porque el ser humano carece de la enzima alfa-galactosidasa para digerirlos y llegan intactos al colon, donde son fermentados por la microbiota"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.17. ¿Cuáles son los dos principales polisacáridos digeribles en la nutrición humana?",
    "opciones": [
      "Almidón y glucógeno",
      "Celulosa y pectina",
      "Gomas y mucílagos",
      "Sacarosa y lactosa"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.18. ¿Qué dos polímeros de glucosa componen el almidón, principal polisacárido de reserva vegetal?",
    "opciones": [
      "Celulosa y lignina",
      "Amilosa (cadena lineal) y amilopectina (cadena ramificada)",
      "Glucógeno y quitina",
      "Sacarosa y maltotriosa"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.19. ¿Qué alimentos constituyen las principales fuentes dietéticas de almidón?",
    "opciones": [
      "Aceites vegetales, mantequilla y aguacate",
      "Carnes, pescados y huevos",
      "Cereales (arroz, trigo, maíz, avena), tubérculos (patata, boniato) y legumbres",
      "Agua mineral, café e infusiones"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.20. ¿Qué es el almidón resistente?",
    "opciones": [
      "Un tipo de almidón que aporta 9 kcal por gramo",
      "Un almidón artificial prohibido en la Unión Europea",
      "El almidón que se digiere completamente en la boca",
      "La fracción del almidón que escapa a la digestión en el intestino delgado y llega al colon, comportándose de forma similar a la fibra fermentable"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.21. ¿En qué dos órganos o tejidos del cuerpo humano se almacena principalmente el glucógeno?",
    "opciones": [
      "Hígado y músculo esquelético",
      "Tejido adiposo y páncreas",
      "Pulmones y riñones",
      "Piel y médula ósea"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.22. ¿Qué diferencia funcional existe entre el glucógeno hepático y el glucógeno muscular?",
    "opciones": [
      "El glucógeno muscular regula la glucemia en sangre y el hepático solo sirve para el movimiento",
      "El glucógeno hepático mantiene los niveles de glucosa en sangre (glucemia) entre comidas, mientras que el muscular se utiliza exclusivamente como energía para el propio músculo",
      "El glucógeno hepático no se puede degradar durante el ayuno",
      "Ambos se excretan intactos por la orina tras el ejercicio"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.23. ¿Por qué el aporte dietético de glucógeno a través del consumo de carne suele ser prácticamente nulo?",
    "opciones": [
      "Porque los animales no sintetizan glucógeno",
      "Porque el glucógeno se evapora al lavar la carne",
      "Porque tras el sacrificio del animal el glucógeno muscular se degrada rápidamente a ácido láctico",
      "Porque el glucógeno es insoluble y queda retenido en los huesos"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.24. ¿Qué son los polialcoholes o polioles (como sorbitol, xilitol, manitol o maltitol) y cuál es su uso principal en la industria alimentaria?",
    "opciones": [
      "Bebidas alcohólicas destiladas de alta graduación",
      "Ácidos grasos saturados empleados para freír",
      "Proteínas vegetales utilizadas como espesantes cárnicos",
      "Derivados de hidratos de carbono que suelen utilizarse en alimentos como sustitutos del azúcar (edulcorantes)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.25. ¿En qué productos comerciales es habitual encontrar polialcoholes (polioles)?",
    "opciones": [
      "Yogures, gomas de mascar (chicles), frutas enlatadas, productos horneados, bebidas y productos dietéticos «sin azúcar»",
      "Aceite de oliva virgen extra y sal marina",
      "Carnes frescas sin procesar y huevos",
      "Legumbres secas y arroz integral crudo"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.26. ¿Qué ventajas y posibles inconvenientes presenta el consumo de polialcoholes frente a la sacarosa?",
    "opciones": [
      "Aportan 9 kcal/g y provocan caries dental inmediata",
      "Aportan menos calorías (~2,4 kcal/g), producen menor respuesta glucémica y no son cariogénicos, pero en exceso pueden causar gases y efecto laxante",
      "No se absorben nunca ni se fermentan en el colon",
      "Aumentan drásticamente la glucemia posprandial más que la glucosa pura"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.27. ¿Cómo se define la fibra dietética?",
    "opciones": [
      "El conjunto de proteínas fibrosas de la carne animal",
      "Los azúcares simples presentes en los zumos de fruta",
      "La parte comestible de las plantas o hidratos de carbono análogos resistentes a la digestión y absorción en el intestino delgado humano, con fermentación total o parcial en el intestino grueso",
      "Cualquier sustancia soluble en grasas que aporta 9 kcal/g"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.28. En la clasificación de los hidratos de carbono por estructura química, ¿qué ejemplos corresponden a polisacáridos no digeribles (fibra)?",
    "opciones": [
      "Glucosa, fructosa y galactosa",
      "Almidón y glucógeno",
      "Sacarosa, maltosa y lactosa",
      "Celulosa, mucílagos y gomas (además de pectinas y hemicelulosas)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.29. ¿Qué componentes predominan en la fibra soluble (fermentable)?",
    "opciones": [
      "Pectinas, gomas, mucílagos, beta-glucanos e inulina",
      "Lignina y celulosa exclusivamente",
      "Glucógeno y amilosa",
      "Colágeno y elastina"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.30. ¿Qué componentes caracterizan principalmente a la fibra insoluble (poco fermentable)?",
    "opciones": [
      "Fructosa y galactosa",
      "Celulosa, parte de las hemicelulosas y lignina",
      "Pectinas y mucílagos exclusivamente",
      "Maltodextrinas y sacarosa"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.31. ¿Qué propiedad fisicoquímica y efecto principal caracteriza a la fibra soluble en el tracto gastrointestinal?",
    "opciones": [
      "Acelera el vaciamiento gástrico y eleva bruscamente la glucosa en sangre",
      "No interactúa con el agua ni con la microbiota intestinal",
      "Forma geles viscosos en contacto con el agua, retrasa el vaciamiento gástrico, atenúa la absorción de glucosa y colesterol y es altamente fermentada por la microbiota",
      "Se absorbe intacta en el duodeno pasando directamente a la sangre"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.32. ¿Cuál es el efecto fisiológico más característico de la fibra insoluble?",
    "opciones": [
      "Reducir el volumen fecal y frenar el peristaltismo",
      "Sustituir la función de la insulina pancreática",
      "Elevar los niveles de colesterol LDL",
      "Aumentar el volumen y el peso de las heces y acelerar el tránsito intestinal, ayudando a prevenir el estreñimiento"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.33. ¿Qué metabolitos beneficiosos produce la microbiota intestinal al fermentar la fibra dietética en el colon?",
    "opciones": [
      "Ácidos grasos de cadena corta (AGCC), como acetato, propionato y butirato",
      "Ácidos grasos trans y colesterol libre",
      "Aminoácidos esenciales y vitamina B12 en cantidades suficientes para la dieta",
      "Urea y creatinina"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.34. ¿Por qué el butirato generado en la fermentación colónica de la fibra es especialmente relevante para la salud intestinal?",
    "opciones": [
      "Porque destruye la barrera mucosa del colon",
      "Porque actúa como fuente energética principal de las células del epitelio del colon (colonocitos) y ejerce un efecto antiinflamatorio y protector de la mucosa",
      "Porque impide la absorción de agua en el intestino grueso",
      "Porque convierte la celulosa en sacarosa"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.35. ¿Cuál es la recomendación habitual de ingesta diaria de fibra dietética para un adulto sano?",
    "opciones": [
      "Menos de 5 g al día",
      "Entre 8 y 10 g al día",
      "Entre 25 y 30 g al día (o aproximadamente 14 g por cada 1.000 kcal)",
      "Más de 100 g al día obligatoriamente"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.36. ¿Qué inconveniente puede ocasionar una ingesta excesiva de fibra dietética (especialmente si no se acompaña de suficiente agua)?",
    "opciones": [
      "Aumento extremo de la absorción de hierro y calcio",
      "Hiperglucemia aguda inmediata",
      "Hipovitaminosis C por degradación enzimática",
      "Distensión abdominal, flatulencia, obstrucción o estreñimiento por falta de hidratación y menor biodisponibilidad de ciertos minerales (como calcio, hierro o zinc)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.37. ¿Dónde comienza la digestión química del almidón y qué enzima la inicia?",
    "opciones": [
      "En la boca, gracias a la amilasa salival (ptialina)",
      "En el estómago, gracias a la pepsina",
      "En el intestino grueso, gracias a la lactasa",
      "En el esófago, gracias a la lipasa lingual"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.38. ¿Dónde tiene lugar la mayor parte de la digestión de los hidratos de carbono digeribles y qué enzimas intervienen?",
    "opciones": [
      "En el estómago, por acción del ácido clorhídrico",
      "En el intestino delgado, por acción de la amilasa pancreática y las disacaridasas del borde en cepillo (maltasa, sacarasa, lactasa)",
      "En el colon, por acción exclusiva de la bilis",
      "En el hígado, mediante la glucólisis"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.39. ¿En qué forma química deben encontrarse los hidratos de carbono para ser absorbidos a través de los enterocitos del intestino delgado?",
    "opciones": [
      "En forma de polisacáridos intactos",
      "En forma de disacáridos completos",
      "En forma de monosacáridos (glucosa, galactosa y fructosa)",
      "En forma de ácidos grasos libres"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.40. ¿Qué mecanismo de transporte utilizan la glucosa y la galactosa frente a la fructosa para entrar al enterocito?",
    "opciones": [
      "Todas entran exclusivamente por ósmosis simple",
      "La fructosa entra por transporte activo con sodio y la glucosa por difusión pasiva",
      "Ninguna requiere proteínas transportadoras de membrana",
      "Glucosa y galactosa entran por transporte activo secundario dependiente de sodio (SGLT1), mientras que la fructosa entra por difusión facilitada (GLUT5)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.41. ¿Cuál es la causa fisiológica de la intolerancia a la lactosa?",
    "opciones": [
      "Un déficit o ausencia de la enzima lactasa en el borde en cepillo del intestino delgado, lo que impide hidrolizar la lactosa en glucosa y galactosa",
      "Una reacción alérgica mediada por inmunoglobulina E frente a la caseína",
      "Un exceso de producción de amilasa salival",
      "La incapacidad del hígado para almacenar glucógeno"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.42. ¿Qué hormonas pancreáticas son las principales encargadas de regular los niveles de glucosa en sangre (glucemia)?",
    "opciones": [
      "Adrenalina y melatonina",
      "Insulina (hipoglucemiante) y glucagón (hiperglucemiante)",
      "Tiroxina y calcitonina",
      "Gastrina y secretina"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.43. ¿Cómo se denomina la ruta metabólica mediante la cual el organismo sintetiza glucosa nueva a partir de precursores no glucídicos (como aminoácidos, lactato o glicerol)?",
    "opciones": [
      "Glucólisis",
      "Glucogenogénesis",
      "Gluconeogénesis",
      "Glucogenólisis"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.44. ¿Qué significa que los hidratos de carbono ejercen una función de «ahorro proteico»?",
    "opciones": [
      "Que los hidratos de carbono se transforman directamente en aminoácidos esenciales",
      "Que impiden la digestión de las proteínas de la dieta",
      "Que sustituyen a las proteínas en la formación de anticuerpos",
      "Que un aporte suficiente de hidratos de carbono evita que el organismo tenga que degradar proteínas tisulares para obtener glucosa mediante gluconeogénesis"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.45. ¿En qué consiste la función anticetogénica de los hidratos de carbono?",
    "opciones": [
      "Un aporte mínimo de hidratos de carbono permite la oxidación completa de las grasas y evita la acumulación excesiva de cuerpos cetónicos en sangre",
      "Bloquean por completo el uso de ácidos grasos como energía",
      "Neutralizan el ácido clorhídrico en el estómago",
      "Transforman el colesterol en glucógeno hepático"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.46. ¿Qué mide el Índice Glucémico (IG) de un alimento rico en hidratos de carbono?",
    "opciones": [
      "La cantidad total de gramos de azúcar que contiene por cada 100 g",
      "La velocidad y magnitud con la que una cantidad estándar de hidratos de carbono (50 g) eleva la glucemia en comparación con un alimento de referencia (glucosa o pan blanco)",
      "El porcentaje de fibra insoluble que contiene el alimento",
      "El número total de kilocalorías del plato completo"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.47. ¿Qué diferencia a la Carga Glucémica (CG) del Índice Glucémico (IG)?",
    "opciones": [
      "La CG solo se aplica a las proteínas y el IG a los lípidos",
      "Son exactamente el mismo parámetro con distinto nombre",
      "La CG tiene en cuenta tanto el IG del alimento como la cantidad real de hidratos de carbono disponibles en la ración consumida: CG = (IG × g de HC disponibles) / 100",
      "La CG siempre es un valor numérico superior al IG"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.48. ¿Cuál de los siguientes factores tiende a REDUCIR el índice glucémico de una comida?",
    "opciones": [
      "Triturar, moler finamente o sobrecocer los alimentos ricos en almidón",
      "Consumir el alimento en forma de zumo sin pulpa en ayunas",
      "Utilizar harinas refinadas y frutas muy maduras",
      "La presencia de fibra soluble, grasas saludables y proteínas en la comida, así como una cocción «al dente» o el enfriado posterior del almidón"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.49. En una alimentación equilibrada, ¿qué tipo de hidratos de carbono deben predominar y cuál es la recomendación de la OMS respecto a los azúcares libres?",
    "opciones": [
      "Deben predominar los hidratos de carbono complejos (cereales integrales, legumbres, tubérculos, verduras) y los azúcares libres deben ser menos del 10% de la energía diaria (idealmente < 5%)",
      "Deben predominar los azúcares libres (> 30%) para garantizar energía rápida",
      "Deben eliminarse por completo todos los hidratos de carbono complejos",
      "Los azúcares libres y los complejos deben repartirse al 50% cada uno"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 4",
    "pregunta": "4.50. Según los estudios poblacionales en España (como el estudio ANIBES) y las guías actuales, ¿cuál es uno de los principales desequilibrios observados respecto al consumo de hidratos de carbono?",
    "opciones": [
      "Un consumo excesivo de fibra dietética muy por encima de 50 g/día",
      "Un consumo insuficiente de hidratos de carbono complejos y fibra, junto con un consumo elevado de azúcares añadidos y productos ultraprocesados",
      "La ausencia total de consumo de cereales refinados",
      "Un aporte de hidratos de carbono superior al 75% de la energía total"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.1. En relación a los lípidos…",
    "opciones": [
      "Comúnmente son conocidos como “grasas”.",
      "La mayor parte de estas macromoléculas tienen un carácter polar.",
      "Las propiedades de los lípidos no dependen de los ácidos grasos que los componen.",
      "Todas las respuestas anteriores son correctas."
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.2. Los acilglicéridos son un ejemplo de lípidos…",
    "opciones": [
      "Insaponificables.",
      "Saponificables complejos.",
      "Saponificables simples.",
      "Ninguna de las respuestas anteriores es correcta."
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.3. Se consideran ácidos grasos de cadena corta a aquellos que tienen hasta…",
    "opciones": [
      "14-22 carbonos.",
      "6 carbonos.",
      "8-12 carbonos.",
      "10 carbonos."
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.4. En relación a la configuración cis y trans en ácidos grasos…",
    "opciones": [
      "En una alimentación equilibrada la mayoría de los lípidos insaturados tendrán la configuración cis.",
      "Los ácidos grasos trans inhiben el alargamiento de algunos ácidos grasos esenciales como el ácido linoleico y el ácido α-linolénico.",
      "En la naturaleza, los ácidos grasos generalmente tienen una configuración cis.",
      "Todas las respuestas anteriores son correctas."
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.5. La molécula compuesta por una molécula de glicerol unida por enlaces éster a tres ácidos grasos recibe el nombre de…",
    "opciones": [
      "Esfingolípido.",
      "Triglicérido.",
      "Colesterol.",
      "Glicerolípido."
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.6. En el núcleo de las lipoproteínas se encuentran generalmente…",
    "opciones": [
      "Fosfolípidos.",
      "Colesterol no esterificado.",
      "Apoproteínas.",
      "Los lípidos hidrófobos."
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.7. Las lipoproteínas de densidad intermedia o IDL…",
    "opciones": [
      "Son el grupo mayoritario de lipoproteínas.",
      "Se cree que aproximadamente la mitad de las partículas de IDL son capturadas a nivel hepático.",
      "Son transformaciones de las lipoproteínas de alta densidad o HDL.",
      "Todas las respuestas anteriores son correctas."
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.8. Los glicerofosfolípidos o fosfoglicéridos (fosfolípidos)…",
    "opciones": [
      "Se encuentran en las membranas celulares de bacterias y hongos.",
      "Son ésteres de glicerina, dos ácidos grasos y un glúcido unido mediante uno de los grupos hidroxilos a la glicerina.",
      "Son lípidos anfipáticos que se encuentran en todas las membranas celulares.",
      "Ninguna de las respuestas anteriores es correcta."
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.9. En relación al colesterol…",
    "opciones": [
      "El hígado sintetiza colesterol (endógeno) y el resto lo aportan los alimentos (exógeno).",
      "Es el lípido insaponificable del grupo de los esteroides.",
      "Actúa de precursor de otras moléculas de gran importancia biológica como las hormonas sexuales y adrenales.",
      "Todas las respuestas anteriores son correctas."
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.10. Las grasas insaturadas se encuentran en…",
    "opciones": [
      "Pescados, mariscos, frutos secos, aguacate, aceite de oliva, girasol, algunos cereales y semillas.",
      "Leche entera y derivados, manteca de cerdo, carnes, yema de huevo y embutidos.",
      "Pasteles, galletas, bollería, productos de panadería, aperitivos industriales y otros productos fritos, pizzas industriales, etc.",
      "Ninguna de las respuestas anteriores es correcta."
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.11. ¿Qué características químicas comunes comparten todos los lípidos a pesar de ser un grupo heterogéneo?",
    "opciones": [
      "Son solubles en agua e insolubles en disolventes orgánicos",
      "Son insolubles en agua y solubles en disolventes orgánicos como éter, benceno o cloroformo",
      "Están formados exclusivamente por nitrógeno y fósforo",
      "Todos poseen enlaces peptídicos en su estructura"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.12. ¿Qué significa que una molécula lipídica, como un fosfolípido de membrana, tenga carácter anfipático?",
    "opciones": [
      "Que es completamente hidrofóbica y rechaza cualquier disolvente",
      "Que solo se disuelve en agua caliente",
      "Que presenta una parte apolar (hidrofóbica) y otra parte polar (hidrofílica)",
      "Que carece de átomos de carbono e hidrógeno"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.13. ¿Cómo influye el aumento del número de átomos de carbono (longitud de la cadena) en las propiedades de un ácido graso?",
    "opciones": [
      "Disminuye su punto de fusión y reduce la energía que aporta",
      "Lo convierte en completamente soluble en agua",
      "Elimina las fuerzas de atracción intermolecular",
      "Eleva su punto de fusión por las fuerzas de atracción intermolecular y aporta más energía al metabolizarse"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.14. Dentro de la clasificación de los lípidos saponificables simples, ¿qué dos grupos se incluyen?",
    "opciones": [
      "Glicéridos (aceites y grasas) y céridos (ceras)",
      "Glicerolípidos y esfingolípidos",
      "Esteroides y terpenos",
      "Prostaglandinas y leucotrienos"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.15. ¿Qué dos grandes grupos forman los lípidos saponificables complejos?",
    "opciones": [
      "Glicéridos y céridos",
      "Glicerolípidos (fosfolípidos) y esfingolípidos (esfingomielinas y esfingoglucolípidos)",
      "Isoprenoides y esteroides",
      "Eicosanoides y ácidos biliares"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.16. ¿Cuáles son los tres grupos que componen los lípidos insaponificables?",
    "opciones": [
      "Ácidos grasos, glicéridos y céridos",
      "Fosfolípidos, cerebrósidos y gangliósidos",
      "Isoprenoides o terpenos, esteroides y eicosanoides",
      "Triglicéridos, diglicéridos y monoglicéridos"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.17. ¿Qué característica química define a los lípidos insaponificables?",
    "opciones": [
      "Están formados por tres ácidos grasos unidos a glicerol",
      "Siempre contienen fósforo y nitrógeno",
      "Son exclusivamente de origen industrial",
      "No suelen presentar ácidos grasos ni enlaces éster, por lo que no logran hidrolizarse"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.18. Según su origen general, ¿cómo suelen presentarse los lípidos animales frente a los vegetales a temperatura ambiente?",
    "opciones": [
      "Los animales suelen ser sólidos (sebos o mantecas) y los vegetales suelen ser líquidos (aceites)",
      "Los animales son siempre líquidos y los vegetales siempre sólidos",
      "Ambos son siempre gaseosos a temperatura ambiente",
      "Solo los de origen industrial pueden ser líquidos"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.19. ¿Qué rasgo estructural caracteriza habitualmente a los ácidos grasos (AG)?",
    "opciones": [
      "Son anillos aromáticos con número impar de carbonos",
      "Son moléculas con cadena hidrocarbonada lineal que presentan normalmente un número par de átomos de carbono",
      "Son polímeros de glucosa unidos por enlaces O-glucosídicos",
      "No forman parte ni de triglicéridos ni de fosfolípidos"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.20. Según el número de átomos de carbono, ¿qué rango corresponde a los ácidos grasos de cadena media, larga y muy larga?",
    "opciones": [
      "Media: 2-4 C; Larga: 6-10 C; Muy larga: 12 C",
      "Media: 10-16 C; Larga: 18-24 C; Muy larga: > 30 C",
      "Media: 8-12 C; Larga: 14-22 C; Muy larga: a partir de 22 C",
      "Media: hasta 6 C; Larga: 8-12 C; Muy larga: 14-18 C"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.21. ¿Cuál de los siguientes grupos corresponde exclusivamente a ácidos grasos saturados (AGS)?",
    "opciones": [
      "Ácido oleico, linoleico y linolénico",
      "Ácido araquidónico, EPA y DHA",
      "Ácido palmitoleico y oleico",
      "Ácido palmítico (C16:0), ácido esteárico y ácido araquídico"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.22. ¿Cómo se diferencian los ácidos grasos monoinsaturados (AGM) de los poliinsaturados (AGP)?",
    "opciones": [
      "Los AGM tienen un solo doble enlace (ej. ácido oleico C18:1) y los AGP tienen dos o más dobles enlaces (ej. ácido linoleico C18:2)",
      "Los AGM no tienen dobles enlaces y los AGP tienen uno solo",
      "Los AGM solo existen en animales y los AGP solo en minerales",
      "Los AGP tienen siempre configuración trans en la naturaleza"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.23. ¿Cuáles son los dos ácidos grasos poliinsaturados esenciales que deben incorporarse obligatoriamente a través de la dieta?",
    "opciones": [
      "Ácido palmítico (C16:0) y ácido esteárico (C18:0)",
      "Ácido linoleico (C18:2 n-6) y ácido alfa-linolénico (C18:3 n-3)",
      "Ácido oleico (C18:1) y ácido palmitoleico",
      "Ácido araquídico y ácido butírico"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.24. ¿Qué ácidos grasos importantes puede sintetizar nuestro organismo a partir de los ácidos grasos esenciales linoleico y alfa-linolénico?",
    "opciones": [
      "Ácido palmítico y ácido esteárico",
      "Celulosa y almidón",
      "Ácido araquidónico (a partir del linoleico), así como EPA (C20:5 n-3) y DHA (C22:6 n-3)",
      "Colesterol y vitamina D directamente"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.25. ¿Qué describe la configuración cis frente a la configuración trans en un ácido graso insaturado?",
    "opciones": [
      "El número total de átomos de carbono de la cadena",
      "La presencia o ausencia de un grupo fosfato",
      "El peso molecular del glicerol unido al ácido graso",
      "La orientación de los átomos de hidrógeno respecto al doble enlace: cis = en el mismo lado (forma doblada) y trans = en el lado opuesto (forma recta)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.26. ¿Qué proceso tecnológico e industrial se utiliza para transformar ácidos grasos insaturados cis en grasas parcialmente saturadas con configuración trans?",
    "opciones": [
      "La hidrogenación (añadiendo hidrógeno y aplicando tratamiento térmico intenso)",
      "La pasteurización en frío",
      "La fermentación láctica",
      "La liofilización al vacío"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.27. ¿Cómo se forman los ácidos grasos trans de origen natural presentes en la leche, mantequilla o carne de rumiantes?",
    "opciones": [
      "Por fritura industrial a altas temperaturas",
      "Por hidrogenación natural debido a la fermentación bacteriana en el compartimento gástrico de los rumiantes",
      "Por exposición directa a la luz solar",
      "Por oxidación espontánea de las proteínas musculares"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.28. ¿A qué problemas de salud se asocia un consumo elevado de ácidos grasos trans?",
    "opciones": [
      "Aumentan el colesterol HDL y protegen frente a la aterogénesis",
      "Mejoran la sensibilidad a la insulina y previenen alergias",
      "Aumento del riesgo de enfermedades cardiovasculares, diabetes mellitus tipo 2, síndrome metabólico, alteración del perfil lipídico, algunas alergias y cáncer",
      "Únicamente a una ligera pérdida de vitamina C"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.29. ¿Por qué los ácidos grasos son moléculas tan energéticas en comparación con los glúcidos?",
    "opciones": [
      "Porque contienen mayor cantidad de oxígeno que de hidrógeno",
      "Porque se absorben sin pasar por el intestino",
      "Porque contienen enlaces peptídicos de alta energía",
      "Porque su elevado contenido en hidrógenos permite que se oxiden en mayor medida que los glúcidos y otros compuestos menos reducidos"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.30. ¿Por qué los triglicéridos de cadena media (con ácidos grasos de longitud máxima de 12 carbonos) se utilizan en fórmulas enterales para personas con alteraciones gastrointestinales?",
    "opciones": [
      "Porque no necesitan ser hidrolizados y pueden absorberse y pasar directamente al hígado para ser oxidados",
      "Porque aportan 0 kcal por gramo",
      "Porque se transforman en fibra insoluble en el estómago",
      "Porque solo se transportan mediante quilomicrones de gran tamaño"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.31. Además de su papel energético, ¿qué otras funciones desempeñan los triglicéridos en la alimentación?",
    "opciones": [
      "Impiden la absorción de vitaminas liposolubles",
      "Mejoran la palatabilidad de los alimentos y contribuyen a aumentar la sensación de saciedad",
      "Actúan como enzimas catalizadoras en el plasma",
      "Sustituyen la función estructural de los aminoácidos esenciales"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.32. ¿Qué dos tipos de moléculas forman las lipoproteínas encargadas de transportar los lípidos en sangre?",
    "opciones": [
      "Glucosa y ácidos nucleicos",
      "Vitaminas hidrosolubles y minerales",
      "Proteínas denominadas apoproteínas (Apo, sintetizadas principalmente en el hígado) y lípidos (TG de cadena larga, fosfolípidos, colesterol esterificado y no esterificado)",
      "Exclusivamente triglicéridos de cadena corta y agua"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.33. ¿Qué enzima y receptores hepáticos determinan el catabolismo de los quilomicrones (QM) y las VLDL?",
    "opciones": [
      "La amilasa pancreática y los transportadores GLUT5",
      "La pepsina gástrica y el factor intrínseco",
      "La lactasa intestinal y los canales SGLT1",
      "La lipoproteína lipasa (LPL) y los receptores hepáticos RLDL y LRP-1"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.34. ¿Cuál es el orden correcto de las principales lipoproteínas de MAYOR a MENOR tamaño (y de menor a mayor densidad)?",
    "opciones": [
      "Quilomicrones (QM) > VLDL > IDL > LDL > HDL",
      "HDL > LDL > IDL > VLDL > Quilomicrones (QM)",
      "LDL > HDL > VLDL > Quilomicrones (QM) > IDL",
      "VLDL > Quilomicrones (QM) > HDL > LDL > IDL"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.35. ¿Dónde se forman los quilomicrones (QM) y cuál es su función principal?",
    "opciones": [
      "Se forman en el hígado para transportar colesterol hacia la bilis",
      "Se forman en la mucosa intestinal y transportan triglicéridos exógenos (de la dieta), fosfolípidos, colesterol y apoproteínas a los tejidos",
      "Se forman en el tejido adiposo para eliminar ácidos grasos por la orina",
      "Se forman en los glóbulos rojos para transportar oxígeno"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.36. ¿Qué diferencia a las VLDL de los quilomicrones en cuanto al origen de los triglicéridos que transportan?",
    "opciones": [
      "Las VLDL transportan triglicéridos exógenos del intestino y los QM transportan triglicéridos endógenos",
      "Las VLDL no transportan triglicéridos, solo vitamina K",
      "Las VLDL se forman en el hígado y transportan triglicéridos de origen endógeno hacia el tejido muscular y adiposo",
      "Ambos se sintetizan exclusivamente en el páncreas"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.37. ¿Por qué las lipoproteínas de baja densidad (LDL) se conocen popularmente como «colesterol malo»?",
    "opciones": [
      "Porque recogen el colesterol de las arterias y lo eliminan por la bilis",
      "Porque tienen una vida media de solo unos segundos",
      "Porque impiden la oxidación de otros lípidos",
      "Porque transportan colesterol a los tejidos, tienen vida media larga, se oxidan con facilidad y presentan gran capacidad aterogénica al acumularse en las arterias"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.38. ¿Qué funciones protectoras caracterizan a las lipoproteínas de alta densidad (HDL o «colesterol bueno»)?",
    "opciones": [
      "Realizan el «transporte reverso» del colesterol desde los tejidos al hígado para su eliminación biliar, inhiben la oxidación de LDL y tienen capacidad antiinflamatoria y antitrombótica",
      "Depositan triglicéridos exógenos directamente en las paredes arteriales",
      "Favorecen la formación de placas de ateroma y trombos",
      "Se convierten en quilomicrones tras pasar por el hígado"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.39. ¿Qué ácido graso monoinsaturado contribuye a elevar la concentración plasmática de colesterol HDL?",
    "opciones": [
      "Ácido palmítico",
      "Ácido oleico",
      "Ácido elaídico (trans)",
      "Ácido esteárico"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.40. ¿Qué rasgo singular distingue a la lipoproteína(a) o Lp(a) del resto de lipoproteínas?",
    "opciones": [
      "Es la lipoproteína más protectora frente al infarto",
      "Carece completamente de apolipoproteínas",
      "No se define por su densidad (similar a las LDL), sino por la presencia de apo(a), y su concentración se correlaciona directamente con el riesgo de aterotrombosis",
      "Solo transporta ácidos grasos de cadena corta"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.41. Además de C, H y O, ¿qué otros elementos o moléculas pueden contener los lípidos complejos?",
    "opciones": [
      "Únicamente sodio y cloro",
      "Exclusivamente hierro y calcio",
      "Solo agua y dióxido de carbono",
      "Nitrógeno, azufre, fósforo u otras moléculas como glúcidos"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.42. ¿Qué tipos de moléculas componen un glicerolípido y qué dos subgrupos origina?",
    "opciones": [
      "Una molécula de glicerina esterificada a dos ácidos grasos y a un grupo glúcido (gliceroglucolípidos) o un grupo fosfato (glicerofosfolípidos)",
      "Una molécula de colesterol unida a tres aminoácidos",
      "Tres moléculas de glicerina unidas a un solo ácido graso",
      "Un anillo de ciclopentano unido a dos pentosas"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.43. Dentro de los esfingolípidos, ¿qué funciones desempeñan los esfingoglucolípidos (cerebrósidos y gangliósidos)?",
    "opciones": [
      "Almacenamiento energético masivo en el tejido adiposo",
      "Reconocimiento de superficies celulares (forman el glucocálix junto a glucoproteínas), especificidad tisular y de grupo sanguíneo, y transmisión del impulso nervioso",
      "Emulsión de grasas en el duodeno",
      "Transporte de triglicéridos desde el hígado al músculo"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.44. ¿Qué ejemplos de sustancias importantes para el ser humano pertenecen al grupo de los terpenos o isoprenoides (derivados del isopreno)?",
    "opciones": [
      "Triglicéridos, fosfolípidos y esfingomielinas",
      "Ácidos biliares y hormonas sexuales exclusivamente",
      "Vitaminas A, K y E, carotenos, limoneno (cítricos), beta-cariofileno (aroma especiado) y linalool (lavanda)",
      "Prostaglandinas, tromboxanos y leucotrienos"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.45. ¿Qué son las prostaglandinas y a qué grupo de lípidos insaponificables pertenecen?",
    "opciones": [
      "Lípidos simples formados por 6 carbonos del grupo de los céridos",
      "Esteroles vegetales exclusivos del aceite de oliva",
      "Glicerolípidos que contienen un grupo fosfato",
      "Sustancias lipídicas mediadoras derivadas de ácidos grasos de 20 carbonos con un anillo de ciclopentano, pertenecientes al grupo de los eicosanoides (junto a tromboxanos y leucotrienos/prostaciclinas)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.46. ¿A qué grupo de lípidos insaponificables pertenecen los fitoesteroles y las hormonas esteroideas?",
    "opciones": [
      "Esteroides",
      "Terpenos o isoprenoides",
      "Eicosanoides",
      "Céridos"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.47. En el caso práctico sobre prevención de la aterogénesis, ¿qué alimentos son los MÁS aconsejados para reducir el c-LDL y triglicéridos o elevar el c-HDL?",
    "opciones": [
      "Embutidos, bollería industrial, salsas comerciales y snacks",
      "Alimentos ricos en ácidos grasos monoinsaturados (aceite de oliva) y poliinsaturados (frutos secos, pescados, aceite de girasol)",
      "Manteca de cerdo, quesos curados grasos y aceites de palma",
      "Margarinas con grasas parcialmente hidrogenadas"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.48. ¿Por qué la industria alimentaria utiliza con frecuencia grasas saturadas (incluyendo vegetales como aceite de palma o manteca de cacao)?",
    "opciones": [
      "Porque son siempre líquidas a cualquier temperatura",
      "Porque reducen drásticamente el colesterol LDL",
      "Porque son más estables, resistentes a la oxidación (conservan mejor sabor y olor) y ofrecen alta palatabilidad",
      "Porque aportan solo 2 kcal por gramo"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.49. ¿Cuáles son las principales fuentes alimentarias de ácidos grasos poliinsaturados omega-3?",
    "opciones": [
      "Mantequilla, embutidos y carnes rojas",
      "Bollería industrial y aceite de palma",
      "Azúcar refinado y harinas blancas",
      "Semillas y aceites de semillas, nueces, pescado azul, aceite de pescado y leche materna"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.50. Según la tabla de recomendaciones dietéticas del Tema 5, ¿qué porcentaje del valor calórico total (VCT) deben aportar los lípidos totales y cuál es el límite para las grasas saturadas?",
    "opciones": [
      "Lípidos totales: 30-35% del VCT; Grasas saturadas: menos del 10% (generalmente 6-10%)",
      "Lípidos totales: 10-15% del VCT; Grasas saturadas: 20-25%",
      "Lípidos totales: 50-55% del VCT; Grasas saturadas: 15-20%",
      "Lípidos totales: menos del 10% del VCT; Grasas saturadas: 0%"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.51. Según las recomendaciones dietéticas para grasas insaturadas del Tema 5, ¿qué porcentajes del VCT corresponden a ácidos grasos monoinsaturados (AGM) y poliinsaturados (AGP)?",
    "opciones": [
      "Monoinsaturados: 5-8%; Poliinsaturados: 20-25%",
      "Monoinsaturados: 15-20% (sobre todo de aceite de oliva); Poliinsaturados: 6-11%",
      "Monoinsaturados: menos del 5%; Poliinsaturados: más del 30%",
      "Monoinsaturados: 10%; Poliinsaturados: 1%"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.52. ¿Qué recomendaciones específicas se establecen para omega-3 (alfa-linolénico), omega-6 (linoleico), EPA+DHA y la relación ω6/ω3?",
    "opciones": [
      "ω3: 20 g/día; ω6: 2 g/día; EPA+DHA: 5 g/día; relación ω6/ω3: 1/10",
      "ω3: 10 g/día; ω6: 2 g/día; EPA+DHA: 25 mg/día; relación ω6/ω3: 20/1",
      "ω3 alfa-linolénico: 2 g/día (0,5-2% VCT); ω6 linoleico: 10 g/día (2,5-9% VCT); EPA+DHA: 250 mg/día; relación ω6/ω3: 4/1 - 5/1",
      "No existe ninguna recomendación cuantitativa para ω3 ni para EPA+DHA"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.53. ¿Cuál es el límite máximo recomendado para el consumo de grasas trans y de colesterol dietético según la tabla del Tema 5?",
    "opciones": [
      "Grasas trans: < 10% del VCT; Colesterol: < 1.000 mg/día",
      "Grasas trans: < 5% del VCT; Colesterol: < 600 mg/día",
      "Grasas trans: < 15 g/día; Colesterol: < 50 mg/día",
      "Grasas trans: evitarlas o < 1% del VCT (< 3 g/día); Colesterol: < 300 mg/día (100 mg/1.000 kcal)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.54. ¿Qué consecuencias negativas puede provocar una dieta MUY DEFICITARIA en grasas?",
    "opciones": [
      "Disminución de los niveles de energía, reducción de la capacidad física, aumento de la degradación proteica y carencia de nutrientes",
      "Aumento exclusivo de las reservas de glucógeno hepático",
      "Elevación saludable de las vitaminas liposolubles A, D, E y K",
      "Aumento inmediato de la masa muscular sin necesidad de ejercicio"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 5",
    "pregunta": "5.55. ¿Con qué patologías se relaciona el consumo EXCESIVO de grasas en la dieta?",
    "opciones": [
      "Únicamente con el déficit de hierro y la anemia ferropénica",
      "Con la obesidad, el síndrome metabólico, la aterogénesis y algunos tipos de cáncer",
      "Exclusivamente con la intolerancia a la lactosa",
      "Con el aumento de la fibrinólisis protectora"
    ],
    "correcta": 1
  },{
    "tema": "Unidad 6",
    "pregunta": "6.1. Las proteínas…",
    "opciones": [
      "Están compuestas por C, H, O y N, aunque también pueden contener otros elementos.",
      "Se forman por la unión de aminoácidos mediante enlace peptídico.",
      "Son biomoléculas de elevado peso molecular (macromoléculas).",
      "Todas las respuestas anteriores son correctas."
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.2. La conformación beta (β) forma parte de la estructura…",
    "opciones": [
      "Primaria de las proteínas.",
      "Secundaria de las proteínas.",
      "Terciaria de las proteínas.",
      "Cuaternaria de las proteínas."
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.3. En relación a los aminoácidos…",
    "opciones": [
      "Los aminoácidos fenilalanina, leucina, lisina y metionina pertenecen al grupo de aminoácidos no esenciales.",
      "Los aminoácidos alanina, asparagina, ácido aspártico y ácido glutámico pertenecen al grupo de aminoácidos esenciales.",
      "La histidina, serina y triptófano pertenecen al grupo de aminoácidos no esenciales.",
      "Ninguna de las respuestas anteriores es correcta."
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.4. Según su forma tridimensional, las proteínas se diferencian en…",
    "opciones": [
      "Esenciales o indispensables, condicionalmente esenciales y no esenciales o dispensables.",
      "Proteínas fibrosas, globulares y mixtas.",
      "Proteínas completas e incompletas.",
      "Proteínas simples u holoproteínas y proteínas conjugadas o heteroproteínas."
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.5. En relación a las esferoproteínas (globulares) de origen animal…",
    "opciones": [
      "Protegen y soportan los tejidos (forman parte el pelo, piel, uñas).",
      "Son insolubles debido a su estructura molecular.",
      "Engloban una proporción alta de aminoácidos esenciales.",
      "Todas las respuestas anteriores son correctas."
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.6. En cuanto a la digestión de las proteínas…",
    "opciones": [
      "La principal vía para eliminar el nitrógeno proteico es la urea en la orina.",
      "La mayoría de aminoácidos serán utilizados como combustible.",
      "El organismo no necesita degradar las proteínas de la dieta en aminoácidos para poder aprovecharlas.",
      "Ninguna de las respuestas anteriores es correcta."
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.7. El valor nutritivo de las proteínas (VN)…",
    "opciones": [
      "Depende de la cantidad y proporción de aminoácidos no esenciales de la proteína en relación a los necesarios para la síntesis de proteínas en humanos.",
      "Ayuda a conocer la capacidad de una proteína para satisfacer las necesidades de oxígeno de una persona.",
      "Para conocerlo, se utiliza el índice de aminoácidos indispensables digestibles (DIAAS).",
      "Ninguna de las respuestas anteriores es correcta."
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.8. En relación a las proteínas de origen vegetal…",
    "opciones": [
      "Es recomendable que su consumo suponga la mitad de las proteínas totales de la dieta por sus grandes beneficios para nuestra salud.",
      "Suelen ser de mayor tamaño y con mayor número de aminoácidos, por lo que son más difíciles de digerir.",
      "Se suele considerar que las de origen vegetal son de “mejor” calidad nutricional.",
      "Todas las respuestas anteriores son correctas."
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.9. La recomendación general de la OMS/FAO establece para adultos sanos un valor de referencia de…",
    "opciones": [
      "0,2 g/kg/día (proteína de alto valor biológico) y 1,5 g/kg/día (dietas mixtas).",
      "1,5 g/kg/día (proteína de alto valor biológico) y 0,5 g/kg/día (dietas mixtas).",
      "2 g/kg/día (proteína de alto valor biológico) y 1,5 g/kg/día (dietas mixtas).",
      "0,8 g/kg/día (proteína de alto valor biológico) y 1,0 g/kg/día (dietas mixtas)."
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.10. En relación al periodo de embarazo y la lactancia…",
    "opciones": [
      "En embarazos múltiples, las necesidades proteicas serán menores.",
      "El requerimiento de proteínas se ve aumentado debido al desarrollo de nuevos tejidos, además de la segregación de la leche materna.",
      "La EFSA (European Food Safety Authority) recomienda un valor adicional de 28 g/día en el primer trimestre, 9 g/día en el segundo y 1 g/día en el tercer trimestre de gestación.",
      "Ninguna de las respuestas anteriores es correcta."
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.11. Además de carbono (C), hidrógeno (H), oxígeno (O) y nitrógeno (N), ¿qué otros elementos pueden contener algunas proteínas?",
    "opciones": [
      "Azufre (S) y fósforo (P)",
      "Únicamente sodio (Na) y cloro (Cl)",
      "Exclusivamente potasio (K) y flúor (F)",
      "Ningún otro elemento químico"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.12. ¿De qué término griego procede la palabra «proteína» y cuál es su significado?",
    "opciones": [
      "De lipos, que significa reserva energética",
      "De proteios, que significa primordial, fundamental o primario",
      "De glykos, que significa dulce",
      "De peptos, que significa insoluble"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.13. ¿Qué componente de la estructura general de un aminoácido es el responsable de la diversidad entre los aproximadamente 20 aminoácidos proteinogénicos?",
    "opciones": [
      "El grupo amino (-NH2)",
      "El grupo carboxilo o ácido (-COOH)",
      "La cadena lateral o grupo -R",
      "El átomo de hidrógeno unido al carbono alfa"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.14. En la estructura secundaria de las proteínas, ¿qué diferencia a la hélice alfa (α) de la conformación beta (β)?",
    "opciones": [
      "La hélice alfa carece de puentes de hidrógeno y la conformación beta solo usa enlaces iónicos",
      "La hélice alfa solo existe en vegetales y la conformación beta solo en animales",
      "La conformación beta es helicoidal y la hélice alfa tiene forma de zigzag",
      "En la hélice alfa los puentes de hidrógeno se forman entre aminoácidos de la misma cadena, mientras que en la conformación beta (lámina plegada en zigzag) se establecen entre cadenas diferentes"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.15. ¿Cómo se denomina el proceso por el cual una proteína pierde su estructura terciaria y sus propiedades biológicas a causa del calor (cocción) o variaciones de pH?",
    "opciones": [
      "Desnaturalización",
      "Saponificación",
      "Hidrogenación",
      "Descarboxilación"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.16. ¿Qué caracteriza a la estructura cuaternaria de las proteínas?",
    "opciones": [
      "La secuencia lineal simple de aminoácidos",
      "La unión mediante enlaces no covalentes de varias cadenas peptídicas con estructura terciaria llamadas protómeros (entre 2 y 60)",
      "El plegamiento de un único aminoácido sobre sí mismo",
      "La pérdida de la estructura globular por acción del calor"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.17. Según la clasificación de Laidlaw y Kopple (1987), ¿qué nueve aminoácidos son esenciales o indispensables?",
    "opciones": [
      "Alanina, asparagina, ácido aspártico, ácido glutámico, serina, glicina, prolina, tirosina y cisteína",
      "Arginina, cisteína, glutamina, glicina, prolina, tirosina, alanina, serina y valina",
      "Fenilalanina, histidina, isoleucina, leucina, lisina, metionina, treonina, triptófano y valina",
      "Leucina, isoleucina, valina, alanina, glicina, prolina, serina, taurina y creatina"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.18. ¿Qué grupo de aminoácidos se clasifica como condicionalmente esenciales (o semiesenciales) según Laidlaw y Kopple?",
    "opciones": [
      "Fenilalanina, triptófano, lisina y metionina",
      "Alanina, asparagina, ácido aspártico, ácido glutámico y serina",
      "Leucina, isoleucina, valina y treonina",
      "Arginina, cisteína, glutamina, glicina, prolina y tirosina"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.19. ¿Cuáles son los cinco aminoácidos no esenciales o dispensables en la clasificación de Laidlaw y Kopple?",
    "opciones": [
      "Alanina, asparagina, ácido aspártico, ácido glutámico y serina",
      "Arginina, glutamina, glicina, prolina y tirosina",
      "Histidina, lisina, metionina, treonina y valina",
      "Fenilalanina, isoleucina, leucina, triptófano y cisteína"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.20. Atendiendo a su composición química, ¿cómo se diferencian las holoproteínas de las heteroproteínas?",
    "opciones": [
      "Las holoproteínas son siempre vegetales y las heteroproteínas son siempre animales",
      "Las holoproteínas (simples) están compuestas exclusivamente por aminoácidos, mientras que las heteroproteínas (conjugadas) contienen aminoácidos y una sustancia no proteica llamada grupo prostético",
      "Las holoproteínas contienen lípidos y las heteroproteínas carecen de nitrógeno",
      "Las heteroproteínas no poseen enlaces peptídicos"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.21. Dentro de las holoproteínas, ¿qué ejemplos pertenecen a proteínas globulares y cuáles a proteínas fibrosas?",
    "opciones": [
      "Globulares: colágeno y queratina; Fibrosas: albúmina e insulina",
      "Globulares: actina y miosina; Fibrosas: enzimas y prolactina",
      "Globulares: albúmina, insulina, hormona del crecimiento, prolactina y enzimas; Fibrosas: colágeno, queratina, elastinas, actina y miosina",
      "Globulares: caseína y hemoglobina; Fibrosas: inmunoglobulinas e histonas"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.22. Según la naturaleza de su grupo prostético, ¿a qué tipo de heteroproteínas pertenecen la caseína, la hemoglobina y las inmunoglobulinas respectivamente?",
    "opciones": [
      "Lipoproteína, nucleoproteína y metaloproteína",
      "Glucoproteína, fosfoproteína y cromoproteína",
      "Nucleoproteína, lipoproteína y fosfoproteína",
      "Fosfoproteína (fosfato), cromoproteína porfirínica (pigmento) y glucoproteína (glúcido)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.23. Dentro de las proteínas de origen animal, ¿qué tipo corresponde al colágeno y la elastina, y dónde se encuentran las protaminas o histonas?",
    "opciones": [
      "Colágeno y elastina son escleroproteínas (fibrosas); las protaminas o histonas se encuentran, por ejemplo, en las huevas de pescado",
      "Colágeno y elastina son esferoproteínas; las protaminas solo existen en la leche",
      "Colágeno y elastina son protaminas; las histonas forman el pelo y las uñas",
      "Todas ellas son proteínas exclusivas de los cereales"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.24. Entre las proteínas de origen vegetal presentes en cereales, ¿qué dos proteínas forman el gluten?",
    "opciones": [
      "Zeína y caseína",
      "Gliadina (prolamina) y glutenina (glutelina)",
      "Albúmina y globulina",
      "Actina y miosina"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.25. ¿Qué ocurre en el estómago al iniciarse la digestión de las proteínas?",
    "opciones": [
      "Actúan la tripsina y la quimiotripsina liberando glucosa",
      "Se absorben las proteínas completas sin sufrir cambios",
      "El ácido clorhídrico desnaturaliza las proteínas y activa el pepsinógeno a pepsina, liberando péptidos y algunos aminoácidos libres",
      "Se produce el ciclo de la urea para excretar el nitrógeno"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.26. En el duodeno y yeyuno, ¿qué enzimas del jugo pancreático continúan la digestión de las proteínas?",
    "opciones": [
      "Amilasa salival y lactasa",
      "Pepsina y lipoproteína lipasa",
      "Sacarasa y maltasa",
      "Endopeptidasas (tripsina y quimiotripsina) y exopeptidasas (A y B)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.27. ¿En qué consiste el «recambio proteico» en el organismo?",
    "opciones": [
      "Es el mecanismo constante de síntesis y degradación de las propias proteínas corporales para reutilizarlas, siendo una de las principales causas del consumo energético en reposo",
      "Es la sustitución de las proteínas animales por hidratos de carbono en el intestino",
      "Es la eliminación directa de aminoácidos intactos por el sudor",
      "Es la conversión de fibra dietética en aminoácidos esenciales"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.28. ¿Qué sucede con el resto cetoácido de los aminoácidos cuando hay un déficit de glúcidos frente a cuando hay un exceso de ingesta proteica sin necesidad energética?",
    "opciones": [
      "En ambos casos se elimina intacto por la bilis",
      "En déficit de glúcidos genera energía; en exceso proteico sin necesidad energética puede transformarse en grasa que se almacena",
      "Se almacena en forma de proteína de reserva ilimitada en el páncreas",
      "Se convierte directamente en vitaminas del grupo B"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.29. ¿Qué aminas biógenas con importante actividad biológica se forman a partir de la histidina y del triptófano respectivamente?",
    "opciones": [
      "Creatinina y colina",
      "Glutamato y glicina",
      "Histamina (a partir de histidina por descarboxilación) y serotonina (a partir de triptófano)",
      "Óxido nítrico y melanina"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.30. ¿Qué aminoácido desempeña funciones metilantes clave para formar moléculas como la creatinina o la colina, y qué dos aminoácidos actúan en la neurotransmisión?",
    "opciones": [
      "Lisina como metilante; valina y leucina como neurotransmisores",
      "Prolina como metilante; serina y alanina como neurotransmisores",
      "Triptófano como metilante; fenilalanina y tirosina como neurotransmisores",
      "Metionina en funciones metilantes; glutamato y glicina en funciones de neurotransmisión"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.31. ¿Cuál de los siguientes grupos corresponde a trastornos congénitos del metabolismo de los aminoácidos?",
    "opciones": [
      "Fenilcetonuria, cistinuria, homocistinuria, tirosinemia, acidemia orgánica y enfermedades del ciclo de la urea",
      "Aterogénesis, hipercolesterolemia familiar y diabetes tipo 2",
      "Intolerancia a la lactosa y enfermedad celíaca únicamente",
      "Escorbuto, raquitismo y beriberi"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.32. En un organismo con un buen equilibrio nutricional, ¿qué porcentaje máximo de energía suele proceder de la combustión de proteínas (4 kcal/g)?",
    "opciones": [
      "Entre el 40% y el 50%",
      "No más de un 15-20% de dicha energía",
      "Exactamente el 0% en todas las circunstancias",
      "Más del 60%"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.33. Relaciona correctamente los siguientes ejemplos de proteínas con su función principal: hemoglobina/albúmina, actina/miosina y anticuerpos.",
    "opciones": [
      "Hemoglobina/albúmina: contráctil; Actina/miosina: defensiva; Anticuerpos: transporte",
      "Hemoglobina/albúmina: energética; Actina/miosina: reguladora; Anticuerpos: plástica",
      "Hemoglobina/albúmina: transporte; Actina/miosina: contráctil; Anticuerpos: defensiva",
      "Todas ellas cumplen exclusivamente función de reserva"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.34. ¿Qué mide el Valor Biológico (VB) de una proteína y cuál es su fórmula?",
    "opciones": [
      "La proporción de nitrógeno ingerido que se elimina por heces: VB = (N fecal / N ingerido) × 100",
      "La cantidad total de gramos de proteína por cada 100 g de alimento",
      "La digestibilidad exclusiva en el estómago: VB = (N gástrico / N total) × 100",
      "La proporción de nitrógeno absorbido que es retenido por el organismo: VB = (N retenido / N absorbido) × 100"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.35. ¿Qué indica el Coeficiente de Digestibilidad (CD) y qué valores habituales presentan las proteínas animales frente a las vegetales?",
    "opciones": [
      "Mide la proporción de nitrógeno proteico absorbido respecto al ingerido; es > 90% en proteínas animales y del 70-90% en vegetales (excepto soja y legumbres > 90%)",
      "Mide el porcentaje de agua de la proteína; es siempre del 50% en animales y 100% en vegetales",
      "Mide únicamente el nitrógeno eliminado por la orina",
      "Es siempre más alto en cereales refinados que en huevos o carnes"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.36. ¿Qué diferencia al Coeficiente de Digestibilidad Verdadera (CDV) del Coeficiente de Digestibilidad (CD) aparente?",
    "opciones": [
      "El CDV no tiene en cuenta las pérdidas fecales",
      "El CDV tiene en cuenta que parte del nitrógeno excretado por las heces es endógeno (no solo el no absorbido de la dieta)",
      "El CDV solo se calcula en deportistas de fuerza",
      "El CDV se expresa en gramos por litro de orina"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.37. ¿Qué mide la Utilización Neta Proteica (UNP) y qué valor corresponde a una proteína de óptima calidad?",
    "opciones": [
      "Mide el porcentaje de aminoácidos no esenciales; óptimo = 10",
      "Mide el nitrógeno excretado en el sudor; óptimo = 50",
      "Mide la proporción de nitrógeno consumido que queda retenido en el organismo (UNP = N retenido / N ingerido × 100); una proteína de óptima calidad tiene un UNP de 100",
      "Mide la cantidad de urea en sangre; óptimo = 0"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.38. ¿Qué evalúa el índice PDCAAS, cuál es su fórmula y cuál es la puntuación máxima que puede recibir una proteína?",
    "opciones": [
      "Evalúa solo la grasa asociada a la proteína; puntuación máxima de 100",
      "Evalúa la velocidad de masticación; puntuación máxima de 10",
      "Evalúa solo el nitrógeno urinario; puntuación máxima de 5,0",
      "Combina el cómputo químico y la digestibilidad proteica [PDCAAS = (CQ × CD) / 100]; su cifra máxima es 1,0 (y 0 si carece totalmente de un aminoácido esencial)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.39. ¿Por qué el método DIAAS (Índice de Aminoácidos Indispensables Digestibles) resulta actualmente preferible al PDCAAS?",
    "opciones": [
      "Porque emplea la digestibilidad de cada aminoácido en el íleon (la parte más fiable), superando la limitación del PDCAAS que asumía igual digestibilidad a lo largo de todo el intestino",
      "Porque no requiere conocer la composición en aminoácidos esenciales",
      "Porque solo se aplica a proteínas de origen animal",
      "Porque sustituye el concepto de nitrógeno por el de colesterol"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.40. ¿Qué dos proteínas se utilizan clásicamente como proteínas de referencia por presentar un Valor Biológico (VB) de 100?",
    "opciones": [
      "Pan blanco y cacahuete",
      "Leche humana y huevo de gallina",
      "Arroz refinado y patatas",
      "Trigo entero y guisantes"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.41. ¿Qué porcentaje aproximado de nitrógeno contiene una proteína y qué factor de conversión se utiliza para calcular el nitrógeno ingerido?",
    "opciones": [
      "Contiene un 50% de nitrógeno (1 g por cada 2 g de proteína)",
      "Contiene un 5% de nitrógeno (1 g por cada 20 g de proteína)",
      "Contiene aproximadamente un 16% de nitrógeno (1 g de nitrógeno por cada 6,25 g de proteína)",
      "Contiene un 30% de nitrógeno (1 g por cada 3,3 g de proteína)"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.42. Según la figura de fuentes alimentarias de proteína en España (1991 vs 2011), ¿qué tendencia se observa en la ingesta diaria de proteínas y qué grupo sigue siendo la principal fuente?",
    "opciones": [
      "Disminuyó de 99 g/d a 60 g/d y la principal fuente son las frutas",
      "Se mantuvo en 50 g/d y la principal fuente son las legumbres (40%)",
      "Desapareció el consumo de lácteos y pescados en 2011",
      "Aumentó de 94 g/d (14% kcal) en 1991 a 99 g/d (16% kcal) en 2011, siendo las carnes la principal fuente (33% en 1991 y 30% en 2011)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.43. ¿Qué alimentos de origen vegetal presentan todos los aminoácidos esenciales en proporción adecuada para ser considerados proteínas completas o de buena calidad?",
    "opciones": [
      "Soja y derivados (como el tofu), garbanzos, algunos tipos de alubias, quinoa, pistachos y amaranto",
      "Únicamente el pan blanco y el azúcar de caña",
      "Solo las manzanas y las peras",
      "Ningún alimento vegetal contiene todos los aminoácidos esenciales"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.44. ¿Por qué las proteínas vegetales pueden presentar una digestibilidad ligeramente menor y cómo puede mejorarse?",
    "opciones": [
      "Por su exceso de colesterol; se mejora friéndolas en manteca",
      "Por la presencia de fibra y antinutrientes; se puede aumentar mediante la cocción y otras técnicas como el remojo previo",
      "Porque carecen de enlaces peptídicos; no es posible mejorarla",
      "Por su alto contenido en lactosa; se mejora añadiendo sal"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.45. Respecto a las proteínas completas e incompletas, ¿qué afirmación es correcta sobre los ultraprocesados animales y la complementación proteica?",
    "opciones": [
      "Todo alimento de origen animal, incluidos salchichas, fiambres o surimi, siempre tiene proteína completa",
      "Las legumbres y cereales deben ingerirse obligatoriamente en el mismo plato y en la misma cucharada para complementarse",
      "Alimentos animales ultraprocesados como salchichas, fiambre o surimi no tienen proteína completa; además, la complementación proteica puede realizarse a lo largo del día y no necesariamente en la misma comida",
      "La proteína de las legumbres solo puede complementarse con suplementos sintéticos"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.46. En una dieta vegetariana (Caso práctico 1), ¿qué aminoácido suele ser limitante en las legumbres (como las lentejas) y cuál en los cereales (como el trigo o el arroz)?",
    "opciones": [
      "En las legumbres es la glucosa y en los cereales es el almidón",
      "En las legumbres es la lisina y en los cereales es la metionina",
      "En ambos grupos el único aminoácido limitante es la alanina",
      "En las legumbres es limitante la metionina y en los cereales es limitante la lisina"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.47. Según la Tabla 1 de calidad proteica (VB), ¿qué alimento vegetal presenta un Valor Biológico (VB) de 86, incluso superior al de la carne (74) o el pescado (76)?",
    "opciones": [
      "El arroz integral",
      "El pan blanco",
      "El cacahuete",
      "Las patatas"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.48. ¿Qué patología citada en el Tema 6 requiere habitualmente un aporte MENOR de proteínas respecto a las recomendaciones generales?",
    "opciones": [
      "El embarazo múltiple",
      "La insuficiencia renal",
      "El crecimiento infantil normal",
      "La práctica de deportes de fuerza"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.49. Durante el embarazo, ¿qué valores adicionales de proteína recomienda la EFSA para el primer, segundo y tercer trimestre de gestación?",
    "opciones": [
      "28 g/día en el primero, 9 g/día en el segundo y 1 g/día en el tercero",
      "10 g/día fijos durante los tres trimestres",
      "1 g/día en el primer trimestre, 9 g/día en el segundo y 28 g/día en el tercer trimestre",
      "No recomienda ningún incremento hasta después del parto"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.50. ¿Por qué en los adultos de edades más avanzadas NO disminuyen las necesidades proteicas y qué ingesta suele recomendarse en estudios recientes?",
    "opciones": [
      "Porque se detiene completamente el recambio proteico hepático e intestinal",
      "Porque deben reducir la ingesta a 0,4 g/kg/día para evitar ganar músculo",
      "Porque su organismo deja de utilizar proteínas para renovar tejidos",
      "Porque existe un mayor recambio hepático e intestinal y mayor catabolismo proteico; deben consumir mínimo 0,8 g/kg/día y estudios muestran que 1 g/kg/día mantiene el balance nitrogenado y estimula la masa muscular"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.51. En el Caso práctico 2 (Antonio), si ingiere 80 g de proteína al día, ¿cuántos gramos de nitrógeno ingerido le corresponden según la fórmula N ingerido = proteínas (g) / 6,25?",
    "opciones": [
      "12,8 g de nitrógeno ingerido",
      "80 g de nitrógeno ingerido",
      "500 g de nitrógeno ingerido",
      "6,25 g de nitrógeno ingerido"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.52. Si al calcular el balance nitrogenado estimado [BN = N ingerido - (N ureico urinario + 4)] se obtiene un resultado negativo (por ejemplo, BN = -3,34 en el Caso práctico 2), ¿qué indica?",
    "opciones": [
      "Un aumento rápido de la masa muscular",
      "Un deterioro en la composición corporal de la masa magra (pérdida muscular / balance proteico insuficiente)",
      "Un equilibrio nutricional perfecto",
      "Un exceso tóxico de ingesta proteica"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.53. ¿Cuál es el rango general de ingesta proteica diaria recomendada para personas deportistas?",
    "opciones": [
      "De 0,5 a 0,7 g/kg/día",
      "Exactamente 0,8 g/kg/día igual que en población sedentaria",
      "De 1,2 a 1,8-2 g/kg/día aproximadamente, de forma individualizada",
      "Más de 3,5 g/kg/día en todos los casos"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.54. En deportistas de fuerza y ganancia de masa muscular, ¿cuál es el límite superior a partir del cual una mayor ingesta de proteínas NO presenta beneficios y podría causar efectos adversos?",
    "opciones": [
      "A partir de 0,8 g/kg/día",
      "A partir de 1,0 g/kg/día",
      "A partir de 1,2 g/kg/día",
      "Cantidades superiores a 2-2,5 g/kg/día"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 6",
    "pregunta": "6.55. En deportistas que buscan ganar masa muscular, ¿por qué es muy importante mantener llenos los depósitos de glucógeno muscular y de dónde suelen derivar los suplementos proteicos comerciales?",
    "opciones": [
      "Para evitar el catabolismo proteico (si no, habría que subir la proteína hasta un máximo de 2,0 g/kg en lugar de 1,8 g/kg); los suplementos suelen derivar de la leche, huevos o soja, pero no aportan grandes ventajas sobre alimentos naturales",
      "Para impedir la absorción de aminoácidos esenciales; los suplementos derivan exclusivamente de verduras de hoja verde",
      "Porque el glucógeno sustituye a las proteínas en la síntesis muscular; los suplementos son siempre obligatorios",
      "Porque sin suplementos deportivos es imposible cubrir 1,5 g/kg/día con la dieta"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.1. En relación a las vitaminas liposolubles…",
    "opciones": [
      "Incluyen las vitaminas del grupo B, entre otras.",
      "No se excretan por la orina; se excretan con las heces a través de la bilis.",
      "Contienen nitrógeno en su composición.",
      "Todas las respuestas anteriores son correctas."
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.2. La vitamina que incluye los compuestos con actividad biológica del retinol (retinoides) es la vitamina…",
    "opciones": [
      "A.",
      "D.",
      "E.",
      "K."
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.3. Los tocoferoles y tocotrienoles son compuestos que engloba la vitamina…",
    "opciones": [
      "A.",
      "D.",
      "E.",
      "K."
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.4. En relación a las fuentes alimentarias de la vitamina K…",
    "opciones": [
      "Es tóxica a partir de una dosis 10 veces superior a la IDR.",
      "La principal fuente natural es la síntesis cutánea, a partir de un precursor que se encuentra en la piel (7-dehidrocolesterol) por exposición al sol.",
      "Se encuentra de forma natural en muchos alimentos, sobre todo vegetales como legumbres, verduras de hojas verdes (espinaca, brócoli, lechuga, col), … y alimentos de origen animal.",
      "Todas las respuestas anteriores son correctas."
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.5. En relación a la vitamina B2 (riboflavina)…",
    "opciones": [
      "Es sensible a la luz y resistente al calor.",
      "Interviene en la liberación de energía de glúcidos, lípidos y proteínas.",
      "Favorece una correcta salud visual y de la piel. Sensible a la luz y resistente al calor.",
      "Todas las respuestas anteriores son correctas."
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.6. El cromo (Cr), molibdeno (Mo) y manganeso (Mn) son ejemplos de…",
    "opciones": [
      "Microminerales.",
      "Oligoelementos o minerales ultratraza.",
      "Macrominerales.",
      "Elementos traza."
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.7. En relación al magnesio…",
    "opciones": [
      "El exceso no se suele relacionar con efectos adversos graves.",
      "Es el segundo macromineral más abundante en el cuerpo humano.",
      "Su deficiencia es común.",
      "Todas las respuestas anteriores son correctas."
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.8. La ingesta recomendada de potasio es…",
    "opciones": [
      "500-2000 mg/día.",
      "1000-2500 mg/día.",
      "2600-3500 mg/día.",
      "3500-5000 mg/día."
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.9. En relación al hierro…",
    "opciones": [
      "Su deficiencia es muy rara.",
      "La mayor parte se localiza en la glándula tiroides (más del 75%), y el resto se distribuye por el cuerpo (en la sangre, mucosa gástrica y en las glándulas mamarias durante la lactancia).",
      "En caso de exceso, se acumula en diferentes órganos y tejidos, pudiendo desembocar en la enfermedad de Wilson.",
      "Ninguna de las respuestas anteriores es correcta."
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.10. La mayor fuente de flúor se encuentra en…",
    "opciones": [
      "Vísceras.",
      "El agua potable.",
      "Legumbres.",
      "Lácteos."
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.11. ¿Qué son las vitaminas desde el punto de vista químico y nutricional?",
    "opciones": [
      "Sustancias orgánicas complejas, biológicamente activas y necesarias en pequeñas cantidades, que en su mayoría deben aportarse a través de la dieta",
      "Macronutrientes energéticos que aportan 4 kcal por gramo",
      "Compuestos inorgánicos que el organismo sintetiza siempre en cantidades suficientes",
      "Proteínas estructurales de elevado peso molecular"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.12. ¿Qué elementos fisiológicos y dietéticos son necesarios para absorber adecuadamente las vitaminas liposolubles (A, D, E y K)?",
    "opciones": [
      "Únicamente agua y ácido clorhídrico en el estómago",
      "Grasa alimentaria, enzimas pancreáticas y bilis, pasando al sistema linfático unidas a quilomicrones o proteínas plasmáticas",
      "Exclusivamente fibra insoluble y amilasa salival",
      "Un entorno libre de lípidos para evitar su precipitación"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.13. ¿Dónde suelen almacenarse principalmente las vitaminas liposolubles una vez absorbidas (especialmente la vitamina A y E)?",
    "opciones": [
      "En los glóbulos rojos y el plasma exclusivamente",
      "En los huesos y el esmalte dental",
      "En el hígado, el tejido adiposo y el músculo",
      "No se almacenan y se eliminan de inmediato por la orina"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.14. ¿Cuál es la equivalencia correcta en Unidades Internacionales (UI) de las vitaminas A, D y E según la Tabla 1 del Tema 7?",
    "opciones": [
      "1 eq. retinol = 40 UI; 1 μg calciferol = 3,3 UI; 1 μg α-tocoferol = 10 UI",
      "1 eq. retinol = 100 UI; 1 μg calciferol = 1,5 UI; 1 μg α-tocoferol = 40 UI",
      "Todas las vitaminas liposolubles equivalen exactamente a 10 UI por microgramo",
      "1 eq. retinol = 3,3 UI; 1 μg de calciferol = 40 UI; 1 μg de α-tocoferol = 1,5 UI"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.15. Además de su papel en el sistema inmunitario, piel, mucosas, crecimiento y reproducción, ¿qué función básica desempeña la vitamina A?",
    "opciones": [
      "Es esencial en la visión (prevención de la ceguera nocturna) y posee actividad antioxidante",
      "Sintetiza directamente los factores de coagulación sanguínea",
      "Regula la bomba de sodio-potasio en las neuronas",
      "Actúa como principal anión extracelular"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.16. ¿Cómo se encuentran los precursores de la vitamina A en alimentos vegetales y qué características de estabilidad presentan el retinol y los carotenos?",
    "opciones": [
      "En forma de filoquinona; son completamente resistentes al calor y al oxígeno",
      "En forma de carotenoides (β-carotenos con actividad provitamina A); tanto el retinol como los carotenos son termolábiles y sensibles a la oxidación",
      "En forma de ergocalciferol; solo se degradan en medio alcalino",
      "En forma de menadiona; son estables a cualquier temperatura"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.17. ¿Qué nombres químicos corresponden a la vitamina D2 y a la vitamina D3?",
    "opciones": [
      "Filoquinona (D2) y menaquinona (D3)",
      "Tocoferol (D2) y tocotrienol (D3)",
      "Ergocalciferol (D2) y colecalciferol (D3)",
      "Ácido nicotínico (D2) y nicotinamida (D3)"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.18. Según las recomendaciones dietéticas del Tema 7, ¿en qué grupo de población son más elevadas las necesidades de vitamina D?",
    "opciones": [
      "En bebés de hasta 12 meses (10 μg o 400 UI)",
      "En niños de 1 a 3 años exclusivamente",
      "En adultos jóvenes de 20 a 30 años (5 μg)",
      "En adultos mayores de 70 años (20 μg o 800 UI)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.19. ¿Con qué mineral actúa sinérgicamente la vitamina E como antioxidante y a utilizar qué otra vitamina ayuda al organismo?",
    "opciones": [
      "Actúa sinérgicamente con el selenio como antioxidante y ayuda al cuerpo a utilizar la vitamina K",
      "Actúa sinérgicamente con el sodio y ayuda a utilizar la vitamina B12",
      "Actúa sinérgicamente con el flúor y ayuda a utilizar la vitamina B1",
      "Actúa sinérgicamente con el cloro y ayuda a utilizar la biotina"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.20. ¿Cuáles son las tres formas de la vitamina K y cuál es el origen de cada una?",
    "opciones": [
      "K1 (animal), K2 (sintética) y K3 (vegetal)",
      "K1 filoquinona (origen vegetal), K2 menaquinona (microbiota endógena y origen animal) y K3 menadiona (sintética)",
      "K1 retinol (vegetal), K2 calciferol (animal) y K3 tocoferol (microbiota)",
      "K1 biotina (microbiota), K2 folato (vegetal) y K3 cobalamina (animal)"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.21. ¿Cuáles son las dos funciones fisiológicas principales de la vitamina K y a partir de qué dosis resulta tóxica?",
    "opciones": [
      "Visión nocturna y síntesis de colágeno; tóxica a partir de 2 veces la IDR",
      "Metabolismo de glúcidos y transmisión nerviosa; tóxica a partir de 5 veces la IDR",
      "Síntesis de factores de coagulación y metabolismo óseo (proteínas fijadoras de calcio); tóxica a partir de una dosis 100 veces superior a la IDR",
      "Absorción de hierro no hemo y equilibrio hídrico; nunca es tóxica"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.22. ¿Qué vitaminas hidrosolubles es capaz de sintetizar nuestra microbiota intestinal (aunque en cantidades insuficientes para cubrir las necesidades diarias)?",
    "opciones": [
      "Vitaminas A, D y E",
      "Únicamente vitamina C y vitamina B12",
      "Solo ácido fólico y niacina",
      "Tiamina (B1), riboflavina (B2) y biotina (B7/B8)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.23. ¿Qué función cumple la vitamina B1 (tiamina) y a qué factores es sensible?",
    "opciones": [
      "Interviene en el metabolismo energético de los hidratos de carbono y la transmisión nerviosa; es termolábil y sensible a la oxidación y a los sulfitos",
      "Participa en la coagulación sanguínea; es completamente estable al calor y a los sulfitos",
      "Forma parte de la hemoglobina; solo es sensible a las radiaciones UV",
      "Regula la absorción del calcio; es resistente a la oxidación"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.24. ¿En qué dos formas químicas se presenta la vitamina B3 (niacina), a partir de qué aminoácido puede sintetizarse y de qué coenzimas forma parte?",
    "opciones": [
      "Piridoxina y piridoxal; a partir de lisina; forma parte de la coenzima A",
      "Ácido nicotínico y nicotinamida; a partir del triptófano; forma parte de las coenzimas NAD y NADP",
      "Ácido ascórbico y dehidroascórbico; a partir de metionina; forma parte del citocromo",
      "Filoquinona y menaquinona; a partir de alanina; forma parte del ATP"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.25. ¿Qué vitamina hidrosoluble es un componente fundamental de la coenzima A y participa en la síntesis de neurotransmisores, hormonas esteroideas y ácidos grasos?",
    "opciones": [
      "Vitamina B1 (tiamina)",
      "Vitamina B9 (ácido fólico)",
      "Vitamina B5 (ácido pantoténico)",
      "Vitamina C (ácido ascórbico)"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.26. ¿Qué vitamina actúa como cofactor clave en el metabolismo de proteínas y aminoácidos, en la síntesis de hemoglobina y en la conversión de triptófano a niacina y serotonina?",
    "opciones": [
      "Vitamina B2 (riboflavina)",
      "Vitamina B7 (biotina)",
      "Vitamina K (filoquinona)",
      "Vitamina B6 (piridoxina)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.27. ¿Qué característica de estabilidad define a la vitamina B7, B8 o H (biotina) y en qué rutas metabólicas actúa como cofactor?",
    "opciones": [
      "Es estable a alta temperatura pero se degrada con radiaciones UV; participa en la síntesis de ácidos grasos, gluconeogénesis y metabolismo de aminoácidos",
      "Se destruye inmediatamente con el calor pero resiste las radiaciones UV; solo actúa en la visión",
      "Es soluble únicamente en lípidos; participa en la síntesis de colágeno",
      "Se degrada con sulfitos; interviene exclusivamente en la coagulación"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.28. ¿Por qué es especialmente esencial la vitamina B9 (ácido fólico o folato) durante el embarazo y qué estabilidad presenta?",
    "opciones": [
      "Porque regula la tensión arterial; es muy resistente al calor y al oxígeno",
      "Porque es esencial para la síntesis de ADN, células sanguíneas y células de división rápida; es muy sensible al calor, la luz y el oxígeno",
      "Porque impide la absorción de calcio; es estable en el cocinado prolongado",
      "Porque sustituye a la vitamina D en la mineralización ósea"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.29. ¿Qué tipo de anemia produce la deficiencia de vitamina B12 (cobalamina) y cómo se comporta esta vitamina frente a la temperatura?",
    "opciones": [
      "Anemia ferropénica; se destruye por completo a temperatura ambiente",
      "Anemia hemolítica; es muy termolábil",
      "Anemia perniciosa; es sensible a la luz y a la oxidación, pero resiste la temperatura de forma considerable",
      "No interviene en la hematopoyesis ni en el sistema nervioso"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.30. ¿En qué dos formas se encuentra la vitamina C en la naturaleza y sobre qué mineral potencia la absorción intestinal?",
    "opciones": [
      "Retinol y caroteno; potencia la absorción de cobre",
      "Tocoferol y tocotrienol; potencia la absorción de calcio",
      "Ácido nicotínico y nicotinamida; potencia la absorción de sodio",
      "Ácido ascórbico (reducida) y ácido dehidroascórbico (oxidada); potencia la absorción intestinal de hierro no hemo"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.31. Según sus ingestas recomendadas (IR), ¿cómo se clasifican los minerales en tres grandes grupos?",
    "opciones": [
      "Macrominerales (IR > 100 mg/día), microminerales o elementos traza (IR entre 1 y 100 mg/día) y oligoelementos o minerales ultratraza (IR < 1 mg/día)",
      "Macrominerales (> 10 g/día), microminerales (1-10 g/día) y oligoelementos (< 1 g/día)",
      "Minerales orgánicos, minerales liposolubles y minerales hidrosolubles",
      "Minerales primarios, secundarios y terciarios según su peso atómico"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.32. ¿Qué grupo de minerales incluye el plomo (Pb), mercurio (Hg), arsénico (As), litio (Li) y aluminio (Al) en algunas clasificaciones?",
    "opciones": [
      "Macrominerales esenciales",
      "Elementos contaminantes",
      "Electrolitos intracelulares",
      "Cofactores vitamínicos"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.33. ¿Cuál es la IDR general de calcio y en qué etapas de la vida aumentan más sus requerimientos?",
    "opciones": [
      "IDR de 100-300 mg/día; aumentan solo en adultos sedentarios",
      "IDR de 350-420 mg/día; disminuyen durante el crecimiento",
      "IDR de 800-1.500 mg/día; son más elevados en crecimiento (800 mg niños, 1.300 mg jóvenes) y en embarazo y lactancia (1.400-1.500 mg/día)",
      "No existen recomendaciones establecidas para el calcio"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.34. ¿Cuál es la IDR del fósforo y cuál es la relación óptima entre calcio y fósforo (Ca/P) en una dieta equilibrada?",
    "opciones": [
      "IDR: 200 mg/día; relación Ca/P óptima de 5/1",
      "IDR: 2.000 mg/día; relación Ca/P óptima de 1/5",
      "IDR: 350 mg/día; no existe interacción entre calcio y fósforo",
      "IDR: 700 mg/día; relación óptima Ca/P de 1,3/1, ya que un exceso de fósforo puede reducir los niveles de calcio y afectar al hueso"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.35. ¿Cuál es la IDR del magnesio, dónde se localiza mayoritariamente en el organismo y qué alimentos vegetales destacan como fuente?",
    "opciones": [
      "IDR: 350-420 mg/día; se encuentra mayormente en el hueso (y músculo); destaca en vegetales de hojas verdes (forma parte de la clorofila), legumbres, frutos secos y semillas",
      "IDR: 50-70 μg/día; se almacena solo en la tiroides; destaca en aceites refinados",
      "IDR: 2.600-3.500 mg/día; se localiza solo en la sangre; destaca en la carne roja",
      "IDR: 1-4 mg/día; se almacena en el cabello; destaca en la leche desnatada"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.36. ¿Qué particularidad presenta el azufre (S) respecto a sus ingestas recomendadas y en qué alimentos se encuentra?",
    "opciones": [
      "Requiere suplementación obligatoria de 1.500 mg/día en adultos",
      "No se han establecido cantidades recomendadas porque una dieta con contenido proteico normal cubre las necesidades; está en proteínas animales, legumbres, ajo, cebolla y aditivos sulfitos",
      "Solo se encuentra en el agua potable de mineralización débil",
      "Su deficiencia es la causa principal de bocio en España"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.37. ¿Qué papel desempeñan los tres electrolitos principales (sodio, cloro y potasio) en cuanto a su ubicación en los compartimentos corporales?",
    "opciones": [
      "Sodio: anión intracelular; Cloro: catión intracelular; Potasio: anión extracelular",
      "Los tres son cationes exclusivos del interior de la célula",
      "Sodio: catión más abundante del medio extracelular; Cloro: principal anión extracelular; Potasio: principal catión intracelular",
      "Sodio y potasio son aniones extracelulares; Cloro es catión intracelular"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.38. ¿Cuál es la ingesta recomendada de sodio (Na), cuál es el límite máximo de sal fijado por la OMS y qué produce su consumo excesivo?",
    "opciones": [
      "IDR de 3.500-5.000 mg/día; OMS < 15 g sal/día; su exceso provoca hipotensión",
      "IDR de 10-18 mg/día; OMS < 1 g sal/día; su exceso causa anemia",
      "IDR de 2.600-3.500 mg/día; OMS < 10 g sal/día; su exceso mejora la función renal",
      "IDR de 500-2.000 mg/día; OMS no superar 5 g/día de sal (> 2 g/día de Na); su exceso produce retención hídrica, aumento de tensión arterial y mayor riesgo cardio y cerebrovascular"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.39. ¿Qué función digestiva esencial cumple el cloro (Cl) y cuál es su ingesta recomendada aproximada?",
    "opciones": [
      "Participa en la formación de ácido clorhídrico (básico en la digestión) y en la regulación del pH y presión osmótica; IDR aproximada de 1,8-2,3 g/día",
      "Activa la amilasa salival exclusivamente; IDR de 50 μg/día",
      "Emulsiona las grasas en la vesícula biliar; IDR de 10 g/día",
      "Sintetiza la insulina pancreática; IDR de 100 mg/día"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.40. ¿Qué consecuencias clínicas puede provocar un exceso de potasio en sangre (hipercalemia o hiperpotasemia)?",
    "opciones": [
      "Únicamente caries dental leve",
      "Síntomas leves o graves que incluyen dificultad respiratoria, dolor torácico y arritmias",
      "Aumento de la pigmentación cutánea",
      "Ningún efecto adverso en el sistema cardiovascular"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.41. ¿Qué diferencia existe entre el hierro hemo y el hierro no hemo respecto a su origen y absorción?",
    "opciones": [
      "El hierro no hemo es de origen animal y se absorbe mejor que el hierro hemo",
      "Ambos se absorben exactamente en la misma proporción (50%)",
      "El hierro hemo (origen animal: sangre, vísceras, carnes, pescados) se absorbe más (> 20%) que el hierro no hemo (sobre todo origen vegetal: legumbres, frutos secos, verduras)",
      "El hierro hemo solo existe en las espinacas y las lentejas"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.42. ¿Qué sustancias o prácticas dietéticas dificultan la absorción del hierro y cuáles potencian la absorción del hierro no hemo?",
    "opciones": [
      "La vitamina C dificulta su absorción y el té la potencia",
      "El remojo de legumbres impide su absorción y el café la duplica",
      "El calcio potencia su absorción y las carnes magras la bloquean",
      "Dificultan su asimilación el exceso de calcio, los taninos del té y vino, el café y el cacao; la potencian la vitamina C y técnicas como el remojo de legumbres"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.43. ¿Cuáles son las ingestas recomendadas de hierro (Fe) y de cinc (Zn) según el Tema 7?",
    "opciones": [
      "Fe: 10-18 mg/día (en embarazadas hasta 27 mg/día); Zn: 8-12 mg/día (valores superiores en lactancia)",
      "Fe: 1-2 mg/día; Zn: 500-700 mg/día",
      "Fe: 100-150 mg/día; Zn: 55-70 μg/día",
      "Fe: 55-70 μg/día; Zn: 1-4 mg/día"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.44. ¿Qué dos enfermedades genéticas se relacionan respectivamente con la incapacidad para transportar cobre y con el exceso/acumulación de cobre en órganos y tejidos?",
    "opciones": [
      "Enfermedad de Keshan (deficiencia) y enfermedad de Kashin-Beck (exceso)",
      "Enfermedad de Menkes (incapacidad para transportarlo) y enfermedad de Wilson (acumulación por exceso)",
      "Escorbuto (deficiencia) y pelagra (exceso)",
      "Raquitismo (deficiencia) y osteomalacia (exceso)"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.45. ¿Qué compuestos o nutrientes dificultan la absorción del cobre (Cu)?",
    "opciones": [
      "Únicamente los ácidos grasos omega-3",
      "El sodio, el potasio y el cloro",
      "La vitamina C, los fosfatos, la fibra, el cadmio y el bicarbonato cálcico",
      "Las proteínas de origen animal exclusivamente"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.46. ¿Cuál es la mejor estrategia dietética para asegurar una ingesta adecuada de yodo (I) y cuál es su ingesta recomendada?",
    "opciones": [
      "Evitar pescados y mariscos; IDR de 10-18 mg/día",
      "Consumir solo cereales refinados; IDR de 1-4 mg/día",
      "Tomar suplementos de hierro; IDR de 55-70 μg/día",
      "Utilizar sal yodada (además de animales marinos); IDR de 110-150 μg/día (hasta 200 μg/día en embarazadas y madres lactantes)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.47. ¿Qué enfermedades se asocian a la deficiencia de selenio (Se) en población infantil y en adolescentes respectivamente?",
    "opciones": [
      "Enfermedad de Keshan (cardíaca en población infantil) y enfermedad de Kashin-Beck (rigidez, dolor articular y osteoartritis en adolescentes)",
      "Enfermedad de Menkes y enfermedad de Wilson",
      "Anemia perniciosa y escorbuto",
      "Ceguera nocturna y raquitismo"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.48. ¿Con qué enzima y vitamina actúa el selenio (Se) como antioxidante, y cuál es su ingesta recomendada?",
    "opciones": [
      "Con la amilasa pancreática y la vitamina K; IDR de 10-18 mg/día",
      "Con la enzima glutatión peroxidasa y la vitamina E; IDR de 55-70 μg/día",
      "Con el citocromo oxidasa y la vitamina B12; IDR de 1-1,5 mg/día",
      "Con la pepsina gástrica y la vitamina D; IDR de 200 μg/día"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.49. ¿Qué función metabólica destaca en el cromo (Cr) y qué provoca su deficiencia?",
    "opciones": [
      "Forma parte de la vitamina B12; su deficiencia produce anemia perniciosa",
      "Regula la coagulación; su deficiencia provoca hemorragias",
      "Interviene en el metabolismo de glúcidos y lípidos (puede bajar el c-LDL y subir el c-HDL); su deficiencia produce intolerancia a la glucosa y alteración del metabolismo lipídico",
      "Forma el esmalte dental; su deficiencia provoca caries"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.50. ¿De qué vitamina forma parte el cobalto (Co) y por qué es esencial en el organismo?",
    "opciones": [
      "Forma parte de la vitamina A y es esencial para la visión",
      "Forma parte de la vitamina C y sintetiza colágeno",
      "Forma parte de la vitamina E y previene la hemólisis",
      "Forma parte de la vitamina B12, estabiliza el ADN, participa en la síntesis de metionina y oxidación de ácidos grasos, y es esencial en la maduración de los eritrocitos"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.51. ¿Qué síntomas característicos se han observado cuando el manganeso (Mn) se acumula en exceso en el sistema nervioso central y en el hígado?",
    "opciones": [
      "Síntomas semejantes a la enfermedad de Parkinson",
      "Bocio e hipotiroidismo agudo",
      "Ceguera nocturna reversible",
      "Hipercloremia y cálculos renales"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.52. ¿Con qué otros minerales presenta una interacción importante el molibdeno (Mo) y cuál es su ingesta recomendada?",
    "opciones": [
      "Con el sodio y el cloro; IDR de 2-3 g/día",
      "Con el cobre y el hierro (además de formar parte de enzimas de oxidación-reducción); IDR de 50 a 350 μg/día",
      "Con el flúor y el calcio; IDR de 700 mg/día",
      "Con el potasio y el magnesio; IDR de 15-35 mg/día"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.53. ¿Por qué se considera al silicio (Si) un oligoelemento esencial y con qué trastornos se relaciona su déficit?",
    "opciones": [
      "Porque regula la tiroides; su déficit produce bocio",
      "Porque transporta oxígeno en la sangre; su déficit produce anemia ferropénica",
      "Porque concierne a moléculas como colágeno, elastina y glucosaminoglicanos (hueso, cartílago, piel) y ayuda a asimilar Mg, Ca y vitamina D; su déficit se relaciona con trastornos articulares",
      "Porque inhibe la síntesis de colesterol; su déficit produce hipercolesterolemia"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.54. ¿Qué posibles funciones se atribuyen al vanadio (V) en los estudios nutricionales actuales?",
    "opciones": [
      "Actuar como componente de la vitamina K",
      "Sustituir al potasio en el medio intracelular",
      "Aumentar la producción de ácido clorhídrico en el estómago",
      "Controlar la bomba de Na-K celular e inhibir la síntesis de colesterol (ingesta estimada de 1-2 mg/día)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 7",
    "pregunta": "7.55. ¿Qué efectos beneficiosos y qué riesgos por exceso presenta el níquel (Ni) según el Tema 7?",
    "opciones": [
      "Forma parte de metaloenzimas y aumenta la absorción de Fe3+; su exceso puede causar toxicidad, dermatitis por contacto, alteraciones orgánicas y mayor riesgo de cáncer de pulmón y nariz",
      "Es el principal catión extracelular; su exceso solo causa diarrea leve",
      "Aumenta los niveles de estrógenos; tiene un límite superior de 20 mg/día sin toxicidad respiratoria",
      "No cumple ninguna función en metaloenzimas y no presenta toxicidad en exceso"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.1. ¿Quién descubrió la composición del agua en 1782?",
    "opciones": [
      "Los químicos Margraff y Boyle.",
      "Henry Cavendish.",
      "Tales de Mileto.",
      "Lavoisier."
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.2. En relación a los factores de los que depende la cantidad de agua corporal total…",
    "opciones": [
      "La mujer contiene proporcionalmente un mayor porcentaje de agua que el hombre.",
      "A mayor edad menor cantidad de agua.",
      "A mayor cantidad de grasa en un tejido, mayor será su proporción de agua.",
      "Todas las respuestas anteriores son correctas."
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.3. El agua intracelular corresponde, aproximadamente, al…",
    "opciones": [
      "20% del agua del organismo.",
      "40% del agua del organismo.",
      "60% del agua del organismo.",
      "80% del agua del organismo."
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.4. En el líquido extracelular, el electrolito de mayor concentración es…",
    "opciones": [
      "El sodio.",
      "El potasio.",
      "El cloro.",
      "El magnesio."
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.5. Hablamos de balance hídrico negativo cuando…",
    "opciones": [
      "Se pierden más líquidos de los que se ingieren.",
      "No hay ni exceso ni defecto en la ingesta y pérdida de líquidos.",
      "El agua que entra en el cuerpo es mayor que la que se pierde.",
      "Es la situación óptima."
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.6. En relación al agua endógena…",
    "opciones": [
      "Se encuentra en cantidades variables en todos los alimentos, pero destaca especialmente en frutas, verduras, lácteos, carnes y pescados.",
      "Es el agua que forma parte de otras bebidas de la dieta.",
      "Proviene de las reacciones metabólicas.",
      "Ninguna de las respuestas anteriores es correcta."
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.7. A través del riñón se pierden en torno a…",
    "opciones": [
      "100-200 ml de agua al día.",
      "500 ml de agua al día.",
      "1000-1500 ml de agua al día.",
      "2000-2500 ml de agua al día."
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.8. En relación a los requerimientos de agua y recomendaciones…",
    "opciones": [
      "En la lactancia se requiere aumentar la ingesta de agua para la producción de leche.",
      "En estados febriles es necesario ingerir una mayor cantidad de líquidos cuando aumenta la pérdida de agua y electrolitos corporales.",
      "En personas mayores los requerimientos hídricos serán algo superiores y se promocionará una ingesta de agua suficiente y adecuada.",
      "Todas las respuestas anteriores son correctas."
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.9. Por cada gramo de glucógeno metabolizado se pierden…",
    "opciones": [
      "2 gramos de agua.",
      "5 gramos de agua.",
      "10 gramos de agua.",
      "15 gramos de agua."
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.10. En relación a la intoxicación hídrica…",
    "opciones": [
      "Ocurre habitualmente, tanto en personas sanas como con patologías.",
      "Suele aumentar la concentración de sodio en la sangre.",
      "Ocurre tras un consumo de grandes cantidades de líquidos que superen los valores de excreción renal o debido a que la eliminación es deficitaria.",
      "Todas las respuestas anteriores son correctas."
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.11. ¿Qué filósofo afirmaba en el año 640 a. C. que el agua era el elemento básico del universo del que procedían todas las cosas?",
    "opciones": [
      "Tales de Mileto",
      "Aristóteles",
      "Henry Cavendish",
      "Lavoisier"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.12. ¿Qué observaron los químicos Margraff y Boyle en los siglos XVII y XVIII al destilar agua, y qué lograron posteriormente Lavoisier y Laplace?",
    "opciones": [
      "Margraff y Boyle sintetizaron agua pura y Lavoisier propuso la teoría de los cuatro elementos",
      "Margraff y Boyle observaron que se producía gas, líquido y sólido; Lavoisier y Laplace obtuvieron agua artificial pura",
      "Margraff y Boyle descubrieron la hormona ADH y Lavoisier los osmorreceptores",
      "Ambos grupos concluyeron que el agua era un único elemento químico indivisible"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.13. ¿Qué tipo de enlace une al átomo de oxígeno con los dos átomos de hidrógeno en una molécula de agua?",
    "opciones": [
      "Enlace peptídico",
      "Enlace glucosídico",
      "Enlaces covalentes",
      "Enlace iónico metálico"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.14. ¿Qué función fundamental desempeña el agua intracelular dentro de las células?",
    "opciones": [
      "Se limita a lubricar las articulaciones sinoviales",
      "Actúa únicamente como barrera externa contra microorganismos",
      "Impide el intercambio de sustancias a través de la membrana",
      "Actúa como disolvente para las sustancias que se mueven en el citoplasma, es el medio donde ocurren los procesos celulares y participa en el equilibrio osmótico"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.15. ¿En qué dos subcompartimentos principales suele clasificarse el agua extracelular (además de incluir en muchas clasificaciones al agua transcelular)?",
    "opciones": [
      "Plasmática e intersticial",
      "Intracelular y citoplasmática",
      "Hepática y adiposa",
      "Gástrica y pancreática"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.16. ¿A qué corresponde el agua transcelular (o intercelular) y qué volumen aproximado supone en el organismo?",
    "opciones": [
      "Al agua del interior de los glóbulos rojos; supone unos 25 litros",
      "A fluidos como el pericárdico, intraocular, cerebroespinal, sinovial o peritoneal; puede suponer de 1 a 2 litros",
      "Al agua exclusiva del tejido adiposo; supone unos 11 litros",
      "Al volumen total de orina excretado en una semana"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.17. ¿Qué es el líquido intersticial o tisular y qué volumen aproximado tiene una persona adulta?",
    "opciones": [
      "Es el líquido del interior del núcleo celular; alrededor de 2 litros",
      "Es el agua que se elimina únicamente por la respiración; unos 400 ml",
      "Es el líquido que rodea las células (intersticio) y actúa como intermediario entre el plasma sanguíneo y el líquido intracelular; alrededor de 11 litros",
      "Es sinónimo exclusivo de sangre venosa; unos 5 litros"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.18. ¿Qué órganos o tejidos presentan un porcentaje elevado de agua frente al tejido adiposo, y qué porcentaje aproximado de agua contiene este último?",
    "opciones": [
      "El tejido adiposo tiene un 80% de agua y el cerebro solo un 10%",
      "Todos los órganos y tejidos del cuerpo tienen exactamente un 60% de agua",
      "Los huesos tienen más agua que la sangre y la linfa",
      "Sangre, linfa, riñones, corazón, cerebro, hígado y músculos tienen un porcentaje elevado; el tejido adiposo contiene en torno al 10% de agua"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.19. ¿Qué son los electrolitos y en qué unidad se mide la composición electrolítica de los compartimentos corporales?",
    "opciones": [
      "Sustancias que al disolverse en agua se disocian en iones con carga positiva (cationes) o negativa (aniones); se miden en miliequivalentes (mEq o mEq/L)",
      "Lípidos insolubles en agua; se miden en kilocalorías",
      "Proteínas fibrosas del plasma; se miden en gramos por metro cuadrado",
      "Carbohidratos complejos; se miden en Unidades Internacionales (UI)"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.20. ¿Cuáles son los dos electrolitos de mayor concentración en el líquido INTRACELULAR según el Tema 8?",
    "opciones": [
      "Sodio (Na+) y cloro (Cl-)",
      "Potasio (K+) y magnesio (Mg2+)",
      "Calcio (Ca2+) y bicarbonato (HCO3-)",
      "Sodio (Na+) y calcio (Ca2+)"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.21. Según la Tabla 3 de composición electrolítica de los compartimentos, ¿cuáles son los valores normales en plasma de sodio (Na+) y potasio (K+)?",
    "opciones": [
      "Na+: 12 mEq/L y K+: 150 mEq/L",
      "Na+: 96-106 mEq/L y K+: 24-27 mEq/L",
      "Na+: 135-145 mEq/L y K+: 3,5-5,0 mEq/L",
      "Na+: 1,5-2,5 mEq/L y K+: 75 mEq/L"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.22. ¿Cómo mantiene el organismo la distribución constante de agua y electrolitos entre compartimentos para lograr el equilibrio osmótico?",
    "opciones": [
      "Exclusivamente por la ingesta de bebidas isotónicas cada hora",
      "Impidiendo por completo el paso de agua a través de las membranas",
      "Solo mediante el almacenamiento de grasa subcutánea",
      "Mediante la permeabilidad selectiva de la membrana y sistemas de transporte con consumo de energía como la bomba sodio-potasio (Na+-K+), que saca sodio e introduce potasio"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.23. ¿Qué consecuencias pueden provocar las variaciones importantes en los niveles de electrolitos de los compartimentos corporales?",
    "opciones": [
      "Efectos adversos sobre el estado de hidratación y el pH sanguíneo, pudiendo llegar a causar la muerte si no se reponen a tiempo",
      "Únicamente una ligera disminución del apetito sin riesgo clínico",
      "Aumento inmediato de la síntesis de proteínas musculares",
      "No tienen impacto sobre el pH ni sobre el equilibrio hídrico"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.24. ¿Qué tres tipos de balance hídrico se distinguen según la relación entre ingesta y pérdida de líquidos?",
    "opciones": [
      "Balance ácido, balance básico y balance neutro",
      "Balance positivo (sobrehidratación), balance negativo (deshidratación) y balance en equilibrio (situación óptima)",
      "Balance intracelular, balance intersticial y balance plasmático",
      "Balance calórico, balance proteico y balance lipídico"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.25. ¿Qué estructuras nerviosas detectan un aumento de la osmolaridad plasmática para activar el mecanismo de la sed?",
    "opciones": [
      "Los alvéolos pulmonares",
      "Las papilas gustativas del estómago",
      "Los osmorreceptores del centro hipotalámico",
      "Las células beta del páncreas"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.26. ¿En qué grupos de población puede verse alterado o variar el mecanismo fisiológico de la sed?",
    "opciones": [
      "Únicamente en adultos jóvenes sedentarios",
      "Solo en personas que siguen dietas ricas en frutas",
      "Exclusivamente en hombres adultos sanos",
      "En ancianos, bebés, deportistas y personas enfermas"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.27. ¿Qué hormona regula la excreción renal de agua impidiendo que se pierda más agua por la orina mediante su reabsorción cuando la hidratación es insuficiente?",
    "opciones": [
      "Hormona antidiurética (ADH) o vasopresina",
      "Insulina",
      "Tiroxina",
      "Melatonina"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.28. ¿Qué ocurre con la hormona antidiurética (ADH) cuando el agua corporal es excesiva?",
    "opciones": [
      "Aumenta al máximo la reabsorción renal para retener todo el líquido",
      "No produce un aumento de la reabsorción renal, dando lugar a una mayor excreción de agua a través de la orina",
      "Detiene por completo la filtración glomerular",
      "Se transforma en aldosterona en el hígado"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.29. ¿Cuál es el aporte medio diario de agua procedente de los alimentos y qué relación mínima debe mantener la ingesta hídrica con la ingesta energética?",
    "opciones": [
      "Unos 100 ml diarios de alimentos; mínimo 0,1 ml por cada kcal",
      "Unos 3 litros diarios de alimentos; mínimo 5 ml por cada kcal",
      "Alrededor de 1 litro diario de alimentos; la ingesta hídrica mínima debe ser de 1 ml por cada kcal alimentaria",
      "Los alimentos sólidos no aportan agua aprovechable"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.30. ¿Qué porcentaje de agua contiene 100 g de sandía según el ejemplo ilustrativo del Tema 8?",
    "opciones": [
      "Un 55%",
      "Un 70%",
      "Un 82%",
      "Un 95%"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.31. ¿Cuánta agua endógena produce la combustión metabólica de 1 g de glúcidos, 1 g de proteínas y 1 g de grasa respectivamente?",
    "opciones": [
      "Glúcidos: 0,55-0,6 g; Proteínas: 0,41 g; Grasas: 1,07 g (sumando aprox. 200-300 ml/día)",
      "Glúcidos: 1,07 g; Proteínas: 0,6 g; Grasas: 0,41 g",
      "Glúcidos: 2,0 g; Proteínas: 2,0 g; Grasas: 0,5 g",
      "Glúcidos: 0,1 g; Proteínas: 1,5 g; Grasas: 0,2 g"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.32. ¿Por qué la oxidación metabólica de las proteínas produce una pérdida NETA de agua en el organismo?",
    "opciones": [
      "Porque las proteínas no generan agua al oxidarse",
      "Debido a la excreción renal necesaria para eliminar los productos de desecho nitrogenados",
      "Porque bloquean la absorción intestinal de líquidos",
      "Porque inhiben completamente la sensación de sed"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.33. ¿Cuál es la vía principal de excreción de agua en condiciones normales y qué factores dietéticos aumentan las necesidades de agua para dicha excreción?",
    "opciones": [
      "La vía fecal; el consumo de agua mineral",
      "La vía pulmonar; el consumo de frutas",
      "La vía renal; la ingesta excesiva de sal o de proteínas y los procesos que generan proteólisis",
      "La vía cutánea insensible; el consumo de aceite de oliva"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.34. ¿Qué volumen aproximado de agua se pierde al día por vía fecal en condiciones normales y hasta qué porcentaje puede llegar el contenido de agua en las heces en caso de diarrea?",
    "opciones": [
      "1.000-1.500 ml/día en condiciones normales; hasta un 50% en diarrea",
      "300-400 ml/día en condiciones normales; hasta un 60% en diarrea",
      "50 ml/día en condiciones normales; hasta un 70% en diarrea",
      "100-200 ml/día en condiciones normales (60-80% de agua en heces); puede llegar al 95% en caso de diarrea"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.35. ¿Cómo influye la fibra soluble frente a la fibra insoluble en las pérdidas de agua por vía fecal?",
    "opciones": [
      "Con la fibra soluble se excreta menos agua (al ser fermentable el agua queda libre y se reabsorbe), mientras que la fibra insoluble es excretada arrastrando casi toda el agua",
      "La fibra soluble arrastra más agua hacia las heces que la insoluble",
      "Ningún tipo de fibra modifica el contenido de agua de las heces",
      "Las personas vegetarianas pierden menos agua fecal debido a la fibra insoluble"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.36. ¿Qué volumen medio diario de agua se pierde por vía pulmonar (respiración) y en qué situaciones se acentúan estas pérdidas?",
    "opciones": [
      "100-200 ml/día; se acentúan al dormir en ambientes cálidos",
      "300-400 ml/día; se acentúan al aumentar la frecuencia respiratoria (ambientes altos y fríos, ejercicio intenso, fiebre)",
      "1.000-1.500 ml/día; disminuyen con el ejercicio intenso",
      "2 litros/día; solo ocurren en personas con insuficiencia renal"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.37. ¿Qué diferencia existe entre las pérdidas cutáneas insensibles y las sensibles (sudor)?",
    "opciones": [
      "Las insensibles representan 2 litros por hora y las sensibles solo 100 ml/día",
      "Las pérdidas sensibles ocurren solo en reposo y las insensibles solo en deportistas",
      "Las insensibles suponen 300-400 ml/día y tienen poca trascendencia en sanos; las sensibles (sudor) pueden alcanzar de 0,4 a 2 litros por hora en deportistas, fiebre o hipertiroidismo",
      "Las pérdidas cutáneas no contienen agua ni electrolitos"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.38. Según la OMS, el IOM y la EFSA, ¿cuáles son las recomendaciones generales de ingesta de agua para adultos sanos?",
    "opciones": [
      "OMS: 10-15 ml/kg/día; IOM/EFSA: 1 L mujeres y 1,5 L hombres",
      "OMS: 60-70 ml/kg/día; IOM/EFSA: 5 L mujeres y 6 L hombres",
      "OMS: exactamente 4 litros fijos sin importar peso ni sexo",
      "OMS: 30-35 ml/kg de peso/día; IOM y EFSA: 2-2,7 L/día en mujeres adultas y 2,5-3,7 L/día en hombres adultos (incluyendo líquidos y alimentos)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.39. ¿Qué incremento diario de agua se recomienda a nivel general durante el embarazo y durante la lactancia respectivamente?",
    "opciones": [
      "Embarazo: aumentar unos 300 ml/día (2-2,5 L/día o más); Lactancia: aumentar 600-700 ml extra al día",
      "Embarazo: reducir 300 ml/día; Lactancia: mantener igual que en adultos",
      "Embarazo: aumentar 2 litros extra; Lactancia: aumentar 100 ml extra",
      "En ambas etapas se recomienda restringir el agua a 1 litro diario"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.40. ¿Por qué los bebés y lactantes presentan mayores pérdidas de agua cutáneas?",
    "opciones": [
      "Porque tienen una menor proporción de agua corporal que los ancianos",
      "Porque tienen una mayor proporción de agua corporal y un área de superficie corporal muy grande por unidad de peso",
      "Porque sus glándulas sudoríparas eliminan 2 litros por hora",
      "Porque no poseen líquido extracelular"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.41. ¿Por qué las personas mayores tienen un mayor riesgo de deshidratación?",
    "opciones": [
      "Porque su sensación de sed aumenta de forma descontrolada",
      "Porque su capacidad renal para concentrar la orina es muy superior a la de los jóvenes",
      "Porque disminuye la sensación de sed y la capacidad de mantener el balance hídrico, sumado a posibles enfermedades (renales, cognitivas, deglución) y medicamentos",
      "Porque necesitan beber menos de 500 ml de agua al día"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.42. Además de la movilización del glucógeno hepático, ¿qué otro mecanismo provoca una mayor pérdida de agua corporal en las dietas muy bajas en hidratos de carbono?",
    "opciones": [
      "La retención extrema de sodio en el intestino",
      "La disminución total de la filtración renal",
      "La transformación de las grasas en fibra insoluble",
      "El aumento de cuerpos cetónicos circulantes, que al filtrarse por el riñón incrementan la liberación de sodio y la diuresis"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.43. ¿Qué patologías y medicamentos citados en el Tema 8 pueden alterar el equilibrio hidroelectrolítico?",
    "opciones": [
      "Insuficiencia cardíaca, enfermedad renal, alteraciones de la ADH, fiebre alta, diarrea/vómitos; medicamentos como diuréticos, antihipertensivos, antiácidos, corticoides, antidiabéticos orales y laxantes",
      "Únicamente las fracturas óseas y los suplementos de vitamina C",
      "Solo la miopía y el uso de gafas graduadas",
      "Ningún medicamento comercial influye en el equilibrio hídrico"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.44. ¿Qué trastorno electrolítico peligroso acompaña a la intoxicación hídrica y qué síntomas pueden aparecer en casos graves?",
    "opciones": [
      "Hipernatremia; causa únicamente sed intensa",
      "Hiponatremia (disminución del sodio en sangre); en casos graves provoca confusión, vómitos, problemas de equilibrio, convulsiones y coma",
      "Hipercalcemia; causa solo caries dental",
      "Hipoglucemia leve sin afectación neurológica"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.45. ¿En qué situaciones suele ocurrir con mayor frecuencia la hiperhidratación y cuál es su tratamiento principal?",
    "opciones": [
      "Solo por comer frutas ricas en agua; se trata aumentando la ingesta de sal",
      "Exclusivamente en adultos sanos en verano; se trata con ejercicio intenso",
      "En enfermedades como cardiopatías, nefropatías, alteraciones de la ADH o en bebés con riñones inmaduros; se trata disminuyendo la ingesta hídrica y con medicamentos como diuréticos",
      "Nunca requiere tratamiento médico"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.46. ¿Por qué normalmente NO se establece una ingesta máxima tolerable (UL) oficial de agua?",
    "opciones": [
      "Porque el agua no puede causar toxicidad en ninguna circunstancia",
      "Porque no existe forma de medir el volumen de agua ingerida",
      "Porque el agua no se absorbe en el intestino delgado",
      "Debido a los mecanismos naturales eficaces del organismo (riñones, hígado, hipófisis y corazón) para eliminar el exceso y mantener el equilibrio"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.47. Cuando se produce una deshidratación, ¿en qué orden se pierde el agua de los compartimentos corporales?",
    "opciones": [
      "Primero se pierde agua extracelular y, posteriormente, la intracelular, seguida de una redistribución para mantener el volumen sanguíneo y proteger los órganos",
      "Primero se pierde agua del interior del núcleo celular y nunca del plasma",
      "Solo se pierde agua del tejido adiposo",
      "Se pierde exclusivamente agua transcelular sin afectar al volumen sanguíneo"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.48. ¿Cuál de los siguientes conjuntos incluye signos y síntomas característicos de la deshidratación?",
    "opciones": [
      "Orina abundante y transparente, bradicardia y exceso de sudoración",
      "Sed, sequedad de boca y mucosas, ojos hundidos, flacidez en la piel, orina concentrada y escasa, cansancio, confusión mental, taquicardia y estreñimiento",
      "Aumento del peristaltismo intestinal y diarrea acuosa por exceso de agua",
      "Aumento del rendimiento intelectual y de la memoria a corto plazo"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.49. ¿A partir de qué porcentaje de pérdida de peso corporal afecta la deshidratación al rendimiento deportivo e intelectual, y qué porcentaje de pérdida de agua corporal puede ocasionar la muerte?",
    "opciones": [
      "Afecta a partir del 10% del peso corporal y es mortal a partir del 50%",
      "Afecta a partir del 0,1% del peso corporal y es mortal al 5%",
      "Afecta al rendimiento físico e intelectual a partir del 2% del peso corporal; una pérdida del 20% del agua corporal puede ocasionar la muerte",
      "La deshidratación no afecta nunca al rendimiento intelectual"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.50. ¿Cómo deben reponerse las aportaciones hídricas frente a una deshidratación?",
    "opciones": [
      "Bebiendo 3 litros de golpe en menos de cinco minutos",
      "Suspendiendo totalmente la ingesta de alimentos y líquidos durante 24 horas",
      "Ingiriendo únicamente bebidas alcohólicas fermentadas y café solo",
      "De forma gradual, con la ingesta repetida de pequeñas tomas de comida de gran contenido hídrico, infusiones, agua y, si es necesario, soluciones de rehidratación"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.51. En el Caso práctico 3 sobre hidratación, ¿qué mensaje clave debe transmitirse respecto al agua frente a refrescos, batidos o zumos industriales?",
    "opciones": [
      "El agua siempre debe ser la bebida principal para equilibrar el balance hídrico (aportando además minerales disueltos), mientras que zumos industriales, refrescos o alcohol deben ser de consumo esporádico",
      "Los refrescos azucarados y zumos industriales hidratan igual de bien que el agua y pueden sustituirla a diario",
      "El agua no contiene minerales disueltos y debe evitarse en comidas",
      "Las bebidas vegetales y batidos deben ser la única fuente diaria de hidratación"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.52. Según la Tabla 7 (Composición corporal media en un adulto sano de 65 kg), ¿qué porcentaje aproximado corresponde al agua, las proteínas y la grasa?",
    "opciones": [
      "Agua: 40%; Proteína: 30%; Grasa: 25%",
      "Agua: 62,4%; Proteína: 16,4%; Grasa: 15,3% (más 4,8% minerales óseos y 1,1% otros minerales)",
      "Agua: 80%; Proteína: 10%; Grasa: 5%",
      "Agua: 50%; Proteína: 25%; Grasa: 20%"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.53. ¿En qué dos compartimentos fundamentales divide al cuerpo humano el «modelo bicompartimental» de composición corporal?",
    "opciones": [
      "Cabeza y tronco",
      "Líquido plasmático y líquido cefalorraquídeo",
      "Tejido magro (o masa libre de grasa) y masa grasa (o tejido adiposo)",
      "Huesos largos y huesos cortos"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.54. Para calcular el total de agua que aporta una dieta completa (Resolución del caso práctico de la unidad), ¿qué tres componentes deben sumarse?",
    "opciones": [
      "Solo el agua embotellada y el peso bruto de la fruta",
      "La orina excretada, el sudor y el peso corporal",
      "Únicamente los gramos de sodio, potasio y cloro de la dieta",
      "Los líquidos incorporados, el agua procedente de los alimentos (consultable en TCA) y el agua endógena procedente de los procesos metabólicos de los macronutrientes"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 8",
    "pregunta": "8.55. ¿Cuál de las siguientes afirmaciones resume correctamente el impacto del ejercicio y la deshidratación voluntaria en culturistas u otros deportistas?",
    "opciones": [
      "La restricción voluntaria de líquidos junto con la sudoración excesiva puede provocar deshidratación grave, pérdida de rendimiento y riesgo de daño orgánico",
      "La deshidratación voluntaria mejora la atención, la memoria a corto plazo y la rapidez psicomotriz",
      "En deportistas nunca se producen casos de intoxicación hídrica ni hiponatremia",
      "Durante el ejercicio intenso las pérdidas por sudor nunca superan los 100 ml por hora"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.1. Los alimentos de origen animal:",
    "opciones": [
      "Son ricos en proteínas y aminoácidos esenciales, y su contenido en glúcidos también es alto.",
      "El contenido de lípidos es variable; en la carne predominan los ácidos grasos insaturados y en el pescado los saturados.",
      "Son ricos en vitaminas y minerales, como el hierro no hemo, zinc, fósforo y vitamina C.",
      "Ninguna de las respuestas anteriores es correcta."
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.2. Desde el punto de vista de su estado físico, distinguimos estos tipos de leches:",
    "opciones": [
      "Leche evaporada, condensada y en polvo.",
      "Leche evaporada, ionizada y en polvo.",
      "Leche condensada, enriquecida y en polvo.",
      "Leche condensada, semidesnatada y en polvo."
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.3. En cuanto a las recomendaciones de lácteos y sus derivados:",
    "opciones": [
      "La leche y sus derivados son alimentos de alto valor nutricional que pueden formar parte de una alimentación saludable y equilibrada, aunque no son imprescindibles.",
      "El valor nutritivo de los derivados lácteos es variable, ya que, por ejemplo, las leches y los quesos contienen una proporción de grasa muy diversa dependiendo del tipo.",
      "Algunos derivados lácteos como la mantequilla, flan, natillas y otros productos son ricos en grasa, azúcar y otros ingredientes, por lo que conviene limitar su consumo.",
      "Todas las respuestas anteriores son correctas."
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.4. Cuando existe una intolerancia a la lactosa:",
    "opciones": [
      "Se podrá consumir cierta cantidad de lácteos dependiendo del grado de tolerancia que tenga la persona.",
      "Es necesario eliminar los lácteos de la dieta, independientemente del grado de tolerancia que tenga la persona.",
      "Generalmente pueden consumir leche pero no yogur.",
      "Se podrá consumir la leche siempre que se hierva previamente."
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.5. En cuanto a las carnes rojas y blancas:",
    "opciones": [
      "La carne roja contiene una alta concentración de mioglobina y la carne blanca contiene una menor cantidad de mioglobina, por eso presentan esos tonos de color.",
      "Pertenecen al grupo de carnes blancas: pollo, pavo y conejo.",
      "Pertenecen al grupo de carnes rojas: vaca, ternera, cerdo y cordero.",
      "Todas las respuestas anteriores son correctas."
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.6. Las carnes procesadas:",
    "opciones": [
      "Están clasificadas como “probablemente carcinogénica” para el ser humano (grupo 2A) debido a su probable asociación con algunos tipos de cáncer, como el de colon.",
      "Están clasificadas como “carcinogénicas” (grupo 1) para el ser humano debido a su asociación con algunos tipos de cáncer, como el de colon.",
      "Están clasificadas como “posiblemente carcinógeno” (grupo 2B) para el ser humano, debido a su posible asociación con algunos tipos de cáncer, como el de colon.",
      "Están clasificadas como “posiblemente carcinógeno” (grupo 3) para el ser humano, debido a su posible asociación con algunos tipos de cáncer, como el de colon."
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.7. En cuanto a la composición nutricional del pescado:",
    "opciones": [
      "La cantidad de lípidos es variable, pero destacan por ser una fuente rica en ácidos grasos saturados, bajos en colesterol y calorías.",
      "La cantidad de lípidos es variable, pero destacan por ser una fuente rica en ácidos grasos poliinsaturados omega 6, altos en colesterol y bajos en calorías.",
      "La cantidad de lípidos es variable, pero destacan por ser una fuente rica en ácidos grasos poliinsaturados omega 3, bajos en colesterol y calorías.",
      "La cantidad de lípidos es variable, pero destacan por ser una fuente rica en ácidos grasos poliinsaturados omega 3, altos en colesterol y bajos en calorías."
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.8. Dentro de los pescados azules encontramos:",
    "opciones": [
      "Atún, salmón, boquerón, sardina, pez espada.",
      "Atún, salmón, lenguado, merluza, sardina.",
      "Atún, salmón, bacalao, pescadilla, pez espada.",
      "Atún, salmón, rape, boquerón, bacalao."
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.9. El huevo:",
    "opciones": [
      "Es un alimento de alto valor nutricional que puede formar parte de una dieta saludable y equilibrada pues es rico en proteínas, vitaminas y minerales.",
      "Las proteínas del huevo se consideran proteínas de referencia, pues contiene todos los aminoácidos esenciales.",
      "La mayor parte de las proteínas se encuentran en la clara y los lípidos en la yema.",
      "Todas las respuestas anteriores son correctas."
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.10. En cuanto a las recomendaciones de huevo:",
    "opciones": [
      "Se debe restringir la ingesta de huevos en todos los casos en la población debido a su alto contenido en colesterol que es perjudicial para la salud.",
      "La evidencia actual es suficiente pues existen más estudios a favor que en contra de la relación entre el consumo de huevos y colesterol; se recomienda siempre la ingesta de huevos.",
      "La evidencia actual no es suficiente pues existen estudios tanto a favor como en contra de la relación entre el consumo de huevos y colesterol; habrá que individualizar la recomendación.",
      "Ninguna de las respuestas anteriores es correcta."
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.11. ¿Por qué es necesario alternar los alimentos de origen animal con los de origen vegetal en la dieta?",
    "opciones": [
      "Porque los alimentos de origen animal carecen de fibra",
      "Porque los alimentos de origen animal no contienen aminoácidos esenciales",
      "Porque los alimentos de origen animal carecen de proteínas y minerales",
      "Porque los alimentos de origen animal no aportan vitaminas del complejo B"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.12. Según el Código Alimentario Español (CAE), ¿cómo se define la leche natural y cuál es la principal leche de consumo humano en España?",
    "opciones": [
      "Es el suero fermentado de oveja; la principal en España es la leche de cabra",
      "Es el producto íntegro, no alterado ni adulterado y sin calostros del ordeño higiénico, regular, completo e ininterrumpido de hembras domésticas sanas; la principal en España es la de vaca",
      "Es cualquier bebida vegetal enriquecida con calcio; la principal en España es la de soja",
      "Es el producto obtenido tras eliminar completamente la grasa y los minerales del ordeño; la principal es la de oveja"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.13. ¿Cómo se elabora la denominada «leche sin lactosa» y por qué suele tener un sabor más dulce que la leche tradicional?",
    "opciones": [
      "Se le añade sacarosa refinada tras eliminar completamente sus proteínas",
      "Se hierve a 150 °C hasta caramelizar la caseína",
      "Se le añade la enzima lactasa, que separa la lactosa en glucosa y galactosa; al estar ya descompuestos, sabe más dulce pero mantiene el mismo contenido total en azúcares",
      "Se sustituye toda la lactosa por edulcorantes artificiales sin calorías"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.14. ¿Qué metabolito se produce durante la fermentación de las leches fermentadas o acidificadas y qué efecto ejerce sobre el producto?",
    "opciones": [
      "Ácido úrico, que eleva el pH del producto",
      "Colesterol libre, que aumenta su cremosidad",
      "Etanol en alta graduación, que elimina las proteínas",
      "Ácido láctico, que confiere acidez a la leche y ayuda a su conservación (además de reducir considerablemente su contenido en lactosa)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.15. ¿Qué caracteriza a la leche evaporada en cuanto a su elaboración, conservación tras abrirla y uso culinario habitual?",
    "opciones": [
      "Se concentra a baja temperatura y se esteriliza en latas; se conserva unas 48 horas en frío tras abrirse y se usa como alternativa a la nata líquida en cocina y repostería",
      "Se deshidrata por completo en polvo y se conserva un año abierta a temperatura ambiente",
      "Lleva un 50% de azúcar añadido y aporta 330 kcal por 100 g",
      "No requiere ningún tratamiento térmico previo al envasado"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.16. ¿Qué composición nutricional destaca en la leche condensada tradicional?",
    "opciones": [
      "Carece de azúcares y aporta menos de 50 kcal por 100 g",
      "Se le extrae el agua y se le añade un 50% de azúcar, tiene aprox. un 8% de grasa y aporta unas 330 kcal/100 g",
      "Contiene un 80-90% de grasa y un 16% de agua",
      "Está formada exclusivamente por suero lácteo fermentado sin calorías"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.17. ¿Qué científico descubrió la pasteurización y en qué consiste este tratamiento térmico aplicado a la leche?",
    "opciones": [
      "Henry Cavendish; consiste en congelar la leche a -20 °C",
      "Lavoisier; consiste en hervir la leche a 150 °C durante 20 minutos",
      "Louis Pasteur; consiste en elevar la temperatura sin superar los 100 °C durante un corto periodo de tiempo para eliminar gérmenes patógenos",
      "Avicena; consiste en fermentar la leche con levaduras a temperatura ambiente"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.18. ¿Qué condiciones de temperatura y tiempo caracterizan a la leche esterilizada clásica frente a la leche UHT (uperización o ultrapasteurización)?",
    "opciones": [
      "Esterilizada: 65 °C durante 30 minutos; UHT: 72 °C durante 15 segundos",
      "Esterilizada: 150 °C durante 2 segundos; UHT: 110 °C durante 20 minutos",
      "Ambas aplican exactamente 100 °C durante 5 minutos",
      "Esterilizada: 110-120 °C durante 15-20 minutos (destruye muchas vitaminas); UHT: 135-150 °C durante 2-4 segundos (destruye incluso esporas manteniendo prácticamente todo el valor nutricional)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.19. ¿Qué dos microorganismos específicos intervienen en la fermentación del yogur y cuál es la concentración mínima de bacterias vivas por gramo?",
    "opciones": [
      "Streptococcus thermophilus y Lactobacillus bulgaricus; concentración mínima de 10 millones de bacterias vivas por gramo",
      "Bifidobacterium y Saccharomyces cerevisiae; concentración mínima de 100 bacterias por gramo",
      "Escherichia coli y Lactobacillus casei; concentración mínima de 1 millón por litro",
      "Únicamente levaduras silvestres sin bacterias lácticas"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.20. ¿Qué efectos nutricionales positivos ejerce la fermentación en el yogur?",
    "opciones": [
      "Aumenta el contenido de lactosa y dificulta la digestión de las proteínas",
      "Mejora la digestibilidad de glúcidos y proteínas, aumenta niveles de algunas vitaminas, mejora la disponibilidad de minerales y reduce la lactosa",
      "Elimina por completo el calcio y las bacterias probióticas",
      "Convierte todas las grasas lácteas en ácidos grasos trans"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.21. Según el contenido en materia grasa, ¿cómo se clasifican los distintos tipos de nata?",
    "opciones": [
      "Doble nata (> 80%), nata (50-80%) y nata ligera (< 10%)",
      "Doble nata (> 20%), nata (10-20%) y nata ligera (< 5%)",
      "Doble nata (> 50%), nata (30-50%) y nata delgada o ligera (entre 12% y menos del 30%, no apta para montar)",
      "Todas las natas contienen exactamente un 35% de materia grasa"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.22. ¿Cuál es la diferencia en la obtención de la «nata ácida» frente a la «nata dulce»?",
    "opciones": [
      "La nata ácida procede de leche de cabra y la dulce de leche de vaca",
      "La nata ácida se obtiene añadiendo azúcar y la dulce añadiendo vinagre",
      "No existe ninguna diferencia en su método de obtención",
      "La nata ácida aparece al dejar la leche en reposo un tiempo, mientras que la nata dulce se obtiene sometiéndola a centrifugación"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.23. ¿Qué composición grasa y vitamínica caracteriza a la mantequilla?",
    "opciones": [
      "Contiene entre un 80% y un 90% de grasa, un 16% de agua y es rica en vitaminas A y D",
      "Contiene un 15% de grasa, un 80% de agua y es rica en vitamina C",
      "Contiene un 50% de proteínas de alto valor biológico y carece de grasas saturadas",
      "Es un producto hipocalórico obtenido exclusivamente del suero de la cuajada"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.24. ¿A partir de qué subproducto lácteo se elabora el requesón y qué perfil nutricional presenta?",
    "opciones": [
      "A partir del batido de la nata higienizada; es altamente calórico",
      "A partir del suero extraído de la cuajada (fermentado y calentado); posee proteínas, vitaminas y sales minerales, elevado valor nutritivo y bajo valor calórico",
      "A partir de la leche condensada deshidratada; es muy rico en azúcares",
      "A partir de nódulos de levaduras en agua; carece de proteínas"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.25. ¿Qué características definen al kéfir y qué precaución señala el Tema 9 sobre su elaboración casera?",
    "opciones": [
      "Es una mantequilla batida sin microorganismos; su elaboración casera es obligatoria",
      "Es un queso extraduro de oveja; no contiene ningún microorganismo vivo",
      "Es una leche fermentada por bacterias y levaduras (gránulos o nódulos), probiótico con pequeña parte de alcohol y gas carbónico; su elaboración casera no tiene ningún control sanitario",
      "Solo existe el kéfir de agua y nunca se elabora con leche"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.26. En la composición nutricional general de las carnes, ¿qué porcentajes aproximados corresponden al agua, las proteínas y los lípidos?",
    "opciones": [
      "Agua: 20-30%; Proteínas: 60-80%; Lípidos: 0-2%",
      "Agua: 90-95%; Proteínas: 5-10%; Lípidos: 50%",
      "Agua: 40-50%; Proteínas: 5-8%; Lípidos: 40-60%",
      "Agua: 60-80%; Proteínas: 20-30% (de alto valor biológico); Lípidos: variable entre el 3% y el 30%"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.27. Respecto a los glúcidos y al ácido fólico en la carne, ¿qué órgano supone la principal excepción a su contenido insignificante?",
    "opciones": [
      "El hígado",
      "El músculo esquelético magro",
      "El tejido adiposo subcutáneo",
      "El tejido conjuntivo"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.28. ¿Qué carne supone una excepción destacada por su perfil lipídico más rico en grasas insaturadas (hasta un 50% monoinsaturadas y 15% poliinsaturadas)?",
    "opciones": [
      "La carne de cordero lechal",
      "El cerdo ibérico",
      "La carne de vacuno mayor",
      "Los sesos y criadillas"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.29. ¿Qué tipo de carne constituye una fuente natural de ácidos grasos trans?",
    "opciones": [
      "La carne de pollo y pavo",
      "La carne de conejo",
      "La carne de los rumiantes",
      "El pescado blanco o magro"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.30. Según las autoridades y organismos sanitarios, ¿cómo se clasifican el cerdo y el cordero a pesar de que tengan partes magras como el lomo?",
    "opciones": [
      "Como carnes blancas en todos sus cortes",
      "Como pescados semigrasos",
      "Como vísceras blancas",
      "Como carnes rojas, pese a los intentos de la industria cárnica por incluirlas dentro de las carnes blancas"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.31. Según su contenido graso, relaciona correctamente los ejemplos de carne magra, intermedia y grasa del Tema 9:",
    "opciones": [
      "Magra: pollo, conejo o ternera; Intermedia: buey, partes del cerdo o cordero; Grasa: cerdo o pato",
      "Magra: pato y cerdo; Intermedia: pollo y conejo; Grasa: ternera",
      "Magra: buey y cordero; Intermedia: pato; Grasa: conejo y pavo",
      "Todas las carnes de ave son siempre carnes grasas"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.32. ¿En qué dos grupos se subdividen las vísceras (partes no musculares) y qué caracteriza nutricionalmente a cada uno?",
    "opciones": [
      "Vísceras magras (sin colesterol) y vísceras insaturadas (ricas en omega-3)",
      "Vísceras rojas (ej. hígado: proteicas, abundante colesterol y alto nivel de hierro) y vísceras blancas (ej. sesos o criadillas: elevado colesterol, grasa saturada y algo de fósforo)",
      "Vísceras frescas y vísceras fermentadas exclusivamente",
      "Vísceras animales y vísceras vegetales"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.33. Según la clasificación sobre carnes y cáncer recogida en el Tema 9, ¿en qué grupo se clasifica la carne roja y en qué porcentaje aumenta el riesgo de cáncer colorrectal cada porción diaria de 50 g de carne procesada?",
    "opciones": [
      "Carne roja en grupo 1; cada 50 g de procesada aumenta el riesgo en un 5%",
      "Carne roja en grupo 3; cada 50 g de procesada aumenta el riesgo en un 50%",
      "Carne roja como «probablemente carcinogénica» (grupo 2A); cada porción diaria de 50 g de carne procesada aumenta el riesgo de cáncer colorrectal en un 18%",
      "Ninguna carne ha mostrado asociación con el cáncer colorrectal"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.34. Según el Código Alimentario Español (CAE), ¿cómo se define el término «pescado»?",
    "opciones": [
      "Únicamente los animales invertebrados de agua salada",
      "Solo los peces grasos ricos en omega-3 criados en acuicultura",
      "Cualquier crustáceo o molusco bivalvo",
      "Todo animal vertebrado comestible, marino o de agua dulce, fresco o conservado por procedimientos autorizados"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.35. ¿Qué característica estructural del pescado le confiere una mayor digestibilidad en comparación con la carne?",
    "opciones": [
      "Su escaso tejido conjuntivo",
      "Su alto contenido en fibra insoluble",
      "Su elevada proporción de ácidos grasos saturados",
      "La ausencia total de proteínas musculares"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.36. En la composición nutricional del pescado, ¿qué porcentaje de agua presenta y qué vitaminas liposolubles aporta especialmente el pescado azul?",
    "opciones": [
      "40-50% de agua; aporta exclusivamente vitamina K",
      "75-80% de agua en magros (75% en azules); el pescado azul aporta vitaminas A y D (además de vitaminas del grupo B)",
      "95% de agua; carece de vitaminas liposolubles",
      "20-30% de agua; aporta vitamina C en grandes cantidades"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.37. ¿Qué porcentaje de contenido graso caracteriza al pescado azul, al pescado semigraso y al pescado blanco (magro)?",
    "opciones": [
      "Azul: 1-3%; Semigraso: 3-6%; Blanco: 6-16%",
      "Azul: > 30%; Semigraso: 15-30%; Blanco: 5-15%",
      "Azul o graso: 6-16%; Semigraso: 3-6%; Blanco o magro: 1-3%",
      "Azul: 20-25%; Semigraso: 10-15%; Blanco: 0%"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.38. ¿Cuál de los siguientes grupos corresponde exclusivamente a pescados SEMIGRASOS según la tabla del Tema 9?",
    "opciones": [
      "Merluza, rape, lenguado, bacalao y pescadilla",
      "Caballa, salmón, sardina, boquerón y atún",
      "Abadejo, cazón, pez espada y tiburón",
      "Trucha, besugo, salmonete, lubina y dorada"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.39. ¿Cuál es la recomendación semanal de consumo de pescado en población general y qué precaución debe tomarse con los pescados grandes como atún rojo, pez espada, tiburón o lucio?",
    "opciones": [
      "Consumir 3-4 raciones semanales; moderar los pescados grandes a una ración semanal por su mayor acumulación de mercurio en el tejido graso y priorizar especies pequeñas (boquerones, sardinas)",
      "Consumir 1 ración al mes; priorizar siempre el pez espada y el tiburón",
      "Consumir 7 raciones semanales de atún rojo para evitar el mercurio",
      "Evitar totalmente el consumo de sardinas y boquerones"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.40. ¿Qué recomendación semanal se establece para el marisco en población sana y por qué debe limitarse en patologías como hipercolesterolemia o gota?",
    "opciones": [
      "5-6 raciones semanales; por su elevado contenido en azúcares simples",
      "1-2 raciones semanales; porque algunos contienen cantidades importantes de colesterol (sobre todo en la cabeza de los crustáceos, que se recomienda evitar) y purinas (que elevan el ácido úrico)",
      "Consumo diario ilimitado; no contiene colesterol ni purinas",
      "Está prohibido para toda la población por su falta de proteínas"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.41. En la evaluación de la frescura del pescado (Caso práctico 2), ¿qué aspecto deben presentar los ojos, las agallas y las escamas de un pescado fresco?",
    "opciones": [
      "Ojos hundidos, agallas grises con mucosidad y escamas que se desprenden solas",
      "Ojos opacos, agallas amarillentas y olor intenso a amoníaco",
      "Ojos esféricos y salientes, agallas de color rojo vivo sin mucosidades y escamas abundantes y difíciles de retirar",
      "Carne blanda que se hunde al tacto y cavidad abdominal opaca"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.42. Según la Tabla 8 del Caso práctico 1 («Recomendaciones en un caso de anemia»), ¿qué alimentos de origen animal destacan por aportar más hierro, más vitamina B9 y más vitamina B12 por 100 g respectivamente?",
    "opciones": [
      "Leche (hierro), carne de vacuno (B9) y leche (B12)",
      "Pescado/atún (hierro), leche (B9) y carne de vacuno (B12)",
      "Huevo (hierro), atún (B9) y leche (B12)",
      "Carne de vacuno (2,5 mg de hierro), huevo (50 μg de vitamina B9) y pescado/atún (4 μg de vitamina B12)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.43. Según la Federación Española de Nutrición (FEN), ¿cómo se define el huevo?",
    "opciones": [
      "El cuerpo germinativo producido por las aves en su proceso de reproducción",
      "Una emulsión artificial de lípidos y proteínas",
      "Un derivado avícola compuesto exclusivamente por albúmina",
      "Un alimento exclusivo de la gallina cuya calidad depende del color de la cáscara"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.44. ¿Qué fosfolípido contiene la yema del huevo y por qué es tan importante el nutriente que aporta?",
    "opciones": [
      "Esfingomielina; aporta vitamina C esencial para los huesos",
      "Fosfatidilcolina (lecitina); es fuente importante de colina, esencial para el cerebro, sistema nervioso, función hepática y desarrollo del bebé en embarazo y lactancia",
      "Caseína; aporta fibra soluble para el colon",
      "Mioglobina; aporta hierro no hemo"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.45. ¿Cuál es el porcentaje aproximado de agua en la clara y en la yema del huevo?",
    "opciones": [
      "Clara: 50% de agua; Yema: 88% de agua",
      "Ambas contienen exactamente un 70% de agua",
      "Clara: alrededor del 88% de agua; Yema: alrededor del 50% de agua",
      "Clara: 20% de agua; Yema: 10% de agua"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.46. ¿Cuál es la proteína más abundante del huevo y qué ocurre con la digestión de las proteínas de la clara si se consume cruda frente a cocinada?",
    "opciones": [
      "La caseína; cruda se digiere al 100% y cocinada se vuelve indigerible",
      "El colágeno; no se digiere ni cruda ni cocinada",
      "La gliadina; tanto la clara como la yema son indigeribles crudas",
      "La ovoalbúmina; las proteínas de la clara solo se digieren parcialmente si se consume cruda y totalmente al cocinarla (mientras que las de la yema sí se aprovechan sin cocinar)"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.47. ¿Cuántos gramos aproximados de proteínas, lípidos e hidratos de carbono aporta un huevo mediano y cuántas kilocalorías proporciona?",
    "opciones": [
      "Unos 6,4 g de proteínas, 4,8 g de lípidos, 0,34 g de hidratos de carbono y unas 84 kcal por unidad",
      "Unos 20 g de proteínas, 15 g de lípidos, 10 g de hidratos de carbono y 250 kcal por unidad",
      "Unos 2 g de proteínas, 12 g de lípidos, 5 g de hidratos de carbono y 180 kcal por unidad",
      "Unos 12 g de proteínas, 0 g de lípidos, 0 g de hidratos de carbono y 48 kcal por unidad"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.48. ¿Qué proporción de ácidos grasos insaturados frente a saturados contienen los lípidos de la yema del huevo?",
    "opciones": [
      "65% saturados y 35% insaturados",
      "65% insaturados (predominando los monoinsaturados) frente a 35% saturados",
      "90% saturados y 10% insaturados",
      "100% ácidos grasos trans"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.49. ¿Dónde se concentran las vitaminas liposolubles (A, D, E, K), la colina, la B9 y la B12 en el huevo, y qué vitaminas destacan principalmente en la clara?",
    "opciones": [
      "Liposolubles, B9 y B12 en la clara; vitamina C en la yema",
      "Todas las vitaminas del huevo se encuentran exclusivamente en la cáscara",
      "Liposolubles (A, D, E, K), colina, B9 y B12 en la yema; en la clara destacan sobre todo la vitamina B2 y la niacina",
      "La clara contiene vitamina D y K; la yema solo contiene agua y niacina"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.50. ¿Qué pigmentos carotenoides con efecto antioxidante dan color a la yema del huevo?",
    "opciones": [
      "Clorofila y hemoglobina",
      "Mioglobina y bilirrubina",
      "Antocianinas y taninos",
      "Luteína, zeaxantina y xantofilas"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.51. ¿Qué consumo diario de huevo recomiendan muchos expertos en población sana con dieta equilibrada y en qué patologías se aconseja precaución y limitarlo?",
    "opciones": [
      "Hasta un huevo al día en población sana; precaución y limitación en diabetes, dislipemias o enfermedad cardiovascular",
      "Máximo un huevo al mes en población sana; consumo ilimitado en dislipemias",
      "Al menos cuatro huevos diarios en pacientes con enfermedad cardiovascular",
      "Está desaconsejado en población sana por elevar drásticamente el colesterol plasmático"
    ],
    "correcta": 0
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.52. ¿A qué temperatura debe elaborarse el huevo cocido o pasado por agua a fuego lento para que no se rompa la cáscara y el interior quede en su punto?",
    "opciones": [
      "A 40-50 °C",
      "A 80-85 °C",
      "A 135-150 °C",
      "A 180-200 °C"
    ],
    "correcta": 1
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.53. En el método doméstico de sumergir un huevo crudo en un vaso con agua para comprobar su frescura, ¿qué indica su flotabilidad?",
    "opciones": [
      "Si flota en la superficie es completamente fresco y si se hunde no se puede consumir",
      "La flotabilidad en agua no guarda ninguna relación con la frescura del huevo",
      "Cuanto más se sumerja en el fondo (en horizontal), más fresco es; si se queda inclinado no es fresco pero aún se puede consumir; si flota, no se puede consumir",
      "Todos los huevos de gallina flotan siempre porque la cáscara es porosa"
    ],
    "correcta": 2
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.54. ¿Por qué las proteínas del huevo reciben el nombre de «proteína patrón» o «proteínas de referencia» por organizaciones como la FAO?",
    "opciones": [
      "Porque son las únicas proteínas de origen animal sin aminoácidos azufrados",
      "Porque aportan 9 kcal por gramo",
      "Porque carecen de aminoácidos esenciales y sirven de valor mínimo",
      "Porque contienen todos los aminoácidos esenciales en proporción óptima y se utilizan para medir la calidad de las proteínas de otros alimentos"
    ],
    "correcta": 3
  },
  {
    "tema": "Unidad 9",
    "pregunta": "9.55. ¿Cuál es la diferencia práctica respecto al calcio en el consumo de pescado según la forma de ingerirlo?",
    "opciones": [
      "El pescado aporta calcio especialmente si se consume con espinas (como pescados pequeños en conserva o boquerones)",
      "El pescado solo aporta calcio si se fríe en mantequilla",
      "El pescado azul carece totalmente de minerales",
      "El calcio del pescado impide la absorción de los ácidos grasos omega-3"
    ],
    "correcta": 0
  }
    


];