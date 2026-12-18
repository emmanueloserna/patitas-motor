// Compara las versiones recursivas de la lista con las iterativas.
const RegistroClinico = require("../src/dominio/RegistroClinico");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const { atenciones } = require("../src/datos/datosClinica");

function revisar(nombre, condicion) {
  console.log(`${condicion ? "OK   " : "FALLA"} ${nombre}`);
}

const registro = new RegistroClinico();
for (const { mascota, especie, ...atencion } of atenciones) {
  registro.registrarAtencion(mascota, atencion);
}

for (const mascota of registro.mascotas()) {
  const lista = registro.obtenerHistorial(mascota);
  let costoIterativo = 0;
  lista.recorrer((a) => (costoIterativo += a.costo));
  const vacuna = (a) => a.motivo.includes("Vacunación");
  revisar(`${mascota}: tamanioRecursivo = ${lista.tamanioRecursivo()}`, lista.tamanioRecursivo() === lista.obtenerTamanio());
  revisar(`${mascota}: costoTotalRecursivo = ${lista.costoTotalRecursivo()}`, lista.costoTotalRecursivo() === costoIterativo);
  revisar(`${mascota}: buscarRecursivo(vacunación) igual a buscar`, lista.buscarRecursivo(vacuna) === lista.buscar(vacuna));
}

console.log("\nHistorial de Lola al revés:");
registro.obtenerHistorial("Lola").imprimirAlReves((a) => `  ${a.fecha} ${a.motivo}`);

const vacia = new ListaEnlazada();
revisar("lista vacía: tamaño 0, costo 0, buscar null", vacia.tamanioRecursivo() === 0 && vacia.costoTotalRecursivo() === 0 && vacia.buscarRecursivo(() => true) === null);

// Lista enorme: la recursión se queda sin pila
const grande = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
  grande.agregarAlFinal({ costo: 1 });
}
let inicio = performance.now();
let iterativo = 0;
grande.recorrer(() => iterativo++);
console.log(`\n100.000 nodos, conteo iterativo: ${iterativo} en ${(performance.now() - inicio).toFixed(2)} ms`);
try {
  grande.tamanioRecursivo();
  console.log("100.000 nodos, tamanioRecursivo: terminó sin error");
} catch (error) {
  console.log(`100.000 nodos, tamanioRecursivo: ${error.name}: ${error.message}`);
}

// ¿Hasta dónde aguanta?
for (const n of [1000, 5000, 10000, 20000]) {
  const lista = new ListaEnlazada();
  for (let i = 0; i < n; i++) lista.agregarAlFinal({ costo: 1 });
  try {
    inicio = performance.now();
    lista.tamanioRecursivo();
    console.log(`  ${n} nodos: OK en ${(performance.now() - inicio).toFixed(2)} ms`);
  } catch (error) {
    console.log(`  ${n} nodos: ${error.name}`);
  }
}
