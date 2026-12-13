// =====================================================================
//  COMUNIDAD johan_labs — EL ÚNICO ARCHIVO QUE TIENES QUE EDITAR
// =====================================================================
//  Cómo cambiar un link:
//   1. En Mercado Libre Afiliados, genera el link del producto.
//   2. Busca abajo el producto por su "id" y pega tu link en "link".
//   3. Guarda. Listo: la página toma el link solo.
//
//  Mientras no tengas links de afiliado, "link" puede ser una búsqueda
//  normal de Mercado Libre (así ya funciona hoy, solo que sin comisión).
//  "pendiente: true" = todavía no es link de afiliado. Abre la página con
//  ?admin al final (…/comunidad/?admin) para ver cuáles te faltan.
//  Cuando pegues tu link de afiliado, borra esa línea o ponla en false.
// =====================================================================

const ml = (q) => "https://listado.mercadolibre.com.mx/" + encodeURIComponent(q.replace(/ /g, "-"));

export const productos = [
  // ---------------- MICROCONTROLADORES ----------------
  {
    id: "arduino-uno",
    categoria: "Microcontroladores",
    nombre: "Arduino Uno R3 (compatible)",
    icono: "uno",
    que: "La placa con la que empieza casi todo: lee botones y sensores y mueve servos.",
    porque: "Es la que uso en la serie: tiene pines grandes, mil tutoriales y aguanta errores de principiante.",
    tip: "Pide la que trae cable USB. La versión CH340 funciona igual y cuesta menos.",
    link: "https://meli.la/1cY4GX5",
  },
  {
    id: "arduino-nano",
    categoria: "Microcontroladores",
    nombre: "Arduino Nano",
    icono: "nano",
    que: "Lo mismo que el Uno pero del tamaño de un dedo.",
    porque: "Para cuando la mano ya va montada en el brazo y no cabe un Uno.",
    tip: "Busca la que ya viene con los pines soldados.",
    link: "https://meli.la/2iyfZXv",
  },
  {
    id: "esp32",
    categoria: "Microcontroladores",
    nombre: "ESP32 DevKit",
    icono: "esp32",
    que: "Microcontrolador con WiFi y Bluetooth, mucho más rápido que un Arduino.",
    porque: "Para controlar la mano desde el celular o mandar datos de los sensores.",
    tip: "Para la serie no es obligatorio: empieza con Arduino.",
    link: "https://meli.la/1bjKYTw",
  },

  // ---------------- MOTORES ----------------
  {
    id: "servo-sg90",
    categoria: "Motores",
    nombre: "Micro servo SG90",
    icono: "servo",
    que: "Motorcito que gira a la posición que tú le pidas (0 a 180°).",
    porque: "Es el más barato para probar un dedo de cartón. Engranes de plástico.",
    tip: "Cómpralo en paquete de 5: sale más barato y vas a usar uno por dedo.",
    link: "https://meli.la/23P2C3K",
  },
  {
    id: "servo-mg90s",
    categoria: "Motores",
    nombre: "Micro servo MG90S (engrane metálico)",
    icono: "servo",
    que: "Mismo tamaño que el SG90 pero con engranes de metal.",
    porque: "Es el otro que uso: chiquito, con engranes de metal, cabe dentro de un dedo o la palma.",
    tip: "Si vas a cerrar el puño con fuerza, vale la pena la diferencia.",
    link: "https://meli.la/2hDBTct",
  },
  {
    id: "servo-mg995",
    categoria: "Motores",
    nombre: "Servo MG995 (engrane metálico)",
    icono: "servo",
    que: "Servo grande con engranes de metal, de los más usados en robótica.",
    porque: "Es el que uso normalmente: tiene fuerza de sobra para jalar el tendón y cerrar el dedo.",
    tip: "Al arrancar o al forzarlo jala bastante corriente. Si el Arduino se reinicia, dale su propia fuente de 5 V.",
    link: "https://meli.la/2tvCMpg",
  },
  {
    id: "servo-mg996r",
    categoria: "Motores",
    nombre: "Servo MG996R",
    icono: "servo",
    que: "Servo grande y fuerte (unos 10 kg·cm).",
    porque: "Para la muñeca o para jalar varios dedos a la vez.",
    tip: "Consume mucha corriente: nunca lo alimentes desde el 5 V del Arduino.",
    link: "https://meli.la/21LrVEa",
  },
  {
    id: "pca9685",
    categoria: "Motores",
    nombre: "Driver de servos PCA9685 (16 canales)",
    icono: "driver",
    que: "Tarjeta que controla hasta 16 servos usando solo 2 pines del Arduino.",
    porque: "Cuando ya son 5 dedos + muñeca, el Arduino solo no se da abasto.",
    tip: "Tiene su propia entrada de energía para los servos: úsala.",
    link: "https://meli.la/1jTQghR",
  },

  // ---------------- ENERGÍA ----------------
  {
    id: "fuente-5v",
    categoria: "Energía",
    nombre: "Fuente de 5 V 3 A con plug",
    icono: "power",
    que: "Eliminador de pared que da 5 V estables.",
    porque: "Los servos que tiemblan casi siempre tienen hambre de corriente. Esto lo arregla.",
    tip: "Agrega un adaptador plug hembra a bornes para conectarla a la protoboard.",
    link: "https://meli.la/2aZKGQU",
  },
  {
    id: "portapilas-4aa",
    categoria: "Energía",
    nombre: "Portapilas 4 AA con switch",
    icono: "battery",
    que: "Porta 4 pilas AA: unos 6 V para mover servos sin cable a la pared.",
    porque: "Para que la mano sea portátil mientras pruebas.",
    tip: "Con pilas recargables NiMH da 4.8 V, perfecto para servos chicos.",
    link: "https://meli.la/2PDXXzL",
  },

  // ---------------- PROTOTIPADO ----------------
  {
    id: "protoboard-jumpers",
    categoria: "Prototipado",
    nombre: "Protoboard 830 puntos + jumpers",
    icono: "proto",
    que: "Tablilla para conectar todo sin soldar, más cables para hacerlo.",
    porque: "Así armo cada prueba de la serie antes de dejarla fija.",
    tip: "Pide el kit que trae jumpers macho-macho y macho-hembra.",
    link: "https://meli.la/1pd8PuL",
  },
  {
    id: "potenciometro",
    categoria: "Prototipado",
    nombre: "Potenciómetros 10 kΩ",
    icono: "pot",
    que: "Perilla que le dice al Arduino un valor de 0 a 1023.",
    porque: "La forma más fácil de mover un dedo a mano y entender cómo funciona el control.",
    tip: "Paquete de 5 o 10, son muy baratos.",
    link: "https://meli.la/2DWAoaN",
  },
  {
    id: "botones",
    categoria: "Prototipado",
    nombre: "Push buttons 12 mm",
    icono: "button",
    que: "Botones para dar órdenes: abrir, cerrar, cambiar de agarre.",
    porque: "El primer control de la mano antes de pasar a sensores.",
    tip: "Los de 4 patas entran justo en la protoboard.",
    link: ml("push button 12mm paquete"),
    pendiente: true,
  },
  {
    id: "sensor-flex",
    categoria: "Prototipado",
    nombre: "Sensor flex",
    icono: "flex",
    que: "Tira que cambia su resistencia cuando la doblas.",
    porque: "Para copiar el movimiento de tu dedo con un guante.",
    tip: "Es caro en comparación: cómpralo hasta llegar a ese episodio.",
    // comunidad: true muestra el aviso "¿encontraste uno barato? mándamelo por DM".
    comunidad: true,
    link: ml("sensor flex arduino"),
    pendiente: true,
  },
  {
    id: "sensor-emg",
    categoria: "Prototipado",
    nombre: "Sensor muscular (EMG)",
    icono: "emg",
    que: "Lee la electricidad de tu músculo con 3 electrodos pegados en la piel.",
    porque: "Es como funcionan las prótesis de verdad: aprietas el músculo y la mano se cierra.",
    tip: "Compra electrodos extra: son de un solo uso y se despegan con el sudor.",
    link: ml("sensor muscular emg arduino electrodos"),
    pendiente: true,
  },

  {
    id: "resistencias",
    categoria: "Prototipado",
    nombre: "Kit de resistencias surtidas",
    icono: "res",
    que: "Cajita con resistencias de muchos valores.",
    porque: "Para LEDs, botones y para entender la Ley de Ohm de la serie.",
    tip: "El kit de 600 piezas (30 valores) te dura años.",
    link: "https://meli.la/2ZeFEsh",
  },
  {
    id: "capacitores",
    categoria: "Prototipado",
    nombre: "Kit de capacitores electrolíticos",
    icono: "cap",
    que: "Pequeños tanques de energía que se cargan y descargan muy rápido.",
    porque: "Uno de 470 a 1000 µF en la alimentación de los servos evita que el Arduino se reinicie cuando el servo arranca.",
    tip: "Tienen polaridad: la patita corta (franja blanca) va a GND.",
    link: "https://meli.la/1h72ygQ",
  },

  // ---------------- HERRAMIENTAS ----------------
  {
    id: "multimetro",
    categoria: "Herramientas",
    nombre: "Multímetro digital",
    icono: "meter",
    que: "Mide voltaje, corriente y continuidad.",
    porque: "Sin esto, encontrar una falla es adivinar.",
    tip: "Uno básico basta. Que tenga pitido de continuidad.",
    link: "https://meli.la/2XtdbcB",
  },
  {
    id: "pistola-silicon",
    categoria: "Herramientas",
    nombre: "Pistola de silicón caliente",
    icono: "glue",
    que: "Pega cartón, popotes y servos en segundos.",
    porque: "Es lo que más uso para armar la mano de cartón.",
    tip: "La de 20 W es suficiente. Compra barras extra.",
    link: "https://meli.la/2G4MYP1",
  },
  {
    id: "hilo-nylon",
    categoria: "Herramientas",
    nombre: "Hilo de nylon (pesca) 0.5 mm",
    icono: "thread",
    que: "Hilo delgado y muy resistente.",
    porque: "Son los tendones de la mano: el servo jala el hilo y el dedo se cierra.",
    tip: "Entre 0.4 y 0.6 mm funciona bien. No uses hilo de coser: se estira.",
    link: "https://meli.la/2Y53gpZ",
  },
];

