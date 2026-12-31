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
  hire:'Contrátame', quote:'Cotización gratis', work:'Ver mis proyectos',
  heroLabel:'DESARROLLADOR DE PROTOTIPOS MECATRÓNICOS', headline:'De la idea a un\nprototipo que funciona',
  intro:'Soy Johan, desarrollador mecatrónico en Monterrey, México. Llevo un prototipo de punta a punta: modelo matemático, diseño en Fusion 360, electrónica, firmware y software en Python. Además diagnostiqué electrónica automotriz y de energía en laboratorios de garantías, así que diseño sabiendo cómo fallan los equipos reales.',
  embedded:'Firmware ESP32 y Arduino', mechanical:'CAD en Fusion 360', vision:'Visión artificial', animation:'Animación 3D de producto',
  trust1:'Trabajo remoto y freelance', trust2:'Respondo en menos de 24 h', 
  cad:'Mano biónica guiada por visión', hughAlt:'Ensamble CAD de la mano robótica HUGH',
  servicesLabel:'LO QUE PUEDO HACER POR TI', servicesIntro:'Elige un servicio o combínalos. Cada trabajo termina con archivos que funcionan y son tuyos: código fuente, STEP/STL, renders y una guía corta.',
  aiLabel:'NUEVO · RESCATE DE CÓDIGO HECHO CON IA', aiTitle:'¿ChatGPT te escribió el código del ESP32 y no funciona?',
  aiCopy:'El firmware generado con IA muchas veces compila pero falla en el hardware real: pines equivocados, registros inventados, loops que bloquean, Wi-Fi o librerías de sensores rotas. Mándame el código y tu placa. Encuentro el error, lo corrijo, lo pruebo en hardware y te explico qué estaba mal.',
  aiCta:'Arreglar mi código',
  portfolio:'PORTAFOLIO', selected:'Proyectos destacados', projectsIntro:'Proyectos reales que diseñé de principio a fin. Abre cualquier modelo en 3D, gíralo y acércate desde tu navegador.',
  processLabel:'CÓMO TRABAJAMOS', processTitle:'Un proceso sencillo',
  bio:'Mi experiencia viene de tres lugares: el taller mecánico familiar, los laboratorios de garantías de la industria y mis propios prototipos. En el taller aprendí a ver cómo está montado algo antes de proponer un cambio. En el laboratorio, a respaldar un diagnóstico con mediciones e imágenes. Y construyendo prototipos, cuánto cambian los resultados entre el CAD, la prueba de banco y la máquina montada.',
  toolsLabel:'HERRAMIENTAS', videoCaption:'Presentación de 30 segundos: quién soy y cómo trabajo',
  collab:'Trabajemos juntos', contactIntro:'Busco trabajo remoto en desarrollo de prototipos, sistemas embebidos, CAD o diagnóstico, y también tomo proyectos freelance. Cuéntame qué necesitas y te respondo en menos de 24 horas.',
  experienceNav:'Experiencia', experienceLabel:'TRAYECTORIA', experienceTitle:'Experiencia', educationLabel:'FORMACIÓN',
  skillsLabel:'HERRAMIENTAS', skillsTitle:'Lo que manejo', moreLabel:'MÁS PROYECTOS', moreTitle:'Más trabajo de ingeniería',
  approachLabel:'CÓMO TRABAJO', experienceCta:'Ver mi experiencia', trust3:'Experiencia en laboratorios industriales',
  researchLabel:'INVESTIGACIÓN', researchNav:'Investigación', researchCta:'Ver la mano biónica', researchTitle:'Mano biónica MP-Ultra y su modelo matemático',
  researchIntro:'Una mano robótica que diseñé desde cero: cinco dedos, una palma que se arquea y un pulgar que alcanza a los demás. Más de 200 piezas, 23 giros y 17 servos, con hilos internos que abren y cierran cada dedo sin ligas. Está completa en CAD y todavía no se imprime: antes la modelé matemáticamente (cinemática, espacio de trabajo, agarre, fuerza y esfuerzo) para saber qué va a poder hacer.',
  researchNote:'Las figuras muestran proporciones y resultados del modelo; las medidas del diseño son privadas.', researchHint:'Toca una lámina para verla completa.', researchVideo:'Cómo funciona la mano, de una articulación al movimiento completo.',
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
  order:['Ask for a quote','Pedir cotización'], includes:['Includes','Incluye'],
  playIntro:['Play intro','Ver presentación'], ascii:['ASCII preview','Vista ASCII'],
  email:['Email','Correo'], media:['Project media','Material del proyecto']
};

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
  {org:'Alarcón Systems · BM Dynamics', when:['2024 – present','2024 – actual'], role:['Prototype development and integration','Desarrollo e integración de prototipos'],
   points:[['Define the problem, pick components, model assemblies, integrate electronics, write firmware and software, test and document.','Defino el problema, selecciono componentes, modelo ensambles, integro electrónica, programo firmware y software, pruebo y documento.'],
     ['Work both on existing machines that need modifying and on devices that start as a sketch.','Trabajo tanto con máquinas existentes que hay que modificar como con dispositivos que empiezan como un boceto.']]},
  {org:'Energy Mart', when:['2026','2026'], role:['Warranty and process technician','Técnico de garantías y procesos'],
   points:[['Set up the warranty area from scratch: intake, ID, diagnosis, repair, test and logging, with physical zones and 5S.','Organicé el área de garantías desde cero: recepción, identificación, diagnóstico, reparación, prueba y registro, con zonas físicas y 5S.'],
     ['Full traceability for 72 units (folios GAR-0001 to GAR-0072), each linked to its test evidence.','Trazabilidad completa de 72 unidades (folios GAR-0001 a GAR-0072), cada una ligada a su evidencia de prueba.'],
     ['Diagnosed and repaired regulators, chargers and batteries: 22 AVR-1500-B3 regulators repaired in one shift.','Diagnostiqué y reparé reguladores, cargadores y baterías: 22 reguladores AVR-1500-B3 reparados en una jornada.'],
     ['Wrote technical reports in English and failure-distribution charts, and measured the logging bottleneck (15 s on paper vs up to 2 min digital).','Elaboré reportes técnicos en inglés y gráficas de distribución de fallas, y medí el cuello de botella del registro (15 s en papel contra hasta 2 min digital).']]},
  {org:'Magna Electronics', when:['2024 – 2026','2024 – 2026'], role:['ESD quality, warranty lab and metrology','Calidad ESD, laboratorio de garantías y metrología'],
   points:[['Failure analysis of automotive sensors, PCBs and ECUs: functional tests, digital microscope, X-ray and thermal chambers.','Análisis de fallas en sensores, tarjetas y ECU automotrices: pruebas funcionales, microscopio digital, rayos X y cámaras de temperatura.'],
     ['Dimensional measurement and GD&T with SmartScope Flash (MeasureMind 3D) and Zeiss O-Inspect.','Medición dimensional y GD&T con SmartScope Flash (MeasureMind 3D) y Zeiss O-Inspect.'],
     ['Technical reports with photos and test results; data in Excel and Power BI. ESD and LOTO practices.','Reportes técnicos con fotografías y resultados de prueba; datos en Excel y Power BI. Prácticas ESD y LOTO.']]},
  {org:'ATOS', when:['2023','2023'], role:['Full-stack web development','Desarrollo web full stack'],
   points:[['About a year building web interfaces and application logic (JavaScript, HTML, CSS).','Cerca de un año desarrollando interfaces web y lógica de aplicación (JavaScript, HTML, CSS).']]}
];

