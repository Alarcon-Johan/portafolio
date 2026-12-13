// =====================================================================
//  EJEMPLOS DE CÓDIGO ARDUINO + SIMULACIÓN ANIMADA
//  Para agregar un ejemplo: copia uno de "ejemplos", cambia el código
//  y elige qué simulación usa (sim: "sweep" | "pot" | "boton" | "suave" | "musculo")
//  y qué piezas salen en el diagrama (circuito: "servo", "pot", "boton", "emg").
// =====================================================================

export const ejemplos = [
  {
    id: "sweep",
    titulo: "Mover un servo",
    idea: "Lo más básico: el servo va a 0°, espera, va a 180°, espera… para siempre.",
    sim: "sweep",
    circuito: ["servo"],
    codigo: `#include <Servo.h>

Servo dedo;              // nuestro servo se llama "dedo"

void setup() {
  dedo.attach(9);        // el cable naranja va al pin 9
}

void loop() {
  dedo.write(0);         // abre el dedo
  delay(1000);           // espera 1 segundo
  dedo.write(180);       // cierra el dedo
  delay(1000);           // espera 1 segundo
}`,
  },
  {
    id: "pot",
    titulo: "Potenciómetro controla el dedo",
    idea: "Giras la perilla y el dedo te copia. Mueve la perilla de la animación.",
    sim: "pot",
    circuito: ["servo", "pot"],
    codigo: `#include <Servo.h>

Servo dedo;

void setup() {
  dedo.attach(9);
  Serial.begin(9600);
}

void loop() {
  int valor = analogRead(A0);              // 0 a 1023
  int angulo = map(valor, 0, 1023, 0, 180); // lo pasamos a 0°–180°
  dedo.write(angulo);
  Serial.println(angulo);                  // míralo en el Monitor Serie
  delay(15);
}`,
  },
  {
    id: "boton",
    titulo: "Botón: abrir y cerrar",
    idea: "Cada vez que presionas el botón, el dedo cambia: abierto ↔ cerrado.",
    sim: "boton",
    circuito: ["servo", "boton"],
    codigo: `#include <Servo.h>

Servo dedo;
bool cerrado = false;

void setup() {
  dedo.attach(9);
  pinMode(2, INPUT_PULLUP);     // botón entre pin 2 y GND
}

void loop() {
  if (digitalRead(2) == LOW) {  // ¿lo presionaron?
    cerrado = !cerrado;         // cambia de estado
    dedo.write(cerrado ? 180 : 0);
    delay(300);                 // anti-rebote
  }
}`,
  },
  {
    id: "suave",
    titulo: "Cerrar suave (sin tirones)",
    idea: "En vez de saltar de golpe, avanza 1° cada 15 ms. Así no truena el cartón.",
    sim: "suave",
    circuito: ["servo"],
    codigo: `#include <Servo.h>

Servo dedo;

void setup() {
  dedo.attach(9);
}

void loop() {
  for (int a = 0; a <= 180; a++) {   // cierra poquito a poquito
    dedo.write(a);
    delay(15);
  }
  for (int a = 180; a >= 0; a--) {   // y abre igual
    dedo.write(a);
    delay(15);
  }
}`,
  },
  {
    id: "musculo",
    titulo: "Sensor muscular mueve el dedo",
    idea: "Cuando aprietas, tu cerebro manda pulsitos eléctricos al músculo. Los electrodos los captan, el sensor los hace 1000 veces más grandes y el Arduino los lee como un número. Mantén presionado el botón para apretar el músculo.",
    sim: "musculo",
    circuito: ["servo", "emg"],
    codigo: `#include <Servo.h>

Servo dedo;
int UMBRAL = 400;     // a partir de aquí cuenta como "apretar"

void setup() {
  dedo.attach(9);
  Serial.begin(9600);
}

void loop() {
  int senal = analogRead(A0);   // fuerza del músculo: 0 a 1023
  Serial.println(senal);        // míralo en el Serial Plotter

  if (senal > UMBRAL) {         // ¿apretaste?
    dedo.write(180);            // cierra el dedo
  } else {
    dedo.write(0);              // abre el dedo
  }
  delay(20);
}`,
  },
];
