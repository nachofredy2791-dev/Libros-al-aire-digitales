import { Book } from './types';

export const INITIAL_BOOKS: Book[] = [
  {
    id: 'cuestion-de-limites',
    title: 'Cuestión de límites',
    author: 'Nedra Glover Tawwab',
    coverUrl: '/books/cuestion-de-limites.png',
    rating: 4.8,
    reviewCount: 320,
    language: 'Español',
    genre: 'Bienestar y Autoayuda',
    formats: [
      { type: 'PDF', description: 'Compatibilidad universal', price: 30.00 },
      { type: 'EPUB', description: 'Ideal para e-readers', price: 30.00 }
    ],
    synopsis: 'Aprende a marcar, comunicar y mantener esas líneas que nadie debería cruzar. Nedra Glover Tawwab, terapeuta y experta en relaciones, presenta una guía indispensable para entender y establecer límites saludables en todos los aspectos de la vida, desde el trabajo hasta la familia. Este libro te ayudará a identificar tus necesidades de espacio y comunicarlas asertivamente sin sentir culpa.',
    editorial: 'Diana',
    publishedDate: '2024',
    pages: 286,
    isbn: '9786070784910',
    isPurchased: true,
    readingProgress: 25,
    readingPage: 12,
    readingChapterIndex: 0,
    pdfUrl: '/books/cuestion-de-limites.pdf',
    epubUrl: '/books/cuestion-de-limites.epub',
    reviews: [
      {
        id: 'r_cl_1',
        username: 'Julian D.',
        initials: 'JD',
        verified: true,
        rating: 5,
        role: 'Comprador verificado',
        text: 'Este libro me cambió la perspectiva sobre mis relaciones de trabajo y familiares. La prosa es directa, comprensiva y extremadamente asertiva.'
      },
      {
        id: 'r_cl_2',
        username: 'Sofía Martínez',
        initials: 'SM',
        verified: true,
        rating: 5,
        role: 'Lectore apasionada',
        text: 'Poner límites solía causarme muchísima ansiedad. Tawwab lo desglosa de una forma tan lógica que parece natural.'
      }
    ],
    chapters: [
      {
        title: 'Capítulo 1: El porqué de nuestra resistencia a los límites',
        pages: [
          'La resistencia a establecer límites claros proviene, casi siempre, de un viejo temor a ser rechazados. Desde pequeños nos educan para ser complacientes y evitar el conflicto a toda costa, interpretando la falta de límites como una muestra de amor o de flexibilidad.',
          'Sin embargo, cuando no marcamos nuestras líneas, terminamos acumulando resentimiento. Permitir que otros crucen límites invisibles agota nuestra energía emocional y deteriora las relaciones que intentamos salvar. Establecer límites no es un acto egoísta; es la forma más honesta de decirle a alguien que deseas que esté en tu vida bajo parámetros que respeten tu bienestar.'
        ]
      },
      {
        title: 'Capítulo 2: Límites con uno mismo',
        pages: [
          'Antes de intentar poner límites a los demás, debemos aprender a establecerlos con nosotros mismos. Esto significa aprender a gestionar nuestro tiempo, descansar de manera adecuada y apagar nuestra mente del trabajo constante.',
          'Mantener un espacio de paz interna es indispensable. Nadie cruzará líneas asertivamente si nosotros mismos no honramos el pacto de autocuidado que profesamos.'
        ]
      }
    ]
  },
  {
    id: 'arregla-tu-desmadre',
    title: 'Arregla tu desmadre',
    author: 'Sarah Knight',
    coverUrl: '/books/arregla-tu-desmadre.png',
    rating: 4.6,
    reviewCount: 180,
    language: 'Español',
    genre: 'Bienestar y Autoayuda',
    formats: [
      { type: 'PDF', description: 'Compatibilidad universal', price: 30.00 },
      { type: 'EPUB', description: 'Ideal para e-readers', price: 30.00 }
    ],
    synopsis: 'Haz lo que debes para conseguir lo que quieres. Sarah Knight, autora de varios éxitos de ventas internacionales, te enseña a manejar tu energía mental, dejar de preocuparte por tonterías y empezar a enfocarte en lo que realmente te importa con su dosis particular de asertividad extrema, brutalidad y muchísimo humor.',
    editorial: 'Diana',
    publishedDate: '2024',
    pages: 226,
    isbn: '9786070747120',
    isPurchased: false,
    pdfUrl: '/books/arregla-tu-desmadre.pdf',
    epubUrl: '/books/arregla-tu-desmadre.epub',
    reviews: [
      {
        id: 'r_ad_1',
        username: 'Carlos R.',
        initials: 'CR',
        verified: true,
        rating: 4,
        role: 'Comprador verificado',
        text: 'Suelo procrastinar muchísimo y este libro me dio la bofetada de realidad que necesitaba. Muy divertido de leer y muy práctico.'
      }
    ],
    chapters: [
      {
        title: 'Capítulo 1: Aprende a elegir las batallas de tu día a día',
        pages: [
          'No puedes preocuparte por cada pequeña cosa que pasa a tu alrededor. La energía emocional es un recurso limitado y, si la desperdicias sintiendo culpa por cosas poco importantes, te quedarás sin combustible para tus metas reales.',
          'Sarah Knight te reta a clasificar tus preocupaciones. Despídete del desorden mental y empieza a enfocar tu tiempo y tu dinero en proyectos, relaciones y experiencias que verdaderamente tengan un impacto positivo en tu crecimiento.'
        ]
      },
      {
        title: 'Capítulo 2: El poder de organizar tu tiempo sin pretextos',
        pages: [
          'De nada sirve tener buenas intenciones si no tomas el control de tu agenda. "Arreglar tu desmadre" requiere que te mires al espejo con total honestidad, dejes atrás las excusas y comiences a estructurar rutinas realistas.',
          'La disciplina no tiene por qué ser aburrida; es la clave maestra para comprar la libertad que tanto deseas en tu fin de semana.'
        ]
      }
    ]
  },
  {
    id: 'burlar-al-diablo',
    title: 'Burlar al Diablo',
    author: 'Napoleon Hill',
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9786074572520-L.jpg',
    rating: 4.9,
    reviewCount: 540,
    language: 'Español',
    genre: 'Negocios y Éxito',
    formats: [
      { type: 'PDF', description: 'Compatibilidad universal', price: 30.00 },
      { type: 'EPUB', description: 'Ideal para e-readers', price: 30.00 }
    ],
    synopsis: 'Secretos desde la cripta. Napoleon Hill condensa cómo el miedo, la procrastinación y la duda son las herramientas de la deriva mental para mantenernos atados al fracaso. Escrito originalmente en 1938 y guardado en secreto por su familia, este libro te da las claves fundamentales para desbloquear el potencial que llevas dentro y dominar tu mente de manera definitiva con asombrosa sabiduría práctica.',
    editorial: 'Quarzo',
    publishedDate: '2012',
    pages: 183,
    isbn: '9786074572520',
    isPurchased: true,
    readingProgress: 0,
    readingPage: 1,
    readingChapterIndex: 0,
    pdfUrl: '/books/burlar-al-diablo.pdf',
    epubUrl: '/books/burlar-al-diablo.epub',
    reviews: [
      {
        id: 'r_bd_1',
        username: 'Andrés G.',
        initials: 'AG',
        verified: true,
        rating: 5,
        role: 'Lector asiduo',
        text: 'La entrevista simulada con el "Diablo" es un recurso literario magistral para explicar la psicología del autosabotaje y el conformismo moderno.'
      }
    ],
    chapters: [
      {
        title: 'Nota para el lector y Prólogo',
        pages: [
          'Burlar al Diablo es el libro más intenso que jamás haya leído. Escrito en 1938 con una máquina de escribir mecánica por el propio Napoleon Hill, este manuscrito había estado guardado por la familia del maestro durante más de setenta y dos años por el temor a la respuesta pública que provocaría.',
          'El objetivo del doctor Hill era comunicar con claridad una ideología y práctica del éxito personal capaz de sacudir nuestra sociedad y guiar al lector hacia un futuro brillante, próspero y gratificante, dominando nuestros miedos.'
        ]
      },
      {
        title: 'Capítulo I: Mi primer encuentro con Andrew Carnegie',
        pages: [
          'Mi tarea comenzó en el año 1908 como resultado de una entrevista que tuve con el fallecido Andrew Carnegie. El señor Carnegie me sugirió que si deseaba ser útil para la posteridad, debería organizar tanto las causas del fracaso como las causas del éxito.',
          'La mayoría de los fracasos se deben a las limitaciones que los hombres mismos instalan en su mente. Si tuviesen el valor de avanzar un paso más, descubrirían su error.'
        ]
      },
      {
        title: 'Capítulo II: Se me revela un mundo nuevo',
        pages: [
          'Obviamente había pasado por un nuevo nacimiento mediante el cual había sido separado de toda forma de miedo, guiado por mi otro yo. El dinero y las alianzas necesarias llegaron a mis manos en el momento oportuno.',
          'Tu única limitación es aquella que tú mismo implantas en tu mente. Existe una semilla de un beneficio equivalente que surge al experimentar el fracaso temporal, surge de toda derrota y de todo tipo de adversidad.'
        ]
      },
      {
        title: 'Capítulo III: Una extraña entrevista con el Diablo',
        pages: [
          'P: ¿Está listo para la entrevista, señor Diablo? R: Sí, estoy listo, pero debes dirigirte a mí con más respeto llamándome "Su Majestad". P: ¿Con qué derecho exige tal deferencia? R: Debes saber que controlo al noventa y ocho por ciento de las personas que habitan tu mundo.',
          'R: Trabajo plantando semillas de pensamiento negativo en el espacio vacío del cerebro. Mis herramientas más ingeniosas son los seis miedos básicos: el miedo a la pobreza, a la crítica, a la enfermedad, a la pérdida del amor, a la vejez y a la muerte.'
        ]
      },
      {
        title: 'Capítulo IV: Vagando con el Diablo',
        pages: [
          'P: Cuénteme sobre su truco más ingenioso para atrapar a las mentes. R: Es el hábito de vagar. Un vagabundo es aquel que permite ser influido y controlado por las circunstancias externas. Es demasiado perezoso para utilizar su propio cerebro.',
          'Obtengo el control sobre las mentes de las personas mientras son jóvenes, destruyendo su hábito de pensar por sí mismos con la complicidad de un sistema educativo ineficiente que solo enseña a memorizar en lugar de a razonar.'
        ]
      },
      {
        title: 'Capítulo V: La confesión continúa',
        pages: [
          'P: ¿No es verdad que usted controla sólo las mentes de aquellos que permiten que el hábito de la indecisión se instale en ellos? R: Sí, es verdad. Soy incapaz de influirte o controlarte porque has descubierto tu propia mente y te has hecho cargo de ella.',
          'Donde no hay miedo, estoy indefenso. El arma más poderosa de la que dispongo para fustigar a los hombres es la adulación, que apela a la vanidad y la egolatría humana.'
        ]
      },
      {
        title: 'Capítulo VI: El compás hipnótico',
        pages: [
          'P: ¿Cuál es esta misteriosa ley por la cual toma el control permanente de las mentes? R: Es la ley del Compás Hipnótico. Es la ley natural por la cual la Naturaleza consolida y hace permanente cualquier hábito dominante del pensamiento.',
          'Si tu mente le teme a la pobreza, el compás hipnótico consolidará la pobreza. Si tu mente exige opulencia y espera obtenerla, tu mente atraerá los equivalentes físicos y financieros de la opulencia.'
        ]
      },
      {
        title: 'Capítulo VII: Las semillas del miedo',
        pages: [
          'R: El máximo poder en el universo se puede utilizar con fines constructivos (Dios) o negativos (el Diablo). Tu mente atrae aquello en lo que tu mente insiste. Para dominar tu vida debes confiar y utilizar tu propio poder de pensamiento asertivo.'
        ]
      },
      {
        title: 'Capítulo VIII: Concreción del objetivo',
        pages: [
          'R: Cualquier ser humano que pueda definir sus objetivos y planes, puede hacer que la vida le entregue lo que desea. La concreción del objetivo cierra la puerta de nuestra mente con tal firmeza contra el Diablo que este no puede entrar.'
        ]
      },
      {
        title: 'Capítulo IX: Educación y religión',
        pages: [
          'La primera obligación de todo ser humano es consigo mismo: saber vivir una vida plena y feliz. La educación verdadera consiste en enseñar a los jóvenes cómo utilizar y organizar sus mentes en planes definidos con asertividad.'
        ]
      },
      {
        title: 'Capítulo X: La autodisciplina',
        pages: [
          'Aquel que no tiene dominio sobre sí mismo no podrá dominar a otros. El autodominio se logra controlando los tres apetitos principales: el deseo por la comida excesiva, por la expresión sexual incontrolada, y el deseo de expresar opiniones sin fundamentos.'
        ]
      },
      {
        title: 'Capítulo XI: Aprender de la adversidad',
        pages: [
          'El fracaso es un estado mental temporal, una bendición oculta que rompe el control del compás hipnótico y libera la mente de hábitos estancados para ofrecernos un nuevo comienzo con mayores aprendizajes de la vida.'
        ]
      },
      {
        title: 'Capítulo XII: El entorno, el tiempo, la armonía y la cautela',
        pages: [
          'El material del que se alimentan tus pensamientos proviene de tu entorno y tus asociados. Es vital elegir personas positivas y armoniosas (Mente Maestra). La cautela y el tiempo consolidarán un destino próspero si mantienes tu fe inquebrantable.',
          'Nuestros deseos dominantes pueden verse cristalizados en sus equivalentes físicos a través de la definición de un propósito, respaldada por la definición de proyectos, con ayuda de la ley natural del compás hipnótico y el tiempo.'
        ]
      }
    ]
  },
  {
    id: 'cerebro-de-pan',
    title: 'Cerebro de pan',
    author: 'Dr. David Perlmutter',
    coverUrl: '/books/cerebro-de-pan.png',
    rating: 4.7,
    reviewCount: 420,
    language: 'Español',
    genre: 'Salud y Nutrición',
    formats: [
      { type: 'PDF', description: 'Compatibilidad universal', price: 30.00 },
      { type: 'EPUB', description: 'Ideal para e-readers', price: 30.00 }
    ],
    synopsis: 'La devastadora verdad sobre los efectos del trigo, el azúcar y los carbohidratos en el cerebro. El reconocido neurólogo Dr. David Perlmutter expone cómo los carbohidratos comunes pueden provocar inflamación silenciosa, ansiedad, insomnio e incluso incrementar el riesgo de Alzheimer. Este bestseller te dotará de un programa práctico de 30 días para transformar completamente tu salud mental y física.',
    editorial: 'Grijalbo Vital',
    publishedDate: '2014',
    pages: 329,
    isbn: '9786073135511',
    isPurchased: false,
    pdfUrl: '/books/cerebro-de-pan.pdf',
    epubUrl: '/books/cerebro-de-pan.epub',
    reviews: [
      {
        id: 'r_cp_1',
        username: 'Regina P.',
        initials: 'RP',
        verified: true,
        rating: 5,
        role: 'Nutrióloga',
        text: 'La investigación sobre cómo el azúcar afecta a la neuroplasticidad cerebral es impecable. Un libro indispensable para cualquiera que busque vivir con lucidez.'
      }
    ],
    chapters: [
      {
        title: 'Capítulo 1: La inflamación oculta en tu plato',
        pages: [
          'La mayoría de las personas asocian el comer carbohidratos con ganar peso corporal. Pocos se detienen a analizar qué ocurre a nivel neurológico. La glucosa y el gluten pueden desencadenar cascadas inflamatorias que afectan las células gliales del cerebro.',
          'Esta inflamación crónica avanza sin dolor, manifestándose de manera inicial con niebla mental, cambios repentinos de humor, dolores de cabeza y fatiga. Es vital entender que lo que pones en tu boca es el software con el que opera tu sistema nervioso.'
        ]
      },
      {
        title: 'Capítulo 2: El Programa de 30 Días para encender tu cerebro',
        pages: [
          'La reconstrucción neuronal comienza retirando los alimentos procesados de tu alacena. Incorpora grasas saludables de alta calidad como el aguacate, aceite de oliva virgen extra y omega-3 para alimentar las membranas celulares.',
          'Acompaña esta nutrición limpia con ayuno intermitente y descanso de calidad para que tu cerebro realice una limpieza linfática óptima todas las noches.'
        ]
      }
    ]
  },
  {
    id: 'codigo-mentes-extraordinarias',
    title: 'El código de las mentes extraordinarias',
    author: 'Vishen Lakhiani',
    coverUrl: '/books/codigo-mentes-extraordinarias.png',
    rating: 4.8,
    reviewCount: 290,
    language: 'Español',
    genre: 'Negocios y Éxito',
    formats: [
      { type: 'PDF', description: 'Compatibilidad universal', price: 30.00 },
      { type: 'EPUB', description: 'Ideal para e-readers', price: 30.00 }
    ],
    synopsis: '10 leyes no convencionales para redefinir tu vida y alcanzar el éxito. Vishen Lakhiani, fundador de Mindvalley, desafía tus creencias preestablecidas sobre el amor, la educación, el trabajo y las definiciones del éxito para ayudarte a rediseñar tu realidad y vivir de acuerdo con tus propias reglas de felicidad.',
    editorial: 'Edaf',
    publishedDate: '2017',
    pages: 336,
    isbn: '9788441437159',
    isPurchased: false,
    pdfUrl: '/books/codigo-mentes-extraordinarias.pdf',
    epubUrl: '/books/codigo-mentes-extraordinarias.epub',
    reviews: [
      {
        id: 'r_cme_1',
        username: 'Roberto T.',
        initials: 'RT',
        verified: true,
        rating: 5,
        role: 'Emprendedor',
        text: 'Un libro excelente para cuestionar las reglas heredadas de la sociedad. Me inspiró a reorganizar toda la visión de mi negocio.'
      }
    ],
    chapters: [
      {
        title: 'Capítulo 1: Deconstruyendo el "brules" (reglas absurdas)',
        pages: [
          'Llamo "brules" (bullshit rules) a todas aquellas normas sociales obsoletas que seguimos simplemente porque nuestros antecesores lo hacían. Creencias sobre cómo debemos ganar dinero, estructurar la familia o definir nuestra felicidad.',
          'La mente extraordinaria no sigue caminos marcados de forma ciega; los analiza, rescata lo valioso y tiene el coraje de desechar lo absurdo para escribir su propia constitución personal del éxito e influir positivamente en el planeta.'
        ]
      },
      {
        title: 'Capítulo 2: Ingeniería de la conciencia: reprogramando tu interior',
        pages: [
          'La conciencia humana opera de manera similar a un sistema operativo. Se compone de modelos de realidad (software) y sistemas de vida (hardware). Para mejorar tus resultados, debes desinstalar creencias limitantes de forma periódica.',
          'Actualízate de manera constante a través de la meditación y el agradecimiento profundo para elevar tu bienestar y rendimiento todos los días.'
        ]
      }
    ]
  },
  {
    id: 'mandar-mierda-educadamente',
    title: 'Cómo mandar a la mierda de forma educada',
    author: 'Alba Cardalda',
    coverUrl: '/books/como-mandar-a-la-mierda.png',
    rating: 4.7,
    reviewCount: 210,
    language: 'Español',
    genre: 'Bienestar y Autoayuda',
    formats: [
      { type: 'PDF', description: 'Compatibilidad universal', price: 30.00 },
      { type: 'EPUB', description: 'Ideal para e-readers', price: 30.00 }
    ],
    synopsis: 'La psicóloga experta en comunicación asertiva Alba Cardalda enseña cómo poner límites a las personas tóxicas, a las demandas excesivas de tu entorno y a las situaciones de abuso emocional sin necesidad de perder la educación, la elegancia ni la paz de tu mente en el camino.',
    editorial: 'Vergara',
    publishedDate: '2023',
    pages: 189,
    isbn: '9788418047916',
    isPurchased: false,
    pdfUrl: '/books/como-mandar-a-la-mierda-de-forma-educada.pdf',
    epubUrl: '/books/como-mandar-a-la-mierda-de-forma-educada.epub',
    reviews: [
      {
        id: 'r_mme_1',
        username: 'Gaby H.',
        initials: 'GH',
        verified: true,
        rating: 5,
        role: 'Compradora verificada',
        text: 'Fascinante enfoque de la asertividad y la comunicación no violenta. Los ejemplos de diálogos reales son oro puro.'
      }
    ],
    chapters: [
      {
        title: 'Capítulo 1: La asertividad elegante frente a los vampiros de energía',
        pages: [
          'Muchas veces confundimos la asertividad con la agresividad o la grosería. En realidad, mandar a alguien a la mierda con modales es una de las mayores muestras de inteligencia social y autocontrol.',
          'Aprende a formular respuestas calmadas, usando una entonación neutra y repitiendo tu negativa de forma firme. Este método desarma por completo la manipulación sin dar explicaciones innecesarias que otros puedan usar para negociar tu espacio personal.'
        ]
      },
      {
        title: 'Capítulo 2: El arte de decir "no" sin dar justificaciones',
        pages: [
          'Tu tiempo es tuyo por derecho de vida. No tienes por qué inventar excusas elaboradas para no asistir a eventos o rechazar favores incómodos. Un "no puedo" claro apoyado de silencio asertivo despliega respeto y seguridad intachable.',
          'El respeto mutuo se nutre de la capacidad de aceptar las negativas del prójimo sin rencores, construyendo relaciones limpias y de calidad.'
        ]
      }
    ]
  },
  {
    id: 'cuando-no-queden-mas-estrellas',
    title: 'Cuando no queden más estrellas que contar',
    author: 'María Martínez',
    coverUrl: '/books/cuando-no-queden-mas-estrellas.png',
    rating: 4.9,
    reviewCount: 610,
    language: 'Español',
    genre: 'Ficción y Romance',
    formats: [
      { type: 'PDF', description: 'Compatibilidad universal', price: 30.00 },
      { type: 'EPUB', description: 'Ideal para e-readers', price: 30.00 }
    ],
    synopsis: 'Maya ha perdido por completo el rumbo de su vida y busca reescribir su destino entre los recuerdos familiares de un pequeño pueblo costero. En este viaje profundo, descubrirá secretos guardados y aprenderá que a veces hay que contar las estrellas para curar las heridas del pasado. Una novela maravillosa sobre el perdón, amor y sanación personal.',
    editorial: 'Cross Books',
    publishedDate: '2021',
    pages: 430,
    isbn: '9788427048348',
    isPurchased: false,
    pdfUrl: '/books/cuando-no-queden-mas-estrellas.pdf',
    epubUrl: '/books/cuando-no-queden-mas-estrellas.epub',
    reviews: [
      {
        id: 'r_cme_1',
        username: 'Valeria B.',
        initials: 'VB',
        verified: true,
        rating: 5,
        role: 'Lector verificado',
        text: 'La pluma de María Martínez es pura poesía del alma. Lloré, sonreí y me sentí identificada con las batallas internas de Maya. Precioso.'
      }
    ],
    chapters: [
      {
        title: 'Capítulo 1: El eco de la marea en un corazón roto',
        pages: [
          'Maya llegó al viejo caserón costero bajo una llovizna constante que borraba del mapa la frontera de las olas del mar. La maleta que cargaba pesaba mucho menos que los fantasmas de expectativas incumplidas y promesas rotas que se aferraban a su espalda.',
          'A veces huir es el único modo de encontrarse. Frente al faro abandonado, Maya respiró el aroma a salitre y comprendió que el camino de regreso hacia nosotros mismos requiere, inevitablemente, que dejes de mentirte y permitas que la verdad desborde sobre la arena.'
        ]
      },
      {
        title: 'Capítulo 2: Cartografía de un cielo de verano',
        pages: [
          'Aprender a buscar constelaciones familiares se parece mucho a reconciliarse con las cicatrices del ayer. Hay puntos dispersos de luz que cobran sentido completo solo cuando tenemos el coraje de enlazarlos con trazo firme.',
          'Cada estrella del cielo cuenta un instante que dolió, un abrazo que faltó y, finalmente, un perdón luminoso que pacifica el latido de la vida.'
        ]
      }
    ]
  },
  {
    id: 'confia-todo-esta-bien',
    title: 'Confía (Todo está bien)',
    author: 'Laura Chica',
    coverUrl: '/books/confia-todo-esta-bien.png',
    rating: 4.8,
    reviewCount: 154,
    language: 'Español',
    genre: 'Bienestar y Autoayuda',
    formats: [
      { type: 'PDF', description: 'Compatibilidad universal', price: 30.00 },
      { type: 'EPUB', description: 'Ideal para e-readers', price: 30.00 }
    ],
    synopsis: 'La psicóloga Laura Chica construye en cada página de Confía un refugio al que acudir cuando necesites luz, donde crecer y llenarte de fuerza, donde salvarte de la oscuridad. Este es un libro para invitarte a confiar en la vida cuando no puedas hacerlo, a confiar en ti cuando necesites reponer fuerzas. Un libro para recordarte respirar profundo y seguir caminando cuando no encuentres el sentido, para abrazarte fuerte en medio del no sé y encontrar tu calma ahí.',
    editorial: 'Aguilar',
    publishedDate: '2026',
    pages: 343,
    isbn: '9788403523234',
    isPurchased: false,
    pdfUrl: '/books/confia-todo-esta-bien.pdf',
    epubUrl: '/books/confia-todo-esta-bien.epub',
    reviews: [
      {
        id: 'r_co_1',
        username: 'Patricia M.',
        initials: 'PM',
        verified: true,
        rating: 5,
        role: 'Lectora Maitri',
        text: '¡Laura nunca defrauda! Sus libros llegan siempre en el momento correcto. Confía es pura dulzura para el alma de quien busca sanar.'
      }
    ],
    chapters: [
      {
        title: 'La magia de la vida (Deja que la vida te hable)',
        pages: [
          'Cerrar los ojos. Sentir. Olvidar el pasado. Estar en el hoy. Momento presente. Este instante. Presencia. Respirar. Escuchar la vida. Sentir el aire en ti. Sonrisa en tu cara. Relajación. Paz y amor. Vacío. Plenitud. Alma. Tu cuerpo contigo. Tú contigo. Nada importa. Todo está bien.',
          'La magia es como el aire; siempre está, pero no la vemos. Como decía Deepak Chopra, cuando aprendes a fluir, te das cuenta de que el universo conspira para tu mayor evolución. No hay casualidades, sino sincronicidades perfectas.'
        ]
      },
      {
        title: 'Todo es posible (Confía en ti)',
        pages: [
          'Tus regalos. Imagina que al nacer se te regalan unos talentos para que vayas descubriéndolos durante toda tu vida, y los compartas con el mundo. Imagina que durante el camino, en vez de abrir esos regalos para ver qué hay, los envolvieras más, los escondieras o los soltaras porque no los mereces.',
          'Imagina cómo cambiaría tu vida, lo que haces, y lo que das al mundo, si te decidieras a abrirlos y disfrutarlos. Tu conexión con todo el talento que hay en ti, es tu expansión y tu luz en y para el mundo. Tú eliges qué haces con esos regalos que te ha dado la vida. Si sientes que quieres escribir, escribe. Si sientes que quieres pintar, pinta. Vive tu regalo. El mundo te está esperando.'
        ]
      },
      {
        title: 'Cuando todo se derrumba (Confía en la vida tal y como es)',
        pages: [
          'Ama tu vacío. Morimos muchas veces en la misma vida. Me gusta repetir esto para normalizar la muerte que vivimos, la vida que sentimos morir, los ciclos que comienzan y terminan y necesitamos comprender para vivirlos con más amor.',
          'En algunos momentos ese morir en vida se hace tan profundo que lo llamamos crisis existencial. Como el nombre indica, es una crisis en nuestra existencia, en la que cuestionamos todo lo que hasta ayer era aparentemente perfecto. Pierdes parte de lo que eras, mueren partes de ti, pierdes el sentido que antes guia tu vida y te servía, y te quedas lleno de vacío intentando comprender qué pasa. ¿Y ahora qué? Ahora tú. Pierdes mucho pero ganas mucho, porque tienes la oportunidad de llenar ese vacío de ti.'
        ]
      }
    ]
  },
  {
    id: 'no-me-llames-loca',
    title: 'No me llames loca',
    author: 'Gilraen Eärfalas',
    coverUrl: '/books/No me llames loca (Gilraen Eärfalas) Img.jpg',
    rating: 4.9,
    reviewCount: 245,
    language: 'Español',
    genre: 'Ficción y Fantasía',
    formats: [
      { type: 'PDF', description: 'Compatibilidad universal', price: 30.00 },
      { type: 'EPUB', description: 'Ideal para e-readers', price: 30.00 }
    ],
    synopsis: 'Nadie imagina la oscuridad que se esconde en ella. Un thriller de fantasía y misterio donde los silencios gritan más fuerte que la cordura y cada revelación rasga el velo que separa lo real de lo siniestro. Una obra hipnótica, magnética y llena de una profunda asertividad psicológica.',
    editorial: 'Planeta',
    publishedDate: '2025',
    pages: 598,
    isbn: '9788408284567',
    isPurchased: false,
    pdfUrl: '/books/no-me-llames-loca.pdf',
    epubUrl: '/books/no-me-llames-loca.epub',
    reviews: [
      {
        id: 'r_nll_1',
        username: 'Estefanía L.',
        initials: 'EL',
        verified: true,
        rating: 5,
        role: 'Amante de la fantasía oscura',
        text: 'Una lectura absolutamente magnética. Gilraen logra crear una atmósfera donde la intriga psicológica y el misterio te enganchan de principio a fin.'
      }
    ],
    chapters: [
      {
        title: 'Capítulo 1: El susurro entre las sombras',
        pages: [
          'Dicen que los locos escuchan voces. Yo prefiero llamarlos susurros que la gente normal decide ignorar para mantener su frágil calma. En la penumbra de mi habitación, donde los rayos de luna apenas dibujaban siluetas, aprendí a descifrar la verdad oculta tras el viento frío.',
          'La oscuridad no es vacía; está viva. Tiene memoria, tiene manos y a veces busca sostener tu rostro para recordarte que la cordura es solo un disfraz que nos ponemos en el desayuno y nos quitamos al cerrar los ojos.'
        ]
      },
      {
        title: 'Capítulo 2: Una mente dividida frente al espejo',
        pages: [
          'Mirarse al espejo es un acto de valentía cuando no estás del todo segura de quién te mirará de vuelta. Mi reflejo parecía sonreír un milisegundo más tarde que yo, como ensayando la normalidad.',
          'No les permitas que digan que has perdido la cabeza. Establecer límites con quienes quieren etiquetarte es la primera regla para salvarte de su propio desorden mental.'
        ]
      }
    ]
  },
  {
    id: 'como-curar-un-corazon-roto',
    title: 'Cómo Curar Un Corazón Roto. 10 Aniversario',
    author: 'Gaby Pérez Islas',
    coverUrl: '/books/Cómo curar un corazón roto TD. 10 Aniversario (Gaby Pérez Islas) Img.png',
    rating: 4.9,
    reviewCount: 395,
    language: 'Español',
    genre: 'Bienestar y Autoayuda',
    formats: [
      { type: 'PDF', description: 'Compatibilidad universal', price: 30.00 },
      { type: 'EPUB', description: 'Ideal para e-readers', price: 30.00 }
    ],
    synopsis: 'Una guía indispensable para sobrevivir a las pérdidas, el duelo y el dolor emocional. Escrita por una de las tanatólogas más destacadas de México, Gaby Pérez Islas. En este libro aprenderás a transitar el dolor de una ruptura amorosa, la muerte de un ser querido o una pérdida imprevista, encontrando herramientas de resiliencia y autoayuda para reconstruir tu vida y sanar el corazón.',
    editorial: 'Diana',
    publishedDate: '2021',
    pages: 243,
    isbn: '9786070779220',
    isPurchased: false,
    pdfUrl: '/books/como-curar-un-corazon-roto.pdf',
    epubUrl: '/books/como-curar-un-corazon-roto.epub',
    reviews: [
      {
        id: 'r_cc_1',
        username: 'María E.',
        initials: 'ME',
        verified: true,
        rating: 5,
        role: 'Compradora verificada',
        text: 'Este libro llegó en el momento exacto de mi vida. Me ha ayudado muchísimo a procesar mi duelo con paz y aceptación. Totalmente recomendado.'
      },
      {
        id: 'r_cc_2',
        username: 'Héctor Gómez',
        initials: 'HG',
        verified: true,
        rating: 5,
        role: 'Lector agradecido',
        text: 'Gaby tiene una empatía maravillosa para guiar en las pérdidas más difíciles. Un libro de cabecera para sanar.'
      }
    ],
    chapters: [
      {
        title: 'Capítulo 1: El dolor no es el fin de tu historia',
        pages: [
          'La pérdida de algo o alguien que amamos profundamente rompe nuestra concepción del futuro. El duelo no es una enfermedad de la que debas curarte rápidamente; es un proceso natural de adaptación emocional que requiere paciencia, fe y compasión hacia ti mismo.',
          'Permítete sentir la tristeza sin juzgarla como debilidad. El primer paso para reconstruir tu corazón roto es aceptar que tu dolor es real y que mereces el tiempo necesario para sanar tus cicatrices emocionales.'
        ]
      },
      {
        title: 'Capítulo 2: Herramientas tanatológicas para el día a día',
        pages: [
          'La aceptación no significa olvidar o restar importancia a lo ocurrido. Significa aprender a vivir con un nuevo diseño de realidad donde esa persona o situación ya no forma parte de tu presente cotidiano de la misma manera.',
          'Conserva los recuerdos hermosos como un tesoro de aprendizaje, toma decisiones asertivas para tu autocuidado físico y mental, y abre tu corazón a la resiliencia y a la esperanza de un nuevo amanecer.'
        ]
      }
    ]
  }
];