export const education = [
  [['Mechatronics Engineering','Ingeniería Mecatrónica'],['Universidad del Valle de México','Universidad del Valle de México']],
  [['Technical high school in Robotics','Bachillerato técnico en Robótica'],['EDEC · RoboCup team','EDEC · equipo de RoboCup']],
  [['Robotics teaching and projects','Docencia de robótica y proyectos'],['UTBFM','UTBFM']]
];

export const toolkit = [
  [['Firmware & hardware','Firmware y hardware'],['C/C++ (Arduino Uno, Mega)','ESP32 Wi-Fi/Bluetooth','Raspberry Pi 4/5','I²C · serial · SPI','Servos · NEMA 17/23','TB6600 · DRV8825',['Relays · MOSFET · PC817','Relés · MOSFET · PC817'],'KiCad']],
  [['Software','Software'],['Python','OpenCV','YOLOv8','PySerial','PyQt6','Flask + Socket.IO','JavaScript · HTML/CSS','Git · Linux','Rust (egui) · CMake']],
  [['Design & fabrication','Diseño y fabricación'],['Fusion 360',['Assemblies · transmissions','Ensambles · transmisiones'],['3D printing PLA/PETG','Impresión 3D PLA/PETG'],'GD&T','Blender']],
  [['Modeling & control','Modelado y control'],['Denavit-Hartenberg',['Inverse kinematics','Cinemática inversa'],'Euler-Lagrange','PID','FOC (Clarke/Park)',['Tendon torque & force','Par y fuerza en tendones']]],
  [['Diagnostics & quality','Diagnóstico y calidad'],[['Failure analysis','Análisis de fallas'],['X-ray · microscope','Rayos X · microscopio'],['Thermal chambers','Cámaras de temperatura'],'SmartScope · Zeiss O-Inspect','ESD · LOTO · 5S','Excel · Power BI']],
  [['Communication','Comunicación'],[['Technical reports (ES/EN)','Reportes técnicos (ES/EN)'],['Requirements with operators','Requisitos con operadores'],['Teaching','Docencia'],['Manim · Blender explainers','Animaciones técnicas Manim · Blender']]]
];

