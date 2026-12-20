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
  }
    


];