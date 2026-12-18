// Ajustes generales de la web
const web = {
  // Texto de presentación: no se ve en la web, es la descripción que muestran Google y las redes al compartir el enlace
  presentacion: "¡Hola! Soy Sara y soy artista licenciada en Bellas Artes y Artes Multimedia, es decir, que hago escenografía, videoarte y esculturas pero con muchos cables. Me gusta buscar los portales entre el mundo físico y el digital e invitar a reflexionar los límites y tensiones entre la vida cotidiana y la tecnología.",
  // Barra rosa de arriba: tu último proyecto. Bórralo (texto: "") para que no salga.
  ahora: { texto: "Diseño web para la ilustradora Sabrina Atanasiu", enlace: "./#diseno-web" },
  // Orden de las piezas dentro de una categoría (las que no estén en la lista van detrás, en su orden normal)
  orden: {
    "diseno-web": ["sabrina-atanasiu", "web-la-jeta", "sex-is-glitching"],
    "contenido-para-terceros": ["volver-gazella", "sabrina-atanasiu", "web-la-jeta", "contenido-redes", "live-visuals"]
  }
};

const secciones = [
  { 
    id: "primera-seccion",
    slug: "sobre-mi",
    carpetas: [],
    categoria: "BIO",
    subhead: "SOBRE MÍ",
    descripciones: [
        "¡Hola! Soy Sara Alastuey (Zaragoza, 2001), artista visual e investigadora en nuevas materialidades y medios digitales. Estudié Bellas Artes y el Máster en Artes Visuales y Multimedia en la UPV, y pasé una estancia de investigación artística en la Bauhaus. Desde 2020 codirijo con Alicia Ezpeleta La Jeta, un colectivo en el que nos gusta trabajar en grupo y trastear con la tecnología sin miedo.",
        "En mi trabajo mezclo arte, tecnología y biología para crear instalaciones inmersivas e interactivas. Con sensores, electrónica (Arduino, MIDI) y software visual (TouchDesigner, Unity) monto entornos que reaccionan a quien los visita y que conectan materiales orgánicos con otros sintéticos.",
        "Me inspira la ciencia ficción: me imagino ecosistemas especulativos donde organismos, máquinas y cuerpos híbridos se relacionan de tú a tú. Esa forma de mirar me la llevo tanto a las exposiciones como a los encargos comerciales."
    ],
    elementos: [
        { tipo: "box", texto: "FOTOGRAFÍA POR JULIA G. ARTERO. SOLDANDO CABLES EN EL SALÓN DE CASA.", top: "390px", left: "25vw" },
        { tipo: "img", src: "assets/img/juls/DSC_0355.JPG", top: "10px", left: "7vw", width: "600px" }
    ]
  },
  {
    id: "segunda-seccion",
    slug: "la-jeta",
    carpetas: [],
    categoria: "BIO",
    subhead: "LA JETA<br> COLECTIVO ARTISTICO",
    descripciones: [
      "La Jeta es un colectivo artístico fundado por Alicia Ezpeleta y Sara Alastuey, quienes se conocieron durante su primer año de estudios en Bellas Artes en la Universidad Politécnica de Valencia (UPV). Desde su encuentro, han formado una alianza tanto en el ámbito personal como en el artístico. Su profundo interés por los medios digitales y la intersección entre arte y tecnología ha sido el motor que impulsa su colaboración creativa.",
      "En el año 2020 surge La Jeta con el objetivo de fomentar el trabajo colaborativo y facilitar el intercambio de ideas y proyectos entre artistas. Este nombre se ha consolidado como la marca bajo la cual Alicia y Sara presentan su obra conjunta, destacándose siempre por su inclinación hacia la interdisciplinariedad y la sinergia entre distintas formas de expresión artística.",
      'El énfasis en el trabajo colaborativo ha sido una constante en la trayectoria de La Jeta. Sus conexiones con el mundo del techno en Valencia, ha permitido que Alicia y Sara se desarrollen como lightjockeys, colaborando con diversos colectivos de la escena electrónica de la ciudad. De esta actividad, surge un profundo interés por los medios digitales, incentivando así una experimentación que se ha traducido en proyectos escenográficos y propuestas protagonizadas por la tecnología.<br><br>Instagram: <a href="https://www.instagram.com/la.jeta/" target="_blank">@lajeta</a> <br> '
    ],
    elementos: [
      { tipo: "img", src: "assets/img/herrando_la_jeta/dsc01159.jpg", top: "30px", left: "15vw", width: "300px" },
      { tipo: "elipse", texto: "ALI Y SARA.", top: "280px", left: "500px" },
      { tipo: "box", texto: "FOTOGRAFÍA POR NACHO ERRANDO <br> Y JESUS PONCE.", top: "400px", right: "750px" }
    ]
  },
  {
    id: "tercera-seccion",
    slug: "re-boot",
    galeria: "assets/img/alicia/re-boot",   // fotos y vídeos de la página (los mismos que aliciaezpeleta.com)
    carpetas: ["assets/img/reboot"],

    tecnica: "Reproductores de DVD portátiles, consolas, proyección y sonido",   // herramientas (sale en la página de la pieza)
    categoria: "INSTALACION",
    subhead: "RE-BOOT<br> 2025",
    descripciones:[
      "Re-boot es una instalación audiovisual que reflexiona sobre el patrimonio digital reciente a través de la reutilización de dispositivos domésticos aparentemente obsoletos. Reproductores de DVD portátiles y consolas se presentan como vestigios tecnológicos cargados de memoria cultural.",
      "La obra propone un futurismo nostálgico como un espacio en el que lo obsoleto no es desecho, sino materia con la que imaginar otros futuros. Aquí, el reciclaje se convierte en un modo de resistir la lógica de consumo que acelera el olvido de cada dispositivo. El zumbido de los discos girando, el calor de las baterías y la vibración de los ventiladores conforman un ambiente envolvente que convierte al medio en un diálogo sensible.",
      "Las imágenes y sonidos proyectados emergen de archivos casi olvidados, rescatados y reformulados mediante procesos digitales. Su fragilidad técnica genera accidentes visuales y sonoros que no se corrigen, sino que se incorporan como parte de la experiencia. Así, el error se vuelve lenguaje y la precariedad, un motor creativo.",
      "En este ecosistema audiovisual precario, Re-boot invita al espectador a habitar la tensión entre memoria y obsolescencia, a escuchar el murmullo de las máquinas pasadas y a reconocer en ellas un espejo de nuestra relación con la tecnología: frágil, afectiva y profundamente cultural.",
      "<br>Exposición en <a href=\"https://www.alumbrafest.es/alumbra-2025/exhibicion-muestra-artistica/\" target=\"_blank\">Alumbra 2025</a> <br> Exposición en <a href=\"https://www.instagram.com/p/DQosK7gArZj/?img_index=1\" target=\"_blank\"> @offbeat.gallery</a>"
    ],
    elementos: [
      { tipo: "img", src: "assets/img/reboot/1.png", top: "40px", left: "0vw", width: "300px" },
      { tipo: "img", src: "assets/img/reboot/2.png", top: "41px", left: "32vw", width: "500px" },
      { tipo: "img", src: "assets/img/reboot/render.jpg", top: "64px", left: "17vw", width: "200px" },
      { tipo: "img", src: "assets/img/reboot/pokemon_unido.jpg", top: "321px", left: "4vw", width: "350px" },
      { tipo: "box", texto: "PARTICIPAN ALICIA EZPELETA, JAVIER TERRAZAS Y SARA ALASTUEY.", top: "370px", left: "600px" }
    ]
  },
  {
    id: "cuarta-seccion",
    slug: "veo-veo",
    galeria: "assets/img/alicia/veo-veo",   // fotos y vídeos de la página (los mismos que aliciaezpeleta.com)
    carpetas: ["assets/img/veoveo"],

    tecnica: "Cámaras de videovigilancia, transmisión de imagen por Internet",   // herramientas (sale en la página de la pieza)
    categoria: ["INSTALACION", "INTERACTIVIDAD"],
    subhead: "VEO VEO, ¿QUÉ VES?<br> OBRA GANADORA CERTAMEN PAM!26, 2026",
    descripciones: [
      "Veo veo... ¿Qué ves? es una instalación descentralizada formada por dos piezas situadas en diferentes espacios de la muestra PAM26.Funciona como un único dispositivo cuyo funcionamiento se hace visible a medida que el espectador realiza el recorrido entre ambas piezas. Sin un orden específico ni una ruta recomendada, introduce al espectador en un circuito de vigilancia en el que no se sabe dónde comienza, dónde acaba ni qué papel ocupamos dentro de él.",
      "La primera estancia, una habitación tapiada que solo puede observarse a través de un pequeño agujero, sitúa al espectador frente a un dispositivo de videovigilancia que recoge su mirada y registra lo que sucede dentro y fuera de la sala. Esta información se transmite a una segunda estancia, planteada como una garita de control, desde la que el espectador puede acceder a las imágenes captadas. Sin embargo, al mismo tiempo que observa, su propia presencia está siendo registrada y proyectada de nuevo en la primera estancia, cerrando así un circuito de vigilancia.",
      "Observar y ser observado no aparecen como posiciones opuestas, sino como partes de una misma dinámica. La instalación busca reproducir algunas lógicas de los sistemas contemporáneos de vigilancia e hiperconectividad, donde los roles de observador y observado son intercambiables y los límites del dispositivo permanecen ocultos.",
      "Aunque las piezas están físicamente separadas, funcionan como una única estructura gracias a la circulación de imágenes a través de Internet. El espectador entra voluntariamente en este sistema: participa por curiosidad, interactúa con otras personas y juega con el dispositivo. Esta participación, aparentemente inocente, es precisamente la que hace funcionar el sistema y permite experimentar estas dinámicas en primera persona."
    ],
    elementos: [
      { tipo: "img", src: "assets/img/veoveo/img_2453.jpg", top: "5px", left: "3vw", width: "500px" },
      { tipo: "img", src: "assets/img/veoveo/img_2472.jpg", top: "20px", left: "35vw", width: "320px" },
      { tipo: "img", src: "assets/img/veoveo/img_2480.jpg", top: "300px", left: "40vw", width: "350px" },
      { tipo: "img", src: "assets/img/veoveo/img_2487.jpg", top: "350px", left: "26vw", width: "220px" },
      { tipo: "img", src: "assets/img/veoveo/img_2444.jpg", top: "320px", left: "0vw", width: "270px" },
      { tipo: "box", texto: "PARTICIPAN ALICIA EZPELETA Y SARA ALASTUEY.", top: "490px", left: "2vw" },
      { tipo: "box", texto: "FOTOGRAFÍA POR JULIA G. ARTERO.", top: "336px", left: "28vw" }	
    ]
  },
  {
    id: "quinta-seccion",
    slug: "residencia-pluto",
    galeria: "assets/img/alicia/residencia-pluto",   // fotos y vídeos de la página (los mismos que aliciaezpeleta.com)
    carpetas: ["assets/img/herrando_pluto"],

    tecnica: "",   // herramientas (sale en la página de la pieza)
    categoria: "INSTALACION",
    subhead: "RESIDENCIA ARTÍSTICA ESPACIAL<br> ESPACIO INDEPENDIENTE PLUTO, 2024",
    descripciones: [
      "Este proyecto se desarrolló en el marco de una residencia artística en el espacio independiente Pluto, en Valencia. La propuesta se planteó como una intervención escenográfica para los conciertos y DJ sets de Miss Espacial 24, evento de cierre en el que los artistas residentes presentaban los trabajos desarrollados durante el periodo de residencia.",
      "Se trata de una instalación compuesta por terrarios y mesas que configuran un entorno ficticio en el que se especulan formas de coexistencia y diálogo entre lo vegetal y lo tecnológico. Más que un sistema funcional, la propuesta juega con la estética de dispositivos y artefactos, sugiriendo un ecosistema donde plantas y máquinas se afectan mutuamente a través de señales visuales.",
      "Este dispositivo especulativo no busca replicar dinámicas biotecnológicas reales, sino proponer una narrativa simbólica que permita repensar la relación entre tecnología y naturaleza. Desde este enfoque, las plantas aparecen como nodos de sensibilidad capaces de generar una narrativa propia y, en su interacción con las máquinas, permiten imaginar formas híbridas de coexistencia.",
      "La instalación plantea así un ecosistema imaginado en el que plantas y máquinas funcionan como actores interdependientes, trazando nuevas posibilidades de relación con un entorno en transformación."
    ],
    elementos: [
      { tipo: "img", src: "assets/img/herrando_pluto/dsc02529.jpg", top: "5px", left: "6vw", width: "290px" },
      { tipo: "video", src: "assets/video/lajeta_espacial_color.mp4", top: "5px", left: "40vw", width: "250px" },
      { tipo: "img", src: "assets/img/herrando_pluto/dsc02382.jpg", top: "28px", left: "24vw", width: "200px" },
      { tipo: "box", texto: "FOTOGRAFÍA Y VÍDEO POR NACHO <br> ERRANDO Y JESUS PONCE.", top: "430px", left: "80px" },
      { tipo: "box", texto: "PARTICIPAN ALICIA EZPELETA <br> JAVIER TERRAZAS Y SARA ALASTUEY.", top: "320px", left: "420px" }
    ]
  },
  {
    id: "sexta-seccion",
    slug: "tu-primer-millon",
    galeria: "assets/img/alicia/tu-primer-millon",   // fotos y vídeos de la página (los mismos que aliciaezpeleta.com)
    carpetas: ["assets/img/tuprimermillon"],

    // solo las fotos publicadas en Instagram (@la.jeta): fuera las de la inauguración (DSC*) y las que no se publicaron
    excluir: ["DSC*", "5.jpg", "7.jpg", "9.jpg", "10.jpg", "15.jpg", "19.jpg", "20.jpg"],   // (* = cualquier cosa, ? = un carácter)

    tecnica: "",   // herramientas (sale en la página de la pieza)
    categoria: "EXPOSICIONES",
    subhead: "TU PRIMER MILLÓN<br> EXPOSICIÓN EN FANTASTIK LAB, 2026",
    descripciones: [
      "Instalación site-specific que transforma el espacio expositivo en un templo contemporáneo, utilizando su estructura y simbología como dispositivo para reflexionar sobre las nuevas formas de creencia en la era digital. La pieza hibrida y resignifica objetos y códigos del imaginario litúrgico con elementos procedentes de la cultura de Internet, generando una fricción entre lo sagrado y lo banal, lo ritual y lo cotidiano.",
      "Desde una aproximación crítica y deliberadamente absurda, la obra explora cómo la tecnología, los algoritmos y la economía de la atención producen nuevas formas de identidad, pertenencia y creencia colectiva. El scroll infinito, el contenido basura o determinados objetos de la cultura digital aparecen como nuevas iconografías y prácticas rituales. La instalación introduce el concepto de hiperstición para abordar cómo determinadas ficciones, relatos y comunidades digitales, desde teorías conspirativas hasta discursos red-pill o espiritualidades new age, pueden, al ser compartidos y asumidos colectivamente, acabar produciendo efectos reales.",
      "La obra plantea así una analogía entre los sistemas simbólicos religiosos y las dinámicas contemporáneas del ecosistema digital, donde símbolos, narrativas y rituales cotidianos contribuyen a construir nuevas realidades.",
      "<br>Exposición en <a href=\"https://www.fantastiklab.cc/2026/03/07/tu-primer-millon-la-jeta/\" target=\"_blank\">Fantastik Lab</a>"
    ],
    elementos:[
      { tipo: "img", src: "assets/img/tuprimermillon/3.jpg", top: "5px", left: "6vw", width: "300px" },
      { tipo: "img", src: "assets/img/tuprimermillon/13.jpg", top: "5px", left: "30vw", width: "300px" },
      { tipo: "video", src: "assets/video/c0012.mp4", top: "230px", left: "47vw", width: "280px" },
      { tipo: "img", src: "assets/img/tuprimermillon/4.jpg", top: "50px", left: "49vw", width: "220px" },
      { tipo: "box", texto: "PARTICIPAN ALICIA EZPELETA, <br> JAVIER TERRAZAS Y SARA ALASTUEY.", top: "190px", left: "260px" },
      { tipo: "box", texto: "FOTOGRAFÍA Y VÍDEO POR NERE.", top: "180px", left: "747px" }
    ]
  },
  {
    id: "sex-is-glitching",
    slug: "sex-is-glitching",
    carpetas: ["assets/img/web/sexisglitching"],
    tecnica: "HTML, CSS, JavaScript",   // herramientas (sale en la página de la pieza)
    categoria: ["DISEÑO WEB", "INTERACTIVIDAD"],
    subhead: "SEX IS GLITCHING<br>TRABAJO FINAL DE MÁSTER, 2026",
    descripciones: [
      "Sex is Glitching parte de la pregunta ¿qué pasa cuando poner el cuerpo en el sexo produce dolor, y cómo se desea desde ahí? Proponemos la xenosexualidad, la ocupación deliberada de la disidencia sexual como posición epistémica y política, una herramienta teórica que sitúa el error no en el cuerpo ni en la biografía del sujeto, sino en el sistema heterosocial que produce y regula el deseo como si fuera natural, y que solo sabe clasificar como anomalía lo que la interfiere. Entiende así el glitch, la interferencia, como una posición que se puede habitar.",
      "Cruza el análisis de prácticas artísticas contemporáneas con un recorrido por narrativas filosóficas del deseo, en el que lo personal emerge como sustrato. Parte de la norma del deseo, traza una genealogía de la relación entre sexualidad y tecnología digital y presenta espacios digitales activistas de información sexual. La palabra es el punto donde ese sistema clasifica el cuerpo, y ampliar la definición de una categoría puede funcionar como gesto empático de deprogramación cultural.",
      "Bajo el principio explore to research, parte del archivo propio y llega a un diccionario web navegable, <a href=\"https://sex-is-glitching.com\" target=\"_blank\" rel=\"noopener\">sex-is-glitching.com</a>, en el que cada palabra se define por el contexto en que se usó, por lo que se dijo con ella. Las conclusiones muestran que el sistema de categorías falla al asumir que el léxico predice la carga afectiva, y que el error de clasificación pide ser habitado estratégicamente."
    ],
    elementos: []
  },
  {
    id: "septima-seccion",
    slug: "digital-entities",
    galeria: "assets/img/alicia/digital-entities",   // fotos y vídeos de la página (los mismos que aliciaezpeleta.com)
    carpetas: ["assets/img/digital_entities"],

    excluir: ["Inaguracion?.jpg"],   // fotos de la carpeta que NO salen (* = cualquier cosa, ? = un carácter)

    tecnica: "",   // herramientas (sale en la página de la pieza)
    categoria: "EXPOSICIONES",
    subhead: "DIGITAL ENTITIES<br> EXPOSICIÓNN EN FANTASTIK LAB, 2024",
    descripciones: [
      "La exposición “Digital Entities” sugiere una reevaluación de las formas en las que configuramos nuestra identidad en la actual era postdigital. A través de una visión futurista, permisiva e híbrida, propone un espacio en el que la tecnología y lo humano coexisten en una relación más simbiótica y expansiva. Las obras exploran la convergencia de disciplinas digitales y analógicas, así como la interacción entre conceptos como tecnología y biología, lo físico y lo virtual.",
      "En un contexto en el que las fronteras ya no son únicamente físicas, la muestra reflexiona sobre las nuevas formas de entender lo humano y construir nuestra identidad a través de los dispositivos y el ciberespacio. El proyecto recoge el trabajo realizado por Alicia Ezpeleta en su último año en la Facultad de Bellas Artes de la Universitat Politècnica de València. Además, incluye una pieza de su compañera Sara Alastuey y una obra colaborativa realizada entre ambas, ampliando el diálogo entre sus prácticas artísticas y las ideas que atraviesan la exposición.",
      "<br>Exposición en <a href=\"https://www.fantastiklab.cc/2024/06/06/digital-entities/\" target=\"_blank\">Fantastik Lab</a>"
    ],
    elementos: [	
      { tipo: "img", src: "assets/img/digital_entities/data_drievn_dialogs2.jpg", top: "5px", left: "1vw", width: "250px" },
      { tipo: "img", src: "assets/img/digital_entities/protesis1.jpg", top: "5px", left: "20vw", width: "400px" },
      { tipo: "img", src: "assets/img/digital_entities/inaguraciontodo.jpg", top: "85px", left: "45vw", width: "300px" },
      { tipo: "img", src: "assets/img/digital_entities/aura1.jpg", top: "265px", left: "18vw", width: "350px" },
      { tipo: "box", texto: "PARTICIPAN ALICIA EZPELETA Y SARA ALASTUEY.", top: "258px", left: "260px" },
      { tipo: "box", texto: "FOTOGRAFÍA POR NERE.", top: "390px", left: "130px" }
    ]
  },
  {
    id: "octava-seccion",
    slug: "xenogenesis",
    carpetas: ["assets/img/xenogenesis"],

    tecnica: "Blender, TouchDesigner, Midjourney, Magnific, Runway",   // herramientas (sale en la página de la pieza)
    categoria: "VIDEO", 
    subhead: "XENOGENESIS<br> IMÁGENES GENERATIVAS CON INTELIGENCIA ARTIFICIAL, 2025",
    descripciones: [
      "Se desarrolla la narrativa visual del proyecto Xenogenesis a partir de imágenes y sonidos generativos con la ayuda de Inteligencia Artificial. Con la intención de mostrar el desarrollo de cuerpos anómalos como individuos y como un “cuerpo inmenso colectivo”, conectados al ritmo de la música. El espacio-tiempo desaparece y la mente entra en un estado de disociación, permitiendo una evolución del ser.",
      "XENOGENESIS es un proyecto atemporal, que funciona para contextualizar, poner en valor y crear conciencia sobre la relevancia y conexión que existe entre las identidades queer y la música electrónica tanto en los años clave en los que estos dos puntos convergen como en la actualidad, siendo un tema también contemporáneo. El proyecto trasciende los límites identitarios y de género, tanto personales como de la misma música, teniendo un amplio y potencial público de interés. Aunque el foco está en identidades queer y la música electrónica, el proyecto dialoga con públicos diversos. El proyecto es transversal, tanto por el cuerpo de investigación en donde se analiza y conceptualiza sobre el tema, como por el resultado plástico final, el cual es, personalmente, la parte más potente y atractiva.",
      "En el proyecto intervienen distintas disciplinas también llamativas en la actualidad, como la música (electrónica en este caso), el modelado y animación 3D, el mundo audiovisual y la Inteligencia Artificial; desde una perspectiva más macro, la música, el arte y la tecnología. Existe una conexión entre la construcción y expresión de identidades queer y la construcción de la música electrónica y sus sonidos y los espacios en los que estas se desarrollar y convergen.<br> <br> <a href=\"https://metalmagazine.eu/en/post/fred-topology\" target=\"_blank\">Artículo Fred Issid (MÚSICA) para Metal Magazine</a>"
    ],
    elementos: [
      { tipo: "img", src: "assets/img/xenogenesis/xeno_01_ref_fig_03_1.png", top: "50px", left: "25vw", width: "490px" },
      { tipo: "img", src: "assets/img/xenogenesis/xeno_variations_03_1.png", top: "65px", left: "2vw", width: "400px" },
      { tipo: "img", src: "assets/img/xenogenesis/xeno_05_ref_fig_02.png", top: "560px", left: "39vw", width: "350px" },
      { tipo: "video", src: "assets/video/redpandacompress_01.mp4", top: "455px", left: "15vw", width: "350px" },
      { tipo: "box", texto: "DIRECCIÓN CREATIVA: CHRISTIAN FRANCO<br>", top: "313px", left: "30px" },
      { tipo: "box", texto: "MODELADO 3D: PEDRO MARTINEZ <br> SOFTWARE: BLENDER <br>", top: "340px", left: "30px" },
      { tipo: "box", texto: "ANIMACIÓN Y RENDERIZADO: ANTONIE RICHARD <br> SOFTWARE: BLENDER <br>", top: "380px", left: "30px" },
      { tipo: "box", texto: "MÚSICA: FRED ISSID<br> CANCIÓN TYPOLOGY <br>", top: "420px", left: "30px" },
      { tipo: "box", texto: "EDICIÓN DE VIDEO: SARA ALASTUEY <br> SOFTWARE: TOUCHDESIGNER <br>", top: "460px", left: "30px" },
      { tipo: "box", texto: "IMAGEN FIJA: DIMEFRESCA ESTUDIO <br> SOFTWARE: MIDJOURNEY, MAGNIFIC, RUNAWAY <br>", top: "500px", left: "30px" }
    ]
  },
  { 
    id: "decima-seccion",
    slug: "plant-spectra",
    carpetas: ["assets/img/plant_spectra"],

    tecnica: "Sensores, hidroponía automatizada, visualización de datos web",   // herramientas (sale en la página de la pieza)
    categoria: "INTERACTIVIDAD",
    subhead: "PLANT SPECTRA <br> SISTEMA AUTOMATIZADO DE HIDROPONÍA Y VISUALIZACIÓN DE DATOS, 2025",
    descripciones: [
      "El proyecto presenta un sistema en desarrollo que explora la interacción flora-machina, con el objetivo de eliminar la intervención humana directa. Se centra en la sensibilidad de las plantas, capturada a través de sensores que detectan sus estados y permiten visualizar estos datos en una web de forma interactiva.",
      "Estamos hablando por lo tanto de un sistema de hidroponía automatizada en el que los sensores gestionan de manera autónoma la nutrición y el ambiente de las plantas sin necesidad de intervención humana.",
      "El enfoque principal que busca tomar este proyecto es crear una experiencia audiovisual especulativa, donde las imágenes generadas en diferentes pantallas se basan en los datos recolectados del estado de las plantas."
    ],
    elementos: [
      { tipo: "img", src: "assets/img/plant_spectra/whatsapp_image_2025-01-10_at_13_27_15_1.jpg", top: "30px", left: "2vw", width: "350px" },
      { tipo: "video", src: "assets/video/grabación de pantalla 2025-01-12 192749.mp4", top: "1px", left: "30vw", width: "440px" },
      { tipo: "video", src: "assets/video/video-muestra-web.mp4", top: "205px", left: "30vw", width: "440px" },
      { tipo: "box", texto: "PARTICIPAN ALICIA EZPELETA, <br> ANDRÉS CUESTA Y SARA ALASTUEY. <br>", top: "5px", left: "240px" },
      { tipo: "text-elipse", texto: "WIP", top: "340px", left: "0px" },
    ]
  },
  { 
    id: "novena-seccion",
    slug: "dosis",
    galeria: "assets/img/alicia/dosis",   // fotos y vídeos de la página (los mismos que aliciaezpeleta.com)
    carpetas: ["assets/img/dosis"],

    tecnica: "Unity, CDJ-200",   // herramientas (sale en la página de la pieza)
    categoria: "INTERACTIVIDAD",
    subhead: "DOSIS <br> VIDEOJUEGO, 2025",
    descripciones: [
      "DOSis es un videojuego “click and point” de simulación interactiva que propone una experiencia inmersiva y sensorial durante una noche de fiesta en un club. El proyecto explora el club nocturno como un espacio de tránsito donde las identidades pueden alterarse, diluirse o amplificarse, y donde las lógicas habituales del yo quedan temporalmente suspendidas.",
      "El juego se construye como una deriva por diferentes espacios del club, donde las decisiones del jugador modifican su estado emocional y sensorial. A nivel visual, combina una estética 8-bit y low-poly con fotografías y vídeos reales registrados durante noches de fiesta, posteriormente intervenidos mediante pixelado, glitch y datamoshing. El diseño sonoro combina música de club con un paisaje construido a partir de efectos de animación y referencias sonoras de la cultura de internet.",
      "DOSis busca generar una experiencia sensorial que explore las relaciones entre percepción, identidad, tecnología y estados alterados de conciencia. A nivel técnico, el proyecto combina programación, diseño de entornos y contenidos audiovisuales, incorporando dispositivos de control como una CDJ-200 para ampliar la interacción y la sensación de presencia del usuario.",
      "<br>Dentro del marco Valencia Game City, Presentación <a href=\"https://www.instagram.com/p/DZUv1IHtHY3/?utm_source=ig_web_copy_link&stkn=MzRlODBiNWFlZA==\" target=\"_blank\">Sweet Lobby</a>"
    ],
    elementos: [
      { tipo: "img", src: "assets/img/dosis/captura_de_pantalla_2025-06-07_105433.png", top: "65px", left: "2vw", width: "400px" },
      { tipo: "video", src: "assets/video/dosis_gameplay.mp4", top: "30px", left: "27vw", width: "500px" },
      { tipo: "img", src: "assets/img/dosis/captura_de_pantalla_2025-06-07_105531.png", top: "275px", left: "3vw", width: "400px" },
      { tipo: "box", texto: "SONIDO: XOEL GÓMEZ", top: "285px", left: "470px" },
      { tipo: "box", texto: "CONCEPT ART: ALICIA EZPELETA", top: "313px", left: "470px" },
      { tipo: "box", texto: "PROGRAMACIÓN: SARA ALASTUEY <br> SOFTWARE: UNITY <br>", top: "340px", left: "470px" }
    ]
  },
  {
    id: "undecima-seccion",
    slug: "live-visuals",
    carpetas: ["assets/img/impuls"],

    tecnica: "Stable Diffusion, TouchDesigner",   // herramientas (sale en la página de la pieza)
    categoria: ["VIDEO", "CONTENIDO PARA TERCEROS"],
    subhead: "LIVE VISUALS GENERATIVOS<br> 2025",
    descripciones: [
      "Exploración de imágenes generativas en tiempo real utilizando Stable Diffusion y TouchDesigner para crear entornos visuales e inmersivos en la escena local. Esta propuesta abarca desde una sesión de experimentación directa en el encuentro del colectivo Modul en Espai Local (Valencia), hasta una propuesta de visuales en club junto a Alicia Ezpeleta para la promotora Impuls en Spook (Valencia)."
    ],
    elementos: [
      { tipo: "img", src: "assets/img/impuls/image.png", top: "10px", left: "3vw", width: "400px" },
      { tipo: "img", src: "assets/img/impuls/impuls1.png", top: "10px", left: "30vw", width: "500px" },
      { tipo: "img", src: "assets/img/impuls/impuls2.png", top: "100px", left: "30vw", width: "500px" },
      { tipo: "img", src: "assets/img/impuls/portfoliospook9.jpg", top: "200px", left: "30vw", width: "500px" },
      { tipo: "box", texto: "ALICIA EZPELETA Y SARA ALASTUEY PARA IMPULS TECHNO", top: "300px", left: "10vw" }
    ]
  },
  {
    id: "seccion-videoclip",
    slug: "volver-gazella",
    carpetas: ["assets/img/volver"],

    tecnica: "",   // herramientas (sale en la página de la pieza)
    categoria: ["CONTENIDO PARA TERCEROS", "VIDEO"],
    subhead: "VOLVER - GAZELLA<br>VIDEOCLIP, 2025",
    descripciones: [
      "Para el videoclip de 'Volver', canción del segundo disco de Gazella 'Entre Vías', se presenta una propuesta visual de SECA & LA JETA. <br> Dirección de arte y producción de Alicia Ezpeleta y Sara Alastuey. <br> Dirección de fotografía, montaje y color de la mano de Cristina G. de Castro. <br> Maquillaje por Sara Alastuey. <br> Estilismo por Alicia Ezpeleta y Sara Alastuey <br> Vestido hecho a mano de Lola Conesa <br> Bailarina Beatriz Ribas. <br> Agradecimientos a Pluto por prestarnos su espacio."
    ],
    elementos: [
      { 
        tipo: "img", 
        src: "https://img.youtube.com/vi/F3B9IPK4V40/maxresdefault.jpg",
        link: "https://youtu.be/F3B9IPK4V40",
        alt: "Ver videoclip 'Volver' en YouTube",
        top: "10px", 
        left: "5vw", 
        width: "590px"
      },
      { tipo: "img", src: "assets/img/volver/Snapinst.app_479975627_18305904040224081_366310093825296481_n_1080.jpg", top: "30px", left: "40vw", width: "300px" },
      { tipo: "img", src: "assets/img/volver/Snapinst.app_472627973_18305904064224081_8739043547873047489_n_1080 - copia.jpg", top: "200px", left: "42vw", width: "280px" }, 
    ],
  },
  {
    id: "seccion-instagram",
    slug: "contenido-redes",
    carpetas: [],

    tecnica: "",   // herramientas (sale en la página de la pieza)
    categoria: ["CONTENIDO PARA TERCEROS"],
    subhead: "CONTENIDO PARA REDES<br>2025",
    descripciones: [
      "Contenido para redes en formato reel para el espacio independiente Pluto.",
      "Link a todas las publicaciones:",
      "<a href=\"https://www.instagram.com/p/DAtj5J_NR9S/\" target=\"_blank\" rel=\"noopener\">Festival 'Bucles'.</a>",
      "<a href=\"https://www.instagram.com/p/DDe1KSBKUE9/\" target=\"_blank\" rel=\"noopener\">Evento 'Huerta Abierta'.</a>",
      "<a href=\"https://www.instagram.com/p/DN5K3kkDWZV/\" target=\"_blank\" rel=\"noopener\">Performance Prayer Pillow por la artista Jas Lin.</a>",
      "<a href=\"https://www.instagram.com/p/DFLe2pWOO11/\" target=\"_blank\" rel=\"noopener\">Open Call para Arquitectos 'Casa Aperos'.</a>",
      "<a href=\"https://www.instagram.com/p/DSDCX2ADcnw/\" target=\"_blank\" rel=\"noopener\">Evento de música electrónica 'PlutiClub'.</a>"
    ],   
    elementos: [
      {tipo: "video", src: "assets/video/reels/apreos.mp4", top: "0px", left: "0vw", width: "250px", link: "https://www.instagram.com/p/DH8F28VqeFb/", alt: "Ver publicación en Instagram"},
      {tipo: "video", src: "assets/video/reels/plutoxbucles.mp4", top: "0px", left: "16vw", width: "250px", link: "https://www.instagram.com/p/DAtj5J_NR9S/", alt: "Ver publicación en Instagram"},	
      {tipo: "video", src: "assets/video/reels/huerta_abierta.mp4", top: "0px", left: "33vw", width: "250px", link:  "https://www.instagram.com/p/DDe1KSBKUE9/", alt: "Ver publicación en Instagram"},
      {tipo: "video", src: "assets/video/reels/prayerpillow.mp4", top: "0px", left: "50vw", width: "250px", link: "https://www.instagram.com/p/DN5K3kkDWZV/", alt: "Ver publicación en Instagram"}

    ]
  },
  {
    id: "web-la-jeta",
    slug: "web-la-jeta",
    carpetas: ["assets/img/web/lajeta"],
    tecnica: "HTML, CSS, JavaScript",   // herramientas (sale en la página de la pieza)
    categoria: ["CONTENIDO PARA TERCEROS", "DISEÑO WEB"],
    enTodos: false,   // no sale en "Todos", solo en sus categorías
    subhead: "LA JETA · LAJETA.COM<br>DISEÑO WEB",
    descripciones: [
      "Web del colectivo artístico La Jeta. Proyectos filtrables por categoría (instalación, vídeo, interactividad, exposiciones), con el contenido cargado desde un archivo de datos y una identidad tipográfica propia.",
      "Cada proyecto incluye texto, galería de fotos y créditos. Al cambiar de filtro, la página muestra solo los proyectos de esa categoría sin recargar.",
      "<a href=\"https://lajeta.com\" target=\"_blank\" rel=\"noopener\">lajeta.com</a>"
    ],
    elementos: []
  },
  {
    id: "web-sabrina-atanasiu",
    slug: "sabrina-atanasiu",
    carpetas: ["assets/img/web/sabrina"],
    tecnica: "HTML, CSS, JavaScript",   // herramientas (sale en la página de la pieza)
    categoria: ["CONTENIDO PARA TERCEROS", "DISEÑO WEB"],
    enTodos: false,   // no sale en "Todos", solo en sus categorías
    subhead: "SABRINA ATANASIU<br>PORTFOLIO DE ILUSTRACIÓN · POR PUBLICAR",
    descripciones: [
      "Portfolio para una ilustradora de Barcelona, en catalán. Estética de cartel: bandas de color plano, etiquetas tipográficas, cinta animada y menú lateral plegable.",
      "Galerías de ilustración y cartelería con visor de imágenes a pantalla completa, adaptadas a escritorio y móvil."
    ],
    elementos: []
  }
];