export const moreProjects = [
  {id:'valves', stage:['Controls · bench tested','Control · probado en banco'], title:['Valve control for a water attraction','Control de válvulas para una atracción acuática'],
   copy:['Independent control of three 24 VAC solenoid valves with Arduino, a relay module and PC817/NPN interfaces. Bench tests showed a relay “clack” on DC did not mean the valve opened; on 24 VAC it did. A transformer giving about 6 V on 127 V mains led me back to its primary, secondary and tap selection.','Control independiente de tres válvulas solenoides de 24 VCA con Arduino, módulo de relés e interfaces PC817/NPN. En banco comprobé que el “clack” con corriente directa no significaba que la válvula abriera; con 24 VCA sí. Un transformador que entregaba unos 6 V en red de 127 V me llevó a revisar primario, secundario y toma.'],
   tags:['Arduino',['Relays','Relés'],'24 VAC',['Diagnostics','Diagnóstico']]},
  {id:'adaptivecad', stage:['Software prototype','Prototipo de software'], title:['AdaptiveCAD — engineering software','AdaptiveCAD — software de ingeniería'],
   copy:['A CAD that adapts to the navigation you already know. I built a prototype in Rust with egui and OpenGL (orbit camera, selection, grid, ortho/perspective, UI presets), then moved to FreeCAD’s parametric core, building it with CMake and Ninja and defining an acceptance test on a motor flange.','Un CAD que se adapta a la navegación que ya conoces. Hice un prototipo en Rust con egui y OpenGL (cámara orbital, selección, cuadrícula, ortográfica/perspectiva, presets de interfaz) y luego pasé al núcleo paramétrico de FreeCAD, compilándolo con CMake y Ninja y definiendo una prueba de aceptación sobre una brida de motor.'],
   tags:['Rust','egui · OpenGL','FreeCAD','CMake · Ninja']},
  {id:'johanlabs', stage:['Ongoing','Activo'], title:['Johan Labs — engineering education','Johan Labs — divulgación de ingeniería'],
   copy:['Instagram series explaining electronics and robotics from zero: servos, multimeters, finger transmissions and the math model of a bionic hand. I write the scripts and animate the technical visuals. 9,000+ followers; one reel passed 280K views. It comes with a free page of Arduino code and live simulations.','Serie en Instagram que explica electrónica y robótica desde cero: servos, multímetros, transmisiones de dedos y el modelo matemático de una mano biónica. Escribo los guiones y animo las visualizaciones técnicas. Más de 9,000 seguidores; un reel pasó las 280 mil reproducciones. La acompaña una página gratuita con código de Arduino y simulaciones en vivo.'],
   tags:[['Scripts','Guiones'],'Manim · Blender',['Arduino sims','Simulaciones Arduino']], link:['./comunidad/','Open the page','Ver la página']},
  {id:'chispa', wide:true, stage:['Prototype','Prototipo'], title:['Chispa — mechatronics for schools','Chispa — mecatrónica para escuelas'],
   copy:['A web app that teaches mechatronics from zero to technical-school students: from the atom and Ohm’s law to motors, PWM and ladder logic, with an animation in every lesson, an 18-component lab and very visible error feedback. Includes a 50-minute class practice with a teacher guide and rubric.','App web que enseña mecatrónica desde cero a estudiantes de bachillerato técnico: del átomo y la ley de Ohm a motores, PWM y lógica escalera, con una animación en cada lección, un laboratorio de 18 componentes y retroalimentación de errores muy visible. Incluye una práctica de 50 minutos con guía docente y rúbrica.'],
   tags:['JavaScript',['Simulation','Simulación'],['Education','Educación']],
   images:[{file:'chispa-inicio.webp',label:['Home: live Ohm’s law circuit','Inicio: circuito de Ohm en vivo']},{file:'chispa-ohm.webp',label:['Lesson with animation','Lección con animación']},{file:'chispa-control.webp',label:['Motor start/stop with latching','Arranque y paro con enclavamiento']},{file:'chispa-retos.webp',label:['Self-checking challenges','Retos que se validan solos']}]},
  {id:'tezerak', stage:['Pilot design','Diseño de piloto'], title:['Workshop automation with Tezerak','Automatización para talleres con Tezerak'],
   copy:['Two services for machine shops: automatic intake of quote requests (incomplete requests, drawings, CAD, PDFs, photos) and follow-up of pending orders. I designed validation forms, messages and response logs, and scoped a pilot to confirm the shop recognizes the problem first.','Dos servicios para talleres: recepción automática de solicitudes de cotización (solicitudes incompletas, planos, CAD, PDF y fotos) y seguimiento de órdenes pendientes. Diseñé formularios de validación, mensajes y registros de respuesta, y definí un piloto para confirmar primero que el taller reconoce el problema.'],
   tags:['n8n',['Forms','Formularios'],['Process design','Diseño de procesos']]}
];

