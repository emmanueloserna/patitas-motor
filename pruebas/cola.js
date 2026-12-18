// Pruebas de la Cola con turnos de la recepción, y medición contra un arreglo con shift.
const Cola = require("../src/estructuras/Cola");

function revisar(nombre, condicion) {
  console.log(`${condicion ? "OK   " : "FALLA"} ${nombre}`);
}

const cola = new Cola();
revisar("desencolar en cola vacía devuelve null", cola.desencolar() === null && cola.frente === null && cola.final === null);

const turnos = [
  { mascota: "Lola", tutor: "Ana", horaLlegada: "8:00", motivo: "Control de peso" },
  { mascota: "Toby", tutor: "Carlos", horaLlegada: "8:05", motivo: "Vacunación" },
  { mascota: "Mía", tutor: "Laura", horaLlegada: "8:10", motivo: "Control posquirúrgico" },
  { mascota: "Max", tutor: "Pedro", horaLlegada: "8:20", motivo: "Revisión de piel" },
  { mascota: "Luna", tutor: "Sofía", horaLlegada: "8:30", motivo: "Desparasitación" },
];
turnos.forEach((turno) => cola.encolar(turno));
revisar("encolar 5 turnos -> tamaño 5", cola.tamanio() === 5);
revisar("verFrente es Lola y no la saca", cola.verFrente().mascota === "Lola" && cola.tamanio() === 5);
revisar("desencolar saca a Lola (la primera en llegar)", cola.desencolar().mascota === "Lola");
revisar("ahora el frente es Toby y quedan 4", cola.verFrente().mascota === "Toby" && cola.tamanio() === 4);

const orden = [];
while (!cola.estaVacia()) {
  orden.push(cola.desencolar().mascota);
}
revisar(`salen en orden de llegada: ${orden.join(", ")}`, orden.join(",") === "Toby,Mía,Max,Luna");
revisar("al vaciarse, frente y final quedan en null", cola.frente === null && cola.final === null && cola.tamanio() === 0);

// Medición: 100.000 turnos que entran y salen
const N = 100000;
let inicio = performance.now();
const colaGrande = new Cola();
for (let i = 0; i < N; i++) colaGrande.encolar(i);
while (!colaGrande.estaVacia()) colaGrande.desencolar();
const msCola = performance.now() - inicio;

inicio = performance.now();
const arreglo = [];
for (let i = 0; i < N; i++) arreglo.push(i);
while (arreglo.length > 0) arreglo.shift();
const msArreglo = performance.now() - inicio;

console.log(`\n${N.toLocaleString("es-CO")} encolar + desencolar | Cola con nodos: ${msCola.toFixed(2)} ms | arreglo push/shift: ${msArreglo.toFixed(2)} ms`);