// =====================================================================
//  KITS POR PIEZA — "todo para el dedo", "todo para la palma", etc.
//  "items" usa los "id" de arriba. "extra" son cosas de casa sin link.
//  listo: false  ->  aparece como "próximamente".
// =====================================================================
export const kits = [
  {
    id: "dedo",
    nombre: "Todo para el dedo",
    pieza: "01 / dedo",
    descripcion: "Un dedo de cartón que se cierra con un servo jalando un tendón de hilo de pescar.",
    // Lo que usa Johan en el prototipo del dedo:
    items: ["arduino-uno", "servo-mg995", "servo-mg90s", "hilo-nylon"],
    // Opcionales: aparecen marcadas como "opcional".
    opcionales: ["esp32", "fuente-5v", "pistola-silicon"],
    extra: ["Cartón de caja (corrugado)", "Planos imprimibles gratis (en mi Instagram)"],
    listo: true,
  },
  {
    id: "mano",
    nombre: "Todo para la mano completa",
    pieza: "02 / mano",
    descripcion: "Cinco dedos, cinco servos y un driver para controlarlos.",
    items: ["arduino-uno", "servo-mg995", "servo-mg90s", "pca9685", "fuente-5v", "botones"],
    extra: [],
    listo: false,
  },
  {
    id: "muneca",
    nombre: "Todo para la muñeca",
    pieza: "03 / muñeca",
    descripcion: "Un servo grande que gira la mano completa.",
    items: ["servo-mg995", "fuente-5v"],
    extra: [],
    listo: false,
  },
];