export const research = {
  points:[
    [['23 joints with 17 servos','23 giros con 17 servos'],['Four fingers with four joints, a five-axis thumb and a palm that arches. Some joints move together, as in the human hand, so q = Cu maps 17 servos to 23 joints.','Cuatro dedos de cuatro giros, un pulgar de cinco ejes y una palma que se arquea. Algunas articulaciones se mueven juntas, como en la mano humana, así que q = Cu lleva 17 servos a 23 giros.']],
    [['One servo fewer, about 90 % of the reach','Un servo menos, cerca del 90 % del alcance'],["Coupling the middle and tip joints keeps about 90 % of each fingertip's workspace with three servos instead of four, computed by counting cubes over thousands of postures.",'Al unir la media y la punta, cada yema conserva cerca del 90 % de su espacio de trabajo con tres servos en lugar de cuatro, calculado contando cubos sobre miles de posturas.']],
    [['Thumb and palm arch','Pulgar y arco de la palma'],['Thumb axes taken from published measurements of real thumbs (product of exponentials). With the arched palm the thumb shares more than twice as much space with the ring finger; it scores 6 of 10 on the Kapandji test.','Ejes del pulgar tomados de mediciones publicadas de pulgares reales (producto de exponenciales). Con la palma arqueada el pulgar comparte más del doble de espacio con el anular; saca 6 de 10 en la prueba de Kapandji.']],
    [['Grasp and fine manipulation','Agarre y manejo fino'],['Grasp matrix and friction cones for a cylinder and a sphere, the Ferrari-Canny quality metric, and the Yoshikawa manipulability ellipsoid to find where the finger controls best.','Matriz de agarre y conos de fricción para un cilindro y una esfera, la métrica de calidad de Ferrari y Canny, y el elipsoide de manipulabilidad de Yoshikawa para ver dónde controla mejor el dedo.']],
    [['Tendons and friction','Hilos y fricción'],["Each servo's thread is a sum of radius × angle (s = Rθ); the same matrix, transposed, gives joint torque. The capstan equation shows that lowering friction from 0.20 to 0.05 almost doubles the force that reaches the fingertip.",'El hilo de cada servo es una suma de radio por ángulo (s = Rθ); la misma matriz, transpuesta, da el par en cada giro. La ecuación del cabrestante muestra que bajar la fricción de 0.20 a 0.05 casi duplica la fuerza que llega a la yema.']],
    [["Strength, and what's left",'Resistencia, y lo que falta'],['Stress per part in PETG with one kilogram at the fingertip: the weakest part is at 64 % of its limit. Everything is calculated with the model; printing, measuring the real friction and the physical test come next.','Esfuerzo por pieza en PETG con un kilo en la yema: la más cargada llega al 64 % de lo que aguanta. Todo está calculado con el modelo; falta imprimir, medir la fricción real y la prueba física.']]
  ],
  figures:[
    {file:'mano/lamina_01.webp', label:['Designing a robotic hand','Diseño de una mano robótica']},
    {file:'mano/lamina_02.webp', label:['Exploded view: 200+ parts','Vista explotada: más de 200 piezas']},
    {file:'mano/lamina_03.webp', label:['How many motions it has: 23 joints, 17 servos','Cuántos movimientos tiene: 23 giros, 17 servos']},
    {file:'mano/lamina_04.webp', label:['Fewer servos, almost the same reach','Menos servos, casi el mismo alcance']},
    {file:'mano/lamina_05.webp', label:['Range of each joint','Giro de cada articulación']},
    {file:'mano/lamina_06.webp', label:['Closing a fist: a logarithmic spiral','Cierre de puño: una espiral logarítmica']},
    {file:'mano/lamina_07.webp', label:['The palm arch','El arco de la palma']},
    {file:'mano/lamina_08.webp', label:['What the arch is for','¿De qué sirve el arco?']},
    {file:'mano/lamina_09.webp', label:['The five axes of the thumb','Los cinco ejes del pulgar']},
    {file:'mano/lamina_10.webp', label:['Opposition','Oposición']},
    {file:'mano/lamina_11.webp', label:['Where thumb and index meet','Dónde se encuentran pulgar e índice']},
    {file:'mano/lamina_12.webp', label:['Kapandji test: 6 of 10','Prueba de Kapandji: 6 de 10']},
    {file:'mano/lamina_13.webp', label:['Grasping a cylinder and a sphere','Agarre de un cilindro y de una esfera']},
    {file:'mano/lamina_14.webp', label:['Is the grasp firm?','¿Queda bien sujeto?']},
    {file:'mano/lamina_15.webp', label:['Hard grasps and postures','Agarres y posturas difíciles']},
    {file:'mano/lamina_16.webp', label:['Workspace of every fingertip','Espacio de trabajo de cada yema']},
    {file:'mano/lamina_17.webp', label:['Fine manipulation','Manejo fino']},
    {file:'mano/lamina_18.webp', label:['Manipulability in 3D','La función de manejo en 3D']},
    {file:'mano/lamina_19.webp', label:['Force that reaches the fingertip','Fuerza que llega por el hilo']},
    {file:'mano/lamina_20.webp', label:['Will it hold? Stress per part','¿Aguanta? Esfuerzo por pieza']},
    {file:'mano/dedo_mp_ultra-1_dedo.webp', label:['Index finger, extended and flexed','Dedo índice, extendido y flexionado']},
    {file:'mano/dedo_mp_ultra-3_hilos.webp', label:['Finger: tendon transmission matrix','Dedo: matriz de transmisión por hilos']},
    {file:'mano/dedo_mp_ultra-4_compensacion.webp', label:['Finger: base compensation','Dedo: compensación de la base']},
    {file:'mano/dedo_mp_ultra-5_agarre.webp', label:['Finger: adaptive grasp','Dedo: agarre adaptable']},
    {file:'mano/dedo_mp_ultra-6_par.webp', label:['Finger: torque at each joint','Dedo: par en cada articulación']}
  ]
};

export const approach = [
  [['Start from what the operator already does','Empezar por lo que ya hace el operador'],['On the nopal machine, automating meant first understanding the knob the operator turned by hand for each pad’s thickness.','En la máquina de nopales, automatizar empezó por entender la perilla que el operador giraba a mano según el grosor de cada nopal.']],
  [['Follow the force to where it matters','Seguir la fuerza hasta donde importa'],['On a hand, 1.8 kgf·cm from an MG90S over a 1.75 cm pulley gives about 10 N of ideal tendon tension, but joint torque needs the tendon’s lever arm, and fingertip force needs posture and contact distance too.','En una mano, 1.8 kgf·cm de un MG90S sobre una polea de 1.75 cm dan unos 10 N de tensión ideal en el tendón, pero el par en la articulación necesita el brazo de palanca del tendón, y la fuerza en la punta además la postura y la distancia al contacto.']],
  [['Measure the process, not just the part','Medir el proceso, no solo la pieza'],['In warranties the repair bench was fine; the bottleneck was logging: 15 seconds on paper versus up to two minutes when the digital module froze.','En garantías el banco de reparación funcionaba bien; el cuello de botella era el registro: 15 segundos en papel contra hasta dos minutos cuando el módulo digital se congelaba.']]
];

