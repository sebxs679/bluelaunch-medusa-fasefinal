// Contenido del portafolio Blue Launch.
window.contenidoPortafolio = {
  "textos": {
    "grupo": "Grupo 504 · Equipo 504-02.",
    "numero_equipo": "504-02",
    "identidad_autoria": "El emblema de Blue Launch, creado por Sebastián Uriarte Ramos, reúne la identidad azul y dorada que acompaña a Medusa IV.",
    "colaboracion": "A lo largo del reto reconocimos las fortalezas de cada integrante y distribuimos el trabajo de manera flexible. Combinamos diseño, simulación, elaboración del sistema de recuperación, pruebas, registro de datos y comunicación del proyecto. Las ideas de una etapa se revisaron con los resultados de la siguiente: los modelos guiaron la fabricación, las pruebas señalaron cambios necesarios y compartimos la preparación y observación de los lanzamientos. Los perfiles presentan las aportaciones individuales dentro de este trabajo conjunto.",
    "ruta_1": "Construimos la identidad de Blue Launch alrededor del logo original y organizamos las primeras tareas según las habilidades e intereses que fuimos reconociendo.",
    "ruta_2": "Diseñamos y probamos prototipos de paracaídas, primero mediante caídas desde un tercer piso y luego con el cohete, la ojiva y una masa que simulaba el sensor. Las pruebas ALFA nos permitieron detectar problemas de expulsión y protección térmica.",
    "ruta_3": "El análisis del descenso combinó los tiempos de caída de los prototipos A, B y C con un modelo de peso y arrastre. El reporte desarrolla un modelo analítico de recuperación para la ojiva con el sensor; sus supuestos se distinguen de la simulación del cohete completo.",
    "ruta_4": "Además de modelar las piezas en SolidWorks, analizamos el flujo alrededor del paracaídas en SolidWorks Flow Simulation. Se presentan casos de flujo axial a 2.10 y 2.6 m/s, y un caso con una ráfaga de 11 km/h. Las imágenes muestran presión relativa y campos de rapidez; son resultados de simulación, no mediciones del vuelo.",
    "ruta_5": "La prueba estática registró la fuerza del motor con un sensor y SPARKlab. La serie experimental, exportada a CSV, permite observar el pulso de empuje y compararlo con el comportamiento previsto. Después se realizaron cuatro lanzamientos de prueba en ALFA y BETA.",
    "ruta_6": "Diseñamos la ojiva y las aletas en SolidWorks y desarrollamos en conjunto el sistema de recuperación. La ojiva, el portamotor y las aletas finales se fabricaron en PLA Aero. Tras las quemaduras del paracaídas, trabajamos en el corte y la costura de otro con el mismo diseño.",
    "ruta_7": "Partimos de una simulación inicial en RPL y la ajustamos para el diseño final con una ojiva de 130 mm. El IMRaD final consigna 56.03 m como predicción de RPL y MATLAB. La salida RK4 adjunta del script exportado desde RPL muestra 43.9 m; conservamos ambos registros diferenciados.",
    "ruta_8": "Participamos todos en los dos lanzamientos ALFA. En el primer BETA participaron Antonella y Sebastián; en el segundo, Andrea, Dana, Antonella y Sebastián. En GAMMA-504-02 estuvimos los cinco. El 4 de diciembre de 2026 medimos 64 m con altímetro y recuperamos el cohete sin daños; registramos y verificamos juntos los datos de la misión.",
    "materiales": "Utilizamos opalina para el cuerpo y piezas de PLA Aero para la ojiva, el portamotor y las aletas. Fijamos el portamotor al cuerpo con cinta doble cara y cerramos el cuerpo con cinta y silicón caliente. Colocamos papel retardante en forma de disco sin agujeros para proteger el sistema de recuperación. La ojiva se colocó sin adhesivo; su tapón inferior roscado lleva el clip al que se amarró el paracaídas. La impresión de las piezas de PLA Aero la realizó el profesor a partir de los modelos de diseño.",
    "componentes_reales": "El diseño de Medusa IV mide 35.2 cm de longitud y 28 mm de diámetro. Incorpora una ojiva parabólica de 130 mm, un tubo de aproximadamente 216 mm y cuatro aletas con cuerdas de raíz y punta de 70 y 18 mm y una extensión de 24 mm. Incluye motor Estes A10-3T, altímetro Estes y paracaídas hexagonal de 31 cm de diámetro con cuerdas de 26.6 cm. Estas dimensiones corresponden al diseño documentado.",
    "metodo_paracaidas": "Se realizaron tres ensayos por cada prototipo A, B y C desde una altura registrada de 11.29 m. El tiempo de referencia sin paracaídas fue 1.96 s. Se observaron la salida, la apertura, los enredos y el descenso. En C se añadió plastilina para simular el sensor; la masa total confirmada del conjunto fue 63 g. Estas pruebas antecedieron al paracaídas final de tela y a su reconstrucción después de las quemaduras.",
    "metodo_motor": "Se fijó el motor Estes A10-3T a un soporte y se registró la fuerza con el sensor High Resolution Force Sensor conectado a SPARKlab, a 100 muestras por segundo. Ajustamos el sensor a cero antes del encendido y verificamos la lectura cercana a cero después de iniciar la grabación. En la serie «Experimento» el empuje comenzó a los 4.95 s y volvió cerca de cero hacia los 5.87 s: una combustión aproximada de 0.92 s. La fuerza máxima fue 14.407 N a los 5.09 s del registro. El impulso de combustión, integrado con la regla del trapecio entre 4.95 y 5.87 s, fue 2.11 N·s. El pulso posterior, alrededor de 8.8 s, no se incluyó en esa integral.",
    "utilidad_solidworks": "SolidWorks nos permitió diseñar la ojiva y las aletas, revisar su geometría y preparar los STL para fabricación. Los visores muestran esos modelos. Con SolidWorks Flow Simulation examinamos el flujo alrededor del paracaídas en casos axiales y con una ráfaga de viento; las imágenes de presión y rapidez ayudan a visualizar cómo cambia el entorno aerodinámico, pero no sustituyen una medición experimental ni presentan por sí mismas una fuerza de arrastre cuantificada.",
    "utilidad_matlab": "El script exportado desde RPL permite resolver numéricamente el movimiento mediante Runge-Kutta de cuarto orden y comparar el cálculo con Euler. Incluye posición, velocidad y aceleración durante el vuelo, así como una comparación de los resultados al variar el paso de tiempo. La ejecución mostrada alcanza 43.9 m de apogeo; el valor de 52.4 m en los comentarios del archivo es una estimación escrita que no coincide con esa ejecución.",
    "utilidad_rpl": "RPL se utilizó para representar los componentes y sus masas, estimar los centros de masa y presión, revisar la estabilidad y simular fuerzas, aceleración, velocidad y posición. La predicción de altura máxima fue de 56 m. Las gráficas de esta sección corresponden al modelo de RPL y se distinguen de las mediciones experimentales y del cálculo en MATLAB.",
    "otras_herramientas": "Excel permitió organizar nueve ensayos de paracaídas, comparar tiempos y conservar observaciones de cada intento. SPARKlab registró la señal del sensor de fuerza y permitió exportarla a CSV. SolidWorks se empleó para modelar las piezas y exportar los STL utilizados en la impresión 3D. Las bitácoras documentaron la configuración, los fallos y la recuperación de cada lanzamiento.",
    "fases_observadas": "En la simulación de RPL, el empuje termina a 1.06 s, el apogeo ocurre a 3.94 s y el paracaídas se abre a 4.06 s. Entre apogeo y apertura transcurren 0.12 s: es un intervalo breve, no una fase ausente. Las gráficas señalan fin del empuje; no se identifica ese evento automáticamente como MaxQ. En el vuelo real, la bitácora confirma despegue, trayectoria recta, apertura completa y recuperación, sin un registro de tiempos medidos para delimitar cada fase.",
    "parametros_modelo": "El diseño en RPL tiene una longitud de 35.2 cm, centro de masa a 21.5 cm, centro de presión a 28.3 cm y margen de estabilidad de 2.41 calibres. El desglose de componentes suma 47.2 g; en la bitácora se registraron 47 g. La ojiva final mide 130 mm. El archivo del modelo está disponible para consulta.",
    "misiones": "Se documentan cuatro lanzamientos de prueba y un lanzamiento final: dos ALFA-3 el 11 de noviembre de 2026, dos BETA-2 el 27 de noviembre y GAMMA-504-02 el 4 de diciembre. Ambas bitácoras ALFA registran las 10:15; se conserva esa hora sin inventar una diferencia entre intentos.",
    "gamma": "GAMMA-504-02 · 4 de diciembre de 2026 · Ventana 16:30–16:40 h, hora de Sinaloa. El intento final se realizó a las 16:36.",
    "resultado_mision": "La bitácora final registra 64 m medidos con altímetro frente a 56 m predichos en RPL. La altura medida está dentro de la meta de 50 a 70 m. Se registraron despegue desde la base, trayectoria recta, apertura completa del paracaídas, descenso controlado, aterrizaje suave y recuperación completa.",
    "estado_prototipo": "Medusa IV se recuperó completo y sin daños después del lanzamiento final. El paracaídas no presentó quemaduras. Las fotografías de recuperación acompañan el registro de la misión.",
    "estado_final": "Lanzamiento realizado · 4 de diciembre de 2026, 4:36 p. m. (Sinaloa) · Recuperación completa · Altura medida: 64 m.",
    "fuentes_resultados": "El IMRaD final consigna 56.03 m para RPL y MATLAB. La salida RK4 adjunta muestra 43.9 m y no reproduce la cifra reportada para MATLAB. En GAMMA-504-02 se registraron 64 m mediante el altímetro. El desglose de masas de RPL suma 47.2 g; la bitácora física anota 47 g redondeados y el registro digital, 47.2 g. Las condiciones anotadas en campo fueron 28 °C y 49 % de humedad. Registramos y verificamos los datos en la base.",
    "comportamiento_vuelo": "Según las casillas de la bitácora final, el cohete salió de la base y voló derecho; el paracaídas abrió completamente, no presentó quemaduras y permitió un descenso controlado y aterrizaje suave. Se recuperó completo. La observación de campo indica: «Había mucho viento». Como referencia meteorológica cercana, a las 16:41 se reportaron 11 km/h del OSO y ráfagas de 17 km/h; no se midió el viento en la plataforma.",
    "discrepancias": "Frente a los 64 m registrados por el altímetro, las predicciones de 56.03 m consignadas en el IMRaD presentan una diferencia de 7.97 m y un error de 12.45 %. La salida RK4 adjunta arroja 43.9 m (31.41 % de error), una discrepancia que no se ha conciliado con el valor del reporte. El script de MATLAB utiliza un coeficiente de arrastre constante. En campo se registraron viento y 28 °C, mientras que el modelo utiliza 23 °C. Estas diferencias deben considerarse en el análisis, pero no permiten atribuir el error a una causa única sin mediciones adicionales.",
    "datos_no_obtenidos": "En los cuatro intentos ALFA y BETA no se utilizó sensor, por lo que no hay una altura medida por altímetro para esas pruebas. En GAMMA sí se registraron 64 m. La serie temporal y la incertidumbre de la medición del altímetro no están documentadas en esta versión del portafolio.",
    "transicion": "Las primeras pruebas se guiaron por la observación: comprobar si el paracaídas salía, se abría y reducía la rapidez de caída. Al registrar tiempos, masas y fallos, esas observaciones se convirtieron en datos para comparar diseños. RPL y el script exportado a MATLAB permitieron anticipar el vuelo y contrastar sus resultados con los 64 m del altímetro. La predicción resultó útil como referencia, siempre que se conservaran sus supuestos y la configuración utilizada.",
    "dificultades": "En los prototipos de paracaídas aparecieron enredos, giros, dificultades para salir del cuerpo y cinta doble cara que impedía la apertura. En C también hubo un ensayo sin apertura y otro con impactos contra la pared. Durante ALFA, el paracaídas de papel no se desplegó y el primer prototipo no se recuperó; en otro intento el paracaídas sufrió quemaduras. En BETA se rompió un alerón y, en el segundo intento, se registraron quemaduras y recuperación desde una rama. Rehicimos en conjunto el paracaídas de diseño final, coordinando el corte y la costura. En GAMMA hubo viento, aunque la recuperación final fue completa y sin daños.",
    "aprendizajes_areas": "En Física, el proyecto permitió relacionar empuje, peso y arrastre con el ascenso y la recuperación. En Matemáticas, las ecuaciones diferenciales y el cálculo del error ayudaron a describir el movimiento y comparar predicciones. En Computación, RPL y la ejecución del script exportado a MATLAB facilitaron el cálculo de posición, velocidad y aceleración, mientras que la comparación de Euler y RK4 mostró la influencia del paso temporal. La calidad del resultado depende también de la calidad de los datos de entrada.",
    "mejoras": "Para la configuración final se aplicaron las mejoras propuestas durante BETA: ensayos con una masa que simulara el sensor, ojiva y portamotor de PLA Aero y ajuste del tamaño del paracaídas para reducir la deriva. El paracaídas que sufrió quemaduras se reemplazó por otro del mismo diseño final; coordinamos el corte de las piezas y la costura.",
    "reflexion_final": "Medusa IV alcanzó 64 m y se recuperó sin daños en la misión final. El resultado fue producto de ajustes sucesivos en el diseño, el sistema de recuperación y la preparación del lanzamiento. La comparación con las simulaciones mostró que un modelo sirve para orientar decisiones, pero requiere supuestos claros y validación experimental. El principal aprendizaje fue unir diseño, registro de pruebas y análisis para justificar cada mejora, en lugar de valorar únicamente si el cohete lograba despegar.",
    "resumen_imrad": "",
    "referencias": "Fuentes del proyecto: bitácoras ALFA-3, BETA-2 y GAMMA-504-02; registro Etapa 1_Equipo02.xlsx; archivo CoheteDana.spklab y exportación Equipo02_PruebaEstatica_Datos.csv; modelos STL de SolidWorks; simulación de Rocket Physics Lab Sinaloa y script de MATLAB exportado desde RPL. El modelo analítico del descenso se resume a partir de la sección 2.2.4 del reporte del proyecto elaborado en Overleaf. Logo: Sebastián Uriarte Ramos. Curva comercial de referencia A10-3T: Estes Rockets (página oficial del motor).",
    "agradecimientos": "Agradecemos al profesor el acompañamiento durante el reto y la impresión de las piezas de PLA Aero; al Tecnológico de Monterrey, Campus Sinaloa, por los espacios de trabajo y experimentación; y a los socios formadores Optimen y Clúster Aeroespacial del Bajío por su participación en Rocket Tec Sinaloa 2026.",
    "autorizaciones": "Contamos con los permisos de publicación de las imágenes y los materiales incluidos en este portafolio. Los registros se presentan sin matrículas.",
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
    "sebastian_contribucion": "Contribuyó en el análisis de datos, la experimentación con paracaídas, la realización de lanzamientos de prueba con motores, la elaboración de sus respectivas bitácoras y la elaboración de la landing page del equipo.",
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
    "cohete_terminado": {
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
      "archivo": "./assets/evidencias/despegue-lento.mp4?v=20261207-recorte",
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