// =====================================================================
//  PLANO DE LA MANO — dónde va cada pieza (sección "plano").
//  zona = parte del dibujo que se ilumina: dedo, palma, tendon, antebrazo, energia
//  items = ids de productos de arriba.
// =====================================================================
export const plano = [
  { zona: "tendon",    titulo: "Tendones",          texto: "Hilo de pescar que corre por dentro del dedo, guiado por popotes. Cuando el servo lo jala, el dedo se cierra.", items: ["hilo-nylon"] },
  { zona: "dedo",      titulo: "Dedos",             texto: "Falanges de cartón con bisagras dobladas. Una liga por fuera hace que el dedo regrese al soltar el tendón.", items: ["pistola-silicon"] },
  { zona: "palma",     titulo: "Palma",             texto: "Aquí caben los micro servos MG90S, uno por dedo, cerca de donde nace cada tendón.", items: ["servo-mg90s"] },
  { zona: "antebrazo", titulo: "Antebrazo",         texto: "El cerebro y la fuerza: el Arduino (o ESP32) y el MG995, que tiene fuerza para jalar varios tendones.", items: ["arduino-uno", "esp32", "servo-mg995", "pca9685"] },
  { zona: "energia",   titulo: "Energía",           texto: "Los servos comen mucha corriente. Fuente propia de 5 V y un capacitor grande evitan que el Arduino se reinicie.", items: ["fuente-5v", "capacitores", "portapilas-4aa"] },
];
