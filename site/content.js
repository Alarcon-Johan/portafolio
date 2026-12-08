// Add public contact details and optional media here. See README.md.
export const profile = {
  email: 'johanisrael18952@gmail.com',
  whatsapp: '528134107598',
  github: 'https://github.com/Alarcon-Johan',
  linkedin: 'https://www.linkedin.com/in/johan-martinez-alarcon/',
  portrait: ''
};
export const dfntiveMedia = {image: '', video: ''};

export const spanish = {
  closeGallery:'Cerrar', previousImage:'Anterior', nextImage:'Siguiente',
  skip:'Saltar al contenido', projects:'Proyectos', skills:'Servicios', about:'Sobre mí', contact:'Contacto', processNav:'Proceso',
  hire:'Contrátame', hireFiverr:'Contrátame en Fiverr', quote:'Cotización gratis', work:'Ver mis proyectos',
  heroLabel:'DESARROLLADOR DE PROTOTIPOS · HARDWARE + SOFTWARE', headline:'De la idea a un\nprototipo que funciona',
  intro:'Soy Johan, desarrollador mecatrónico en Monterrey, México. Diseño la carcasa, escribo el firmware y hago el software de visión, para que tu proyecto no ande brincando entre tres freelancers.',
  embedded:'Firmware ESP32 y Arduino', mechanical:'CAD en Fusion 360', vision:'Visión artificial', animation:'Animación 3D de producto',
  trust1:'Remoto · todo el mundo', trust2:'Respondo en menos de 24 h', trust3:'Archivos fuente incluidos',
  cad:'Mano biónica guiada por visión', hughAlt:'Ensamble CAD de la mano robótica HUGH',
  servicesLabel:'LO QUE PUEDO HACER POR TI', servicesIntro:'Elige un servicio o combínalos. Cada trabajo termina con archivos que funcionan y son tuyos: código fuente, STEP/STL, renders y una guía corta.',
  aiLabel:'NUEVO · RESCATE DE CÓDIGO HECHO CON IA', aiTitle:'¿ChatGPT te escribió el código del ESP32 y no funciona?',
  aiCopy:'El firmware generado con IA muchas veces compila pero falla en el hardware real: pines equivocados, registros inventados, loops que bloquean, Wi-Fi o librerías de sensores rotas. Mándame el código y tu placa. Encuentro el error, lo corrijo, lo pruebo en hardware y te explico qué estaba mal.',
  aiCta:'Arreglar mi código',
  portfolio:'PORTAFOLIO', selected:'Proyectos destacados', projectsIntro:'Proyectos reales que diseñé de principio a fin. Abre cualquier modelo en 3D, gíralo y acércate desde tu navegador.',
  processLabel:'CÓMO TRABAJAMOS', processTitle:'Un proceso sencillo',
  bio:'Soy desarrollador mecatrónico y he trabajado en los dos lados de un producto: creando prototipos desde cero y diagnosticando electrónica en laboratorios industriales de garantías y reparación. Eso último me enseñó cómo fallan los dispositivos reales, y diseño para evitarlo.',
  toolsLabel:'HERRAMIENTAS', videoCaption:'Presentación de 30 segundos: quién soy y cómo trabajo',
  collab:'Construyamos tu prototipo', contactIntro:'Cuéntame qué quieres construir, qué placa o software usas y para cuándo lo necesitas. Te respondo en menos de 24 horas con un plan y una cotización.',
  footer:'Desarrollador de prototipos · Firmware · CAD · Visión · Monterrey, MX'
};

export const ui = {
  load:['Explore 3D','Explorar en 3D'], loading:['Loading model…','Cargando modelo…'],
  error:['Could not open the model. Check your connection and WebGL settings, then retry.','No se pudo abrir el modelo. Revisa tu conexión y la configuración de WebGL e inténtalo de nuevo.'],
  retry:['Retry 3D','Reintentar carga 3D'], reset:['Reset view','Restablecer vista'],
  front:['Front view','Vista frontal'],side:['Side view','Vista lateral'], brief:['Design brief','Objetivo de diseño'],notes:['Design notes','Notas de diseño'],
  left:['Rotate left','Girar a la izquierda'], right:['Rotate right','Girar a la derecha'],
  closer:['Zoom in','Acercar'], farther:['Zoom out','Alejar'],
  expand:['Full screen','Pantalla completa'],collapse:['Exit full screen','Salir de pantalla completa'],
  hint:['Drag to orbit. Shift-drag or right-drag to pan. Scroll to zoom. On touch, use two fingers to pan and pinch to zoom. Keyboard: arrows rotate, Shift + arrows pan, +/− zoom, Home resets.','Arrastra para girar. Usa Mayús o el botón derecho al arrastrar para desplazar. La rueda acerca y aleja. En pantalla táctil, desplaza con dos dedos o pellizca para ajustar el zoom. Teclado: flechas para girar, Mayús + flechas para desplazar, +/− para zoom e Inicio para restablecer.'],
  spin:['Auto-rotate','Giro automático'], pause:['Pause rotation','Pausar giro'],
  pending:['Contact details will be added before launch.','Los datos de contacto se añadirán antes de publicar.'],
  order:['Order on Fiverr','Pedir en Fiverr'], includes:['Includes','Incluye'],
  playIntro:['Play intro','Ver presentación'], ascii:['ASCII preview','Vista ASCII'],
  email:['Email','Correo'], media:['Project media','Material del proyecto']
};

