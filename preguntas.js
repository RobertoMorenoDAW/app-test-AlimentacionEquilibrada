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
  }
    


];