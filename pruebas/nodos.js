// Historial de Lola (gata, 4 años) armado a mano con nodos, sin arreglos ni índices.
const Nodo = require("../src/estructuras/Nodo");

const vacunacion = new Nodo({ fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });
const controlPeso = new Nodo({ fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
const limpieza = new Nodo({ fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 });

// Enlazar a mano
vacunacion.siguiente = controlPeso;
controlPeso.siguiente = limpieza;
const cabeza = vacunacion;

console.log("Historial de Lola:");
let actual = cabeza;
while (actual !== null) {
  const a = actual.dato;
  console.log(`  ${a.fecha} | ${a.motivo} | ${a.veterinario} | $${a.costo.toLocaleString("es-CO")}`);
  actual = actual.siguiente;
}

let total = 0;
actual = cabeza;
while (actual !== null) {
  total += actual.dato.costo;
  actual = actual.siguiente;
}
console.log(`Total gastado por Lola: $${total.toLocaleString("es-CO")}`);

// Experimento: perder un enlace
cabeza.siguiente = null;
let visibles = 0;
actual = cabeza;
while (actual !== null) {
  visibles++;
  actual = actual.siguiente;
}
console.log(`Después de cabeza.siguiente = null solo se puede recorrer ${visibles} nodo.`);