export const fiverr = 'https://www.fiverr.com/johan_alar';

export const services = [
  {icon:'⎓', shape:'signal', title:['ESP32 & Arduino firmware','Firmware para ESP32 y Arduino'],
   copy:['Firmware that runs reliably on real hardware: sensors, motors, displays, Wi-Fi, Bluetooth and MQTT.','Firmware que funciona de verdad en el hardware: sensores, motores, pantallas, Wi-Fi, Bluetooth y MQTT.'],
   items:[['New firmware from your idea or spec','Firmware nuevo a partir de tu idea o especificación'],['Fixing AI-generated or inherited code','Arreglo de código hecho con IA o heredado'],['Arduino IDE or PlatformIO, commented code','Arduino IDE o PlatformIO, código comentado'],['Wiring diagram and test notes','Diagrama de conexiones y notas de prueba']]},
  {icon:'⚙', shape:'cube', title:['Fusion 360 enclosures & parts','Carcasas y piezas en Fusion 360'],
   copy:['Enclosures and functional parts designed around your electronics and ready to 3D print or manufacture.','Carcasas y piezas funcionales diseñadas alrededor de tu electrónica, listas para imprimir en 3D o fabricar.'],
   items:[['Enclosures for ESP32, Raspberry Pi and custom PCBs','Carcasas para ESP32, Raspberry Pi y PCBs propias'],['Mounts, brackets, gears and mechanisms','Soportes, bases, engranes y mecanismos'],['Tolerances tested on real prints','Tolerancias probadas en impresiones reales'],['STEP, STL and Fusion 360 source files','Archivos STEP, STL y fuente de Fusion 360']]},
  {icon:'◎', shape:'eye', title:['Computer vision & synthetic data','Visión artificial y datos sintéticos'],
   copy:['Detection, counting and tracking with Python and OpenCV, from a quick proof of concept to an edge device.','Detección, conteo y seguimiento con Python y OpenCV, desde una prueba de concepto rápida hasta un dispositivo en el borde.'],
   items:[['Object detection with YOLO-style models','Detección de objetos con modelos tipo YOLO'],['Labeled synthetic datasets rendered in Blender','Datasets sintéticos etiquetados renderizados en Blender'],['Raspberry Pi and camera integration','Integración con Raspberry Pi y cámara'],['Clean Python code you can extend','Código Python limpio que puedes ampliar']]},
  {icon:'▣', shape:'torus', title:['3D product animations','Animaciones 3D de producto'],
   copy:['Renders and short animations that explain how your product or mechanism works, for Kickstarter, sales or training.','Renders y animaciones cortas que explican cómo funciona tu producto o mecanismo, para Kickstarter, ventas o capacitación.'],
   items:[['Exploded views and assembly sequences','Vistas explosionadas y secuencias de ensamble'],['Built from your CAD files','Hechas a partir de tus archivos CAD'],['Vertical and horizontal formats','Formatos vertical y horizontal'],['Blender and Fusion 360','Blender y Fusion 360']]}
];

export const process = [
  [['Tell me the idea','Cuéntame la idea'],['Send a message with what you need, photos, code or sketches. A rough idea is enough.','Mándame un mensaje con lo que necesitas, fotos, código o bocetos. Con una idea general basta.']],
  [['Plan and quote','Plan y cotización'],['Within 24 hours you get a clear scope, price and delivery date. No surprises.','En menos de 24 horas recibes alcance, precio y fecha de entrega claros. Sin sorpresas.']],
  [['Build with updates','Desarrollo con avances'],['I share progress photos, videos or test results while I work, so you can give feedback early.','Te comparto fotos, videos o resultados de pruebas mientras trabajo, para que opines desde el principio.']],
  [['Delivery and support','Entrega y soporte'],['You receive all source files and a short guide. Revisions are included.','Recibes todos los archivos fuente y una guía corta. Las revisiones están incluidas.']]
];

export const experience = [
  [['Prototype development','Desarrollo de prototipos'],['Robotic hands, actuators and automated machinery: CAD, electronics and control.','Manos robóticas, actuadores y maquinaria automatizada: CAD, electrónica y control.']],
  [['Electronics diagnostics','Diagnóstico electrónico'],['Failure analysis and repair in industrial warranty labs, plus metrology.','Análisis de fallas y reparación en laboratorios industriales de garantías, además de metrología.']],
  [['Full-stack web development','Desarrollo web full stack'],['Web apps and dashboards, useful for connecting devices to the cloud.','Aplicaciones web y dashboards, útiles para conectar dispositivos a la nube.']]
];
