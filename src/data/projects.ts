import splashImg from '../assets/splash.png';
import uru1Img from '../assets/uru1.jpeg';
import uru2Img from '../assets/uru2.jpeg';
import uru3Img from '../assets/uru3.jpeg';
import uru4Img from '../assets/uru4.jpeg';
import uru5Img from '../assets/uru5.jpeg';
import uru6Img from '../assets/uru6.jpeg';
import uru7Img from '../assets/uru7.jpeg';
import uru8Img from '../assets/uru8.jpeg';
import stock1Img from '../assets/stock1.png';
import stock2Img from '../assets/stock2.png';
import stock3Img from '../assets/stock3.png';
import stock4Img from '../assets/stock4.png';
import stock5Img from '../assets/stock5.png';
import nomada1Img from '../assets/nomada1.png';
import nomada2Img from '../assets/nomada2.png';
import nomada3Img from '../assets/nomada3.png';

export type ProjectCategory =
  | 'all'
  | 'games-2d'
  | 'games-3d'
  | 'blender'
  | 'fusion-360'
  | 'web'
  | 'desktop'
  | 'mobile'
  | 'vanilla-js';

export interface Project {
  id: string;
  title: string;
  year: string;
  category: Exclude<ProjectCategory, 'all'>;
  featured?: boolean;
  summary: string;
  tags: string[];
  mediaType: 'image';
  mediaSrc: string;
  gallery?: string[];
  galleryCaptions?: string[];
  demoUrl?: string;
  ctaLabel?: string;
  statusNote?: string;
}

const MOBILE_APP_TAGS = [
  'React Native',
  'Expo SDK 57',
  'TypeScript',
  'Expo Router',
  'SQLite',
  'Leaflet',
];

