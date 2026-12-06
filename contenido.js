// Contenido del portafolio Blue Launch.
window.contenidoPortafolio = {
  "textos": {
    "grupo": "Grupo 504 · Equipo 504-02.",
    "numero_equipo": "504-02",
    "identidad_autoria": "El emblema de Blue Launch, creado por Sebastián Uriarte Ramos, reúne la identidad azul y dorada que acompaña a Medusa IV.",
    "colaboracion": "La distribución del trabajo se fue definiendo conforme aparecieron las fortalezas de cada integrante. Andrea se enfocó en las simulaciones iniciales; Dana, en el diseño del sistema de recuperación; Abril, en la ojiva y las aletas en SolidWorks; Antonella, en las pruebas experimentales y la costura del paracaídas final; y Sebastián, en el análisis de datos, los prototipos, las bitácoras y el sitio. Las tareas se complementaron durante el proceso: el diseño orientó la fabricación y las pruebas permitieron revisar las decisiones. En los lanzamientos se compartieron las actividades de preparación, observación y registro. Esta organización permitió reunir distintas habilidades en un mismo proyecto.",
    "ruta_1": "La identidad de Blue Launch comenzó con el logo diseñado por Sebastián. La distribución de responsabilidades se fue ajustando a las habilidades e intereses de cada integrante.",
    "ruta_2": "Dana desarrolló el diseño y el prototipo del paracaídas. Antonella y Sebastián participaron en las pruebas, primero desde un tercer piso y después con el cohete, la ojiva y una masa que simulaba el sensor. Los intentos ALFA permitieron identificar problemas de expulsión y protección térmica.",
    "ruta_3": "Las pruebas de caída permitieron observar el funcionamiento del sistema de recuperación diseñado por Dana. La documentación de las ecuaciones y los parámetros del modelo de descenso está en preparación.",
    "ruta_4": "Andrea realizó simulaciones para definir las dimensiones de los componentes. La documentación del análisis aerodinámico en Flow Simulation está pendiente de incorporarse.",
    "ruta_5": "Se realizó una prueba estática del motor y cuatro lanzamientos de prueba, registrados en ALFA-3 y BETA-2. Antonella participó en los ensayos y la evaluación; Sebastián, en los lanzamientos y las bitácoras. La curva experimental de empuje-tiempo está pendiente de incorporarse.",
    "ruta_6": "Abril diseñó la ojiva y las aletas en SolidWorks; Sebastián elaboró prototipos y Dana desarrolló el sistema de recuperación. Las aletas, la ojiva y el portamotor finales se fabricaron en PLA Aero. Tras las quemaduras del prototipo de paracaídas, se confeccionó otro con el mismo diseño: Dana recortó las piezas y Antonella las cosió.",
    "ruta_7": "Andrea realizó la simulación inicial en RPL, con ajustes finales de Abril y Dana. El modelo final incorpora una ojiva de 130 mm y predice un apogeo de 56 m. Desde RPL se exportó el script para MATLAB; su ejecución mostró un apogeo de 43.9 m. El código es una exportación de RPL, no un desarrollo independiente.",
    "ruta_8": "Tras dos intentos ALFA el 11 de noviembre y dos BETA el 27 de noviembre, se realizó GAMMA-504-02 el 4 de diciembre de 2026. La bitácora final, registrada por Abril y verificada por Andrea, documenta 64 m por altímetro y recuperación completa. Antonella y Sebastián participaron en las pruebas; Abril registró datos y contenido; Sebastián elaboró el sitio con aportes de Abril.",
    "materiales": "Las aletas, la ojiva y el portamotor se fabricaron en PLA Aero. Para el cuerpo se utilizó una hoja de opalina, fijada con cinta de doble cara y cinta adhesiva convencional. Las fotografías del proceso de impresión están pendientes de incorporarse.",
    "componentes_reales": "El diseño de Medusa IV mide 35.2 cm de longitud y 28 mm de diámetro. Incorpora una ojiva parabólica de 130 mm, un tubo de aproximadamente 216 mm y cuatro aletas con cuerdas de raíz y punta de 70 y 18 mm y una extensión de 24 mm. Incluye motor Estes A10-3T, altímetro Estes y paracaídas hexagonal de 31 cm de diámetro con cuerdas de 26.6 cm. Estas dimensiones corresponden al diseño documentado.",
    "metodo_paracaidas": "Primero se probaron prototipos de paracaídas lanzándolos desde un tercer piso para observar su funcionamiento. Después se hicieron pruebas con el cohete, la ojiva y una masa que simulaba el peso del sensor, para evaluar el sistema de recuperación en una configuración más representativa. En los dos lanzamientos ALFA, sin aletas, se probó primero un paracaídas de papel que no salió y luego un prototipo que se desplegó, pero resultó quemado. Faltan las mediciones de altura y tiempo de las pruebas de caída.",
    "metodo_motor": "Se realizó una prueba estática del motor y cuatro lanzamientos posteriores: dos ALFA y dos BETA, todos con motor Estes A10-3T. La documentación del montaje y la curva experimental de empuje-tiempo están pendientes de incorporarse.",
    "utilidad_solidworks": "SolidWorks se utilizó para diseñar la ojiva y las aletas, a cargo de Abril. Los modelos STL permiten explorar la geometría de las piezas. La evidencia del análisis en Flow Simulation está pendiente de incorporarse.",
    "utilidad_matlab": "El script exportado desde RPL permite resolver numéricamente el movimiento mediante Runge-Kutta de cuarto orden y comparar el cálculo con Euler. Incluye posición, velocidad y aceleración durante el vuelo, así como una comparación de los resultados al variar el paso de tiempo. La ejecución mostrada alcanza 43.9 m de apogeo; el valor de 52.4 m en los comentarios del archivo es una estimación escrita que no coincide con esa ejecución.",
    "utilidad_rpl": "RPL se utilizó para representar los componentes y sus masas, estimar los centros de masa y presión, revisar la estabilidad y simular fuerzas, aceleración, velocidad y posición. La predicción de altura máxima fue de 56 m. Las gráficas de esta sección corresponden al modelo de RPL y se distinguen de las mediciones experimentales y del cálculo en MATLAB.",
    "otras_herramientas": "",
    "fases_observadas": "En la simulación de RPL, el empuje termina a 1.06 s, el apogeo ocurre a 3.94 s y el paracaídas se abre a 4.06 s. Entre apogeo y apertura transcurren 0.12 s: es un intervalo breve, no una fase ausente. Las gráficas señalan fin del empuje; no se identifica ese evento automáticamente como MaxQ. En el vuelo real, la bitácora confirma despegue, trayectoria recta, apertura completa y recuperación, sin un registro de tiempos medidos para delimitar cada fase.",
    "parametros_modelo": "El diseño en RPL tiene una longitud de 35.2 cm, centro de masa a 21.5 cm, centro de presión a 28.3 cm y margen de estabilidad de 2.41 calibres. El desglose de componentes suma 47.2 g; en la bitácora se registraron 47 g. La ojiva final mide 130 mm. El archivo del modelo está disponible para consulta.",
    "misiones": "Se documentan cuatro lanzamientos de prueba y un lanzamiento final: dos ALFA-3 el 11 de noviembre de 2026, dos BETA-2 el 27 de noviembre y GAMMA-504-02 el 4 de diciembre. Ambas bitácoras ALFA registran las 10:15; se conserva esa hora sin inventar una diferencia entre intentos.",
    "gamma": "GAMMA-504-02 · 4 de diciembre de 2026 · Ventana 16:30–16:40 h, hora de Sinaloa. La bitácora anota 4:36 como hora real del intento, interpretada como 16:36 por la ventana asignada.",
    "resultado_mision": "La bitácora final registra 64 m medidos con altímetro frente a 56 m predichos en RPL. La altura medida está dentro de la meta de 50 a 70 m. Se registraron despegue desde la base, trayectoria recta, apertura completa del paracaídas, descenso controlado, aterrizaje suave y recuperación completa.",
    "estado_prototipo": "Medusa IV se recuperó completo y sin daños después del lanzamiento final. El paracaídas no presentó quemaduras. Las fotografías de recuperación acompañan el registro de la misión.",
    "estado_final": "Misión final realizada · 4 de diciembre de 2026 · Recuperación completa · Altura medida: 64 m.",
    "fuentes_resultados": "La simulación en RPL predijo 56 m y la ejecución en MATLAB mostró 43.9 m. En GAMMA-504-02 se registraron 64 m mediante el altímetro. El desglose de masas de RPL suma 47.2 g y la bitácora registra 47 g. Las condiciones anotadas en campo fueron 28 °C y 41 % de humedad. Abril registró la bitácora y Andrea verificó los datos en la base.",
    "comportamiento_vuelo": "Según las casillas de la bitácora final, el cohete salió de la base y voló derecho; el paracaídas abrió completamente, no presentó quemaduras y permitió un descenso controlado y aterrizaje suave. Se recuperó completo. La observación de campo indica: «Había mucho viento». No se registró una velocidad del viento.",
    "discrepancias": "Frente a los 64 m registrados por el altímetro, RPL presentó una diferencia de 8 m y un error de 12.5 %; MATLAB, una diferencia de 20.1 m y un error aproximado de 31.4 %. El script de MATLAB utiliza un coeficiente de arrastre constante. En campo se registraron viento y 28 °C, mientras que el modelo utiliza 23 °C. Estas diferencias deben considerarse en el análisis, pero no permiten atribuir el error a una causa única sin mediciones adicionales.",
    "datos_no_obtenidos": "En los cuatro intentos ALFA y BETA no se utilizó sensor, por lo que no hay una altura medida por altímetro para esas pruebas. En GAMMA sí se registraron 64 m. La serie temporal y la incertidumbre de la medición del altímetro no están documentadas en esta versión del portafolio.",
    "transicion": "",
    "dificultades": "Las bitácoras documentan desviación lateral en ALFA, falta de expulsión del paracaídas de papel, quemaduras que obligaron a sustituir paracaídas y rotura de un alerón en BETA. En el segundo BETA, el viento llevó el paracaídas a una rama y fue necesario recuperarlo. Son dificultades registradas durante las pruebas.",
    "aprendizajes_areas": "",
    "mejoras": "Para la configuración final se aplicaron las mejoras propuestas durante BETA: ensayos con una masa que simulara el sensor, ojiva y portamotor de PLA Aero y ajuste del tamaño del paracaídas para reducir la deriva. El paracaídas que sufrió quemaduras se reemplazó por otro del mismo diseño final; Dana recortó las piezas y Antonella las cosió.",
    "reflexion_final": "",
    "resumen_imrad": "",
    "referencias": "",
    "agradecimientos": "",
    "autorizaciones": "",
    "andrea_presentacion": "Estudiante de primer semestre de Ingeniería Industrial y de Sistemas en el Tecnológico de Monterrey, Campus Sinaloa, egresada del CETis 107.",
    "andrea_contribucion": "Contribuyó en la realización de simulaciones para determinar las dimensiones óptimas de las piezas del cohete.",
    "andrea_intereses": "Sus intereses académicos son la optimización y la logística deportiva.",
    "andrea_aspiraciones": "Aspira a la dirección estratégica de organizaciones deportivas.",
    "dana_presentacion": "Estudiante de primer semestre de Ingeniería Industrial y de Sistemas en el Tecnológico de Monterrey, Campus Sinaloa.",
    "dana_contribucion": "Contribuyó en el diseño y elaboración del sistema de recuperación.",
    "dana_intereses": "Sus intereses académicos incluyen la optimización de procesos en el área automotriz y la mejora continua.",
    "dana_aspiraciones": "Aspira a ser una mujer en la industria automotriz que pueda inspirar a otras.",
    "antonella_presentacion": "Egresada de Prepa Lobos y estudiante de primer semestre de Ingeniería Industrial y de Sistemas en el Tecnológico de Monterrey, Campus Sinaloa.",
    "antonella_contribucion": "Participa principalmente en la realización de pruebas experimentales, incluyendo ensayos de paracaídas, motores y lanzamientos, así como en la evaluación de su funcionamiento.",
    "antonella_intereses": "Sus intereses académicos se orientan hacia la optimización de procesos, la experimentación y el desarrollo de soluciones de ingeniería.",
    "antonella_aspiraciones": "A futuro, busca especializarse en la optimización y mejora de sistemas y procesos, desarrollando competencias que le permitan participar en proyectos de innovación y solución de problemas mediante la aplicación de conocimientos científicos y tecnológicos.",
    "sebastian_presentacion": "Estudiante de primer semestre de Ingeniería Industrial en el Tecnológico de Monterrey, Campus Sinaloa.",
    "sebastian_contribucion": "Contribuyó en el análisis de datos, la experimentación con paracaídas, la elaboración de prototipos de componentes del cohete, la realización de lanzamientos de prueba con motores, la elaboración de sus respectivas bitácoras y la elaboración de la landing page del equipo.",
    "sebastian_intereses": "Sus intereses académicos incluyen la optimización de procesos y la aplicación de la tecnología en la ingeniería.",
    "sebastian_aspiraciones": "Aspira a desarrollarse profesionalmente en el sector industrial y contribuir a la mejora de procesos productivos.",
    "abril_presentacion": "Estudiante de primer semestre de Ingeniería Física Industrial en el Tecnológico de Monterrey, Campus Sinaloa.",
    "abril_contribucion": "Contribuyó en el diseño de la ojiva y las aletas mediante SolidWorks. Asimismo, aportó ideas para la landing page y participó en los lanzamientos experimentales registrando datos y grabando contenido, entre otras tareas.",
    "abril_intereses": "Sus intereses académicos incluyen el diseño de sistemas de propulsión y la aeronáutica.",
    "abril_aspiraciones": "Aspira a realizar aportaciones a la ingeniería de los sistemas aéreos en un futuro."
  },
  "medios": {
    "equipo_grupal": {
      "tipo": "image",
      "archivo": "./assets/evidencias/antes-lanzamiento.jpg",
      "descripcion": "Blue Launch · Equipo 504-02, antes del lanzamiento de Medusa IV.",
      "autorizado": true
    },
    "diseno_rpl": {
      "tipo": "image",
      "archivo": "./assets/evidencias/rpl-diseno-final.webp",
      "descripcion": "Diseño final mostrado en RPL · Longitud: 35.2 cm; centro de masa: 21.5 cm; centro de presión: 28.3 cm; margen de estabilidad: 2.41 calibres. Ojiva final de 130 mm.",
      "autorizado": true
    },
    "piezas_solidworks": {
      "tipo": "image",
      "archivo": "",
      "descripcion": "",
      "autorizado": false
    },
    "impresion_3d": {
      "tipo": "image",
      "archivo": "",
      "descripcion": "",
      "autorizado": false
    },
    "ensamble": {
      "tipo": "image",
      "archivo": "",
      "descripcion": "",
      "autorizado": false
    },
    "cohete_terminado": {
      "tipo": "image",
      "archivo": "",
      "descripcion": "",
      "autorizado": false
    },
    "prueba_paracaidas": {
      "tipo": "image",
      "archivo": "",
      "descripcion": "",
      "autorizado": false
    },
    "prueba_motor": {
      "tipo": "image",
      "archivo": "",
      "descripcion": "",
      "autorizado": false
    },
    "curva_empuje": {
      "tipo": "image",
      "archivo": "",
      "descripcion": "",
      "autorizado": false
    },
    "flow_simulation": {
      "tipo": "image",
      "archivo": "",
      "descripcion": "",
      "autorizado": false
    },
    "matlab": {
      "tipo": "image",
      "archivo": "",
      "descripcion": "",
      "autorizado": false
    },
    "analisis_rpl": {
      "tipo": "image",
      "archivo": "",
      "descripcion": "",
      "autorizado": false
    },
    "grafica_fuerzas": {
      "tipo": "image",
      "archivo": "./assets/evidencias/rpl-fuerzas.png",
      "descripcion": "Fuerzas F(t) · Simulación RPL: empuje, peso, arrastre y fuerza neta en newtons.",
      "autorizado": true
    },
    "grafica_aceleracion": {
      "tipo": "image",
      "archivo": "./assets/evidencias/rpl-aceleracion.png",
      "descripcion": "Aceleración a(t) · Simulación RPL: aceleración en m/s² frente al tiempo en segundos.",
      "autorizado": true
    },
    "grafica_velocidad": {
      "tipo": "image",
      "archivo": "./assets/evidencias/rpl-velocidad.png",
      "descripcion": "Velocidad v(t) · Simulación RPL: velocidad en m/s frente al tiempo en segundos.",
      "autorizado": true
    },
    "grafica_posicion": {
      "tipo": "image",
      "archivo": "./assets/evidencias/rpl-posicion.png",
      "descripcion": "Posición s(t) · Simulación RPL: altura en metros frente al tiempo en segundos.",
      "autorizado": true
    },
    "lanzamientos_fotos": {
      "tipo": "image",
      "archivo": "",
      "descripcion": "",
      "autorizado": false
    },
    "foto_oficial_antes": {
      "tipo": "image",
      "archivo": "./assets/evidencias/antes-lanzamiento.jpg",
      "descripcion": "Antes del lanzamiento · Equipo 504-02 junto a Medusa IV en la plataforma.",
      "autorizado": true
    },
    "foto_oficial_despues": {
      "tipo": "image",
      "archivo": "./assets/evidencias/despues-lanzamiento.jpg",
      "descripcion": "Después del lanzamiento · Fotografía grupal de la misión.",
      "autorizado": true
    },
    "video_lento": {
      "tipo": "video",
      "archivo": "./assets/evidencias/despegue-lento.mp4",
      "descripcion": "Despegue en reproducción lenta.",
      "autorizado": true
    },
    "video_completo": {
      "tipo": "youtube",
      "archivo": "https://www.youtube.com/shorts/EKcbRDKkfe4",
      "descripcion": "Video del vuelo en velocidad normal de Medusa IV.",
      "autorizado": true
    },
    "comparacion_alturas": {
      "tipo": "image",
      "archivo": "",
      "descripcion": "",
      "autorizado": false
    },
    "galeria": {
      "tipo": "image",
      "archivo": "",
      "descripcion": "",
      "autorizado": false
    },
    "prototipo_recuperado": {
      "tipo": "image",
      "archivo": "./assets/evidencias/prototipo-recuperado.jpg",
      "descripcion": "Medusa IV después de la recuperación.",
      "autorizado": true
    }
  }
};