export const PROJECTS: Project[] = [
  {
    id: 'nomada',
    title: 'Nómada · Reservas turísticas',
    year: '2026',
    category: 'web',
    featured: true,
    summary:
      'Sistema de reservas de excursiones con cupos en tiempo real, comprobantes en PDF, mapa interactivo y panel de estadísticas. Stack: Laravel 12, PHP y MySQL. Decisión técnica: bloqueo transaccional de cupos para evitar sobreventa.',
    tags: ['Laravel 12', 'PHP', 'MySQL', 'Blade', 'Leaflet', 'DomPDF'],
    mediaType: 'image',
    mediaSrc: nomada1Img,
    gallery: [nomada1Img, nomada2Img, nomada3Img],
  },
  {
    id: 'gestion-stock',
    title: 'Sistema de gestión de stock',
    year: '2026',
    category: 'web',
    summary:
      'Sistema para controlar inventario: registro de movimientos de entrada y salida, alertas de stock bajo y reportes por producto.',
    tags: ['Gestión de stock', 'Inventario', 'Alertas', 'En desarrollo'],
    mediaType: 'image',
    mediaSrc: stock1Img,
    gallery: [stock1Img, stock2Img, stock3Img, stock4Img, stock5Img],
  },
  // --- Proyectos destacados (Perfil Frontend / Desarrollo Web) ---
  {
    id: 'tuttipizzas',
    title: 'TuttiPizzas',
    year: '2025',
    category: 'web',
    featured: true,
    summary:
      'Catálogo interactivo de pizzería artesanal con filtros, búsqueda, notas por producto, carrito persistente, cupones y consulta de eventos. Stack: HTML5, CSS3, Bootstrap 5 y Vanilla JS. Decisión técnica: persistencia en localStorage y cuentas con hash SHA-256 sin depender de backend.',
    tags: ['Web', 'Vanilla JS', 'Bootstrap 5', 'localStorage', 'SHA-256'],
    mediaType: 'image',
    mediaSrc: './media/tuttiPizas.png',
    demoUrl: 'https://solangeblanc.github.io/Pizzeria/',
    ctaLabel: 'Visitar sitio',
  },
  {
    id: 'alta-mila',
    title: 'Alta Mila',
    year: '2025',
    category: 'web',
    summary:
      'Sitio de catálogo y delivery con filtros por categoría, búsqueda en tiempo real, cupones y acceso directo a canales de entrega. Stack: HTML5, Tailwind CSS, Vanilla JS y localStorage. Decisión técnica: carrito lateral persistente en localStorage y selector entre PedidosYa y Rappi.',
    tags: ['Web', 'Tailwind CSS', 'Vanilla JS', 'localStorage'],
    mediaType: 'image',
    mediaSrc: './media/altaMila.png',
    demoUrl: 'https://solangeblanc.github.io/AltaMila/',
    ctaLabel: 'Visitar sitio',
  },
  {
    id: 'galeria-virtual',
    title: 'Galería Virtual Fabio Allois',
    year: '2026',
    category: 'web',
    summary:
      'Exposición artística digital pensada para mostrar obras de forma limpia y adaptable a distintos tamaños de pantalla. Stack: HTML5, CSS3, JavaScript y Netlify. Decisión técnica: navegación visual simple y jerarquía centrada en la obra.',
    tags: ['Web', 'UI/UX', 'JavaScript', 'Netlify'],
    mediaType: 'image',
    mediaSrc: './media/fabio.png',
    demoUrl: 'https://galeriavirtualfabioallois.netlify.app/',
    ctaLabel: 'Visitar sitio',
  },
  {
    id: 'tienda-camisetas',
    title: 'Tienda de Camisetas',
    year: '2025',
    category: 'web',
    summary:
      'Prototipo de tienda enfocada en indumentaria de básquet con catálogo visual y recorrido directo. Stack: HTML5, CSS3, JavaScript y GitHub Pages. Decisión técnica: grilla clara y navegación ágil para explorar productos.',
    tags: ['Web', 'E-commerce', 'GitHub Pages'],
    mediaType: 'image',
    mediaSrc: './media/basquet.png',
    demoUrl: 'https://solangeblanc.github.io/tienda_de_camisetas/#',
    ctaLabel: 'Visitar sitio',
  },

  // --- Simuladores, Web, Aplicaciones y 3D (2025 - 2026) ---
  {
    id: 'calculadora-cientifica',
    title: 'Calculadora Científica',
    year: '2026',
    category: 'vanilla-js',
    summary:
      'Calculadora con funciones trigonométricas, logaritmos, potencias, factoriales y soporte de teclado. Stack: HTML5, CSS3 Grid y Vanilla JS. Decisión técnica: modo DEG/RAD y evaluación controlada de expresiones con validación matemática en lugar de eval().',
    tags: ['JavaScript', 'Vanilla JS', 'CSS Grid', 'DEG/RAD'],
    mediaType: 'image',
    mediaSrc: './media/calculadora-cientifica.png',
    demoUrl: 'https://solangeblanc.github.io/Calculadoracientifica/',
    ctaLabel: 'Probar app',
  },
  {
    id: 'taller-simulacion',
    title: 'Taller de Simulación',
    year: '2025',
    category: 'web',
    summary:
      'Trabajo práctico académico que reúne un simulador interactivo dentro de una propuesta educativa. Stack: HTML5, CSS3 y JavaScript. Decisión técnica: separar el entorno de aprendizaje del simulador para mantener el código modular.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Simulación'],
    mediaType: 'image',
    mediaSrc: './media/simulador.png',
    demoUrl: 'https://solangeblanc.github.io/tallerdesimulacion2025/',
    ctaLabel: 'Visitar sitio',
  },
  {
    id: 'armonia-reiki',
    title: 'Armonía · Gestión Terapéutica',
    year: '2026',
    category: 'desktop',
    featured: true,
    summary:
      'Aplicación de escritorio para llevar registro de consultantes y sesiones de Reiki, Tarot y Flores de Bach, con exportación a PDF y acceso a WhatsApp Web. Stack: Python, CustomTkinter, Supabase SQL y FPDF. Decisión técnica: base SQL en la nube combinada con generación de reportes PDF.',
    tags: ['Python', 'CustomTkinter', 'Supabase SQL', 'FPDF'],
    mediaType: 'image',
    mediaSrc: './media/armonia.jpg',
    demoUrl: 'https://github.com/solangeblanc/Armonia_reiki_a_distancia.git',
    ctaLabel: 'Ver repositorio',
  },
  {
    id: 'turnos-estetica',
    title: 'Sistema de Turnos Estética',
    year: '2025',
    category: 'desktop',
    summary:
      'Trabajo práctico de cursada para gestionar turnos, categorías, servicios, modificaciones o bajas y estadísticas básicas. Stack: Python y CSV. Decisión técnica: exportación a CSV para revisar datos y resumir información operativa.',
    tags: ['Python', 'Desktop', 'CSV', 'Trabajo práctico'],
    mediaType: 'image',
    mediaSrc: './media/turnos.png',
    demoUrl: 'https://github.com/solangeblanc/turnero_estetica',
    ctaLabel: 'Ver repositorio',
  },
  {
    id: 'App directorio-de-comercios',
    title: ' App Móvil Directorio de Comercios',
    year: '2026',
    category: 'mobile',
    summary:
      'Aplicación móvil para el Centro Comercial, Industrial y de Servicios de Concepción del Uruguay (Entre Ríos), desarrollada como frontend conectado a api-directorioComercios. Permite buscar comercios, filtrar por rubro y horario ("Abierto ahora"), ordenar por cercanía, explorar un mapa con Leaflet, ver promociones con código QR, gestionar favoritos y reseñas con cola offline (SQLite/kv-store) y operar un panel para comercios con escaneo QR y validación. Stack: Expo SDK 57, React Native, TypeScript, Expo Router, Axios y SQLite.',
    tags: MOBILE_APP_TAGS,
    mediaType: 'image',
    mediaSrc: uru2Img,
    gallery: [
      uru1Img,
      splashImg,
      uru2Img,
      uru3Img,
      uru4Img,
      uru5Img,
      uru6Img,
      uru7Img,
      uru8Img,
    ],
    galleryCaptions: [
      'Pantalla de carga (splash)',
      'Ícono en el lanzador del dispositivo',
      'Inicio — Búsqueda, métricas y rubros',
      'Listado de comercios y filtros rápidos',
      'Promociones vigentes, próximas y por vencer',
      'Mapa de comercios con Leaflet y OpenStreetMap',
      'Registro de cuenta de usuario',
      'Perfil de vecino, favoritos, avisos y bloqueo',
      'Ficha del comercio, horarios y reseñas',
    ],
    statusNote:
      'Frontend móvil (requiere API api-directorioComercios); modo offline con SQLite y avisos locales.',
  },
  {
    id: 'app ciudad-turistica',
    title: 'App Móvil Ciudad Turística',
    year: '2026',
    category: 'mobile',
    summary:
      'Diseño y flujo de aplicación móvil enfocado en carga de datos, navegación entre pantallas y consulta de detalle. Stack: interfaz móvil (UI/UX). Decisión técnica: recorrido directo por pantallas para mantener claro el registro y la vista detallada.',
    tags: MOBILE_APP_TAGS,
    mediaType: 'image',
    mediaSrc: './media/colon1.jpeg',
    gallery: [
      './media/colon1.jpeg',
      './media/colon2.jpeg',
      './media/colon3.jpeg',
      './media/colon4.jpeg',
    ],
    galleryCaptions: [
      'Pantalla 1',
      'Pantalla 2',
      'Pantalla 3',
      'Pantalla 4',
    ],
  },
  {
    id: 'casa-futurista',
    title: 'Casa Futurista',
    year: '2026',
    category: 'games-3d',
    featured: true,
    summary:
      'Desafío: lograr un recorrido 3D con identidad visual coherente y buena lectura del espacio. Stack: Unity y C#. Decisión técnica: ambientación, iluminación y scripts en C# para sostener la interacción.',
    tags: ['Unity', 'C#', '3D'],
    mediaType: 'image',
    mediaSrc: './media/casa.png',
    demoUrl: 'https://solblanc1978.itch.io/prototipo-de-casa-futurista',
    ctaLabel: 'Jugar',
  },
  {
    id: 'robotino',
    title: 'Robotino: El Mecatrón Perdido',
    year: '2026',
    category: 'games-2d',
    featured: true,
    summary:
      'Desafío: construir un plataformas 2D entretenido con ritmo de avance, obstáculos y exploración. Stack: Construct y HTML5. Decisión técnica: diseño gradual de niveles y ajuste de obstáculos por tramos.',
    tags: ['Construct', '2D', 'Game Design'],
    mediaType: 'image',
    mediaSrc: './media/robotino.png',
    demoUrl: 'https://solblanc1978.itch.io/robotino-el-mecatron-perdido',
    ctaLabel: 'Jugar',
  },
  {
    id: 'aventura-papel',
    title: 'Aventura de Papel',
    year: '2025',
    category: 'games-2d',
    summary:
      'Desafío: mantener una estética ilustrada uniforme mientras sube la dificultad de los niveles. Stack: Construct y HTML5. Decisión técnica: lógica de eventos y progresión escalonada por etapas.',
    tags: ['Construct', '2D', 'HTML5'],
    mediaType: 'image',
    mediaSrc: './media/coco.png',
    demoUrl: 'https://aventuradepapelv101.netlify.app/',
    ctaLabel: 'Jugar',
  },
  {
    id: 'modelado-3d',
    title: 'Modelado 3D · Blender',
    year: '2026',
    category: 'blender',
    summary: 'Escenas modeladas y renderizadas en Blender, con foco en el render final y los acabados.',
    tags: ['Blender', 'Modelado 3D', 'Render'],
    mediaType: 'image',
    mediaSrc: './media/hamburguesa.png',
    gallery: ['./media/hamburguesa.png', './media/hamburguesa1.png'],
    galleryCaptions: ['Hamburguesa con sésamo — Blender', 'Hamburguesa vista lateral — Blender'],
  },
  {
    id: 'modelado-fusion-360',
    title: 'Modelado 3D · Fusion 360',
    year: '2026',
    category: 'fusion-360',
    summary: 'Piezas modeladas en Fusion 360 con enfoque geométrico y precisión dimensional, como un ajedrez y un minion.',
    tags: ['Fusion 360', 'Modelado 3D', 'CAD'],
    mediaType: 'image',
    mediaSrc: './media/ajedrez.png',
    gallery: ['./media/ajedrez.png', './media/ajedrez1.png', './media/minion,png.png'],
    galleryCaptions: ['Ajedrez — Fusion 360 (Vista 1)', 'Ajedrez — Fusion 360 (Vista 2)', 'Minion — Fusion 360'],
  },

  // --- Mini Apps Vanilla JS (2023) ---
  {
    id: 'pomodoro-js',
    title: 'PomodoroJs',
    year: '2023',
    category: 'vanilla-js',
    summary:
      'Temporizador de enfoque de 25 minutos con descansos cortos y largos, control de ciclos y lista de tareas. Stack: HTML5, CSS3 y Vanilla JS. Decisión técnica: manejo de estados del temporizador y alternancia de bloques en el DOM.',
    tags: ['Vanilla JS', 'HTML5', 'CSS3', 'Productividad'],
    mediaType: 'image',
    mediaSrc: './media/pomodoro.png',
    demoUrl: 'https://solangeblanc.github.io/PomodoroJs/',
    ctaLabel: 'Probar app',
  },
  {
    id: 'calculadora-js',
    title: 'CalculadoraJs',
    year: '2023',
    category: 'vanilla-js',
    summary:
      'Calculadora básica con operaciones aritméticas en tiempo real y borrado/limpieza de pantalla. Stack: HTML5, CSS3 y Vanilla JS. Decisión técnica: actualización directa del visor y control de estado al encadenar operaciones.',
    tags: ['Vanilla JS', 'HTML5', 'CSS3', 'DOM'],
    mediaType: 'image',
    mediaSrc: './media/calculadora.png',
    demoUrl: 'https://solangeblanc.github.io/CalculadoraJs/',
    ctaLabel: 'Probar app',
  },
  {
    id: 'piano-js',
    title: 'PianoJs',
    year: '2023',
    category: 'vanilla-js',
    summary:
      'Piano virtual con teclas bicolor, disparo de notas y respuesta visual al interactuar. Stack: HTML5, CSS3 y Vanilla JS. Decisión técnica: sincronización entre eventos de usuario, audio y estados visuales.',
    tags: ['Vanilla JS', 'HTML5', 'CSS3', 'Audio'],
    mediaType: 'image',
    mediaSrc: './media/piano.png',
    demoUrl: 'https://solangeblanc.github.io/PianoJs/',
    ctaLabel: 'Probar app',
  },
  {
    id: 'licuadora-js',
    title: 'LicuadoraJs',
    year: '2023',
    category: 'vanilla-js',
    summary:
      'Simulador interactivo con encendido/apagado, movimiento y sonido. Stack: HTML5, CSS3 y Vanilla JS. Decisión técnica: coordinación de animaciones CSS y efectos sonoros según el estado activo.',
    tags: ['Vanilla JS', 'HTML5', 'CSS3', 'Animación'],
    mediaType: 'image',
    mediaSrc: './media/licuadora.png',
    demoUrl: 'https://solangeblanc.github.io/LicuadoraJs/',
    ctaLabel: 'Probar app',
  },
  {
    id: 'hornito-js',
    title: 'HornitoJS',
    year: '2023',
    category: 'vanilla-js',
    summary:
      'Mini app interactiva con cambios de estado visual y respuesta sonora ante acciones del usuario. Stack: HTML5, CSS3 y Vanilla JS. Decisión técnica: control de estados en el DOM combinado con feedback de audio.',
    tags: ['Vanilla JS', 'HTML5', 'CSS3', 'Interactivo'],
    mediaType: 'image',
    mediaSrc: './media/hornito.jpg',
    demoUrl: 'https://solangeblanc.github.io/HornitoJs/',
    ctaLabel: 'Probar app',
  },
];