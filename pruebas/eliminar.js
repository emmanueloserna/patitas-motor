// Pruebas de buscar, insertarDespuesDe y eliminar, con sus casos borde.
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

function crear(...datos) {
  const lista = new ListaEnlazada();
  datos.forEach((dato) => lista.agregarAlFinal(dato));
  return lista;
}

function estado(lista) {
  const cabeza = lista.cabeza ? lista.cabeza.dato : null;
  const cola = lista.cola ? lista.cola.dato : null;
  return `[${lista.aArreglo().join(", ")}] cabeza=${cabeza} cola=${cola} tamaño=${lista.obtenerTamanio()}`;
}

function revisar(nombre, condicion, lista) {
  const colaBien = lista.cola === null || lista.cola.siguiente === null;
  console.log(`${condicion && colaBien ? "OK   " : "FALLA"} ${nombre} -> ${estado(lista)}`);
}

let lista = crear("A", "B", "C");
revisar("buscar B", lista.buscar((d) => d === "B") === "B", lista);
revisar("buscar inexistente", lista.buscar((d) => d === "Z") === null, lista);

lista = new ListaEnlazada();
revisar("eliminar en lista vacía", lista.eliminar((d) => d === "A") === null && lista.cabeza === null, lista);

lista = crear("A");
revisar("eliminar el único nodo", lista.eliminar((d) => d === "A") === "A" && lista.cabeza === null && lista.cola === null && lista.tamanio === 0, lista);

lista = crear("A", "B", "C");
revisar("eliminar la cabeza", lista.eliminar((d) => d === "A") === "A" && lista.cabeza.dato === "B" && lista.tamanio === 2, lista);

lista = crear("A", "B", "C");
revisar("eliminar del medio", lista.eliminar((d) => d === "B") === "B" && lista.tamanio === 2, lista);

lista = crear("A", "B", "C");
revisar("eliminar la cola", lista.eliminar((d) => d === "C") === "C" && lista.cola.dato === "B" && lista.tamanio === 2, lista);

lista = crear("A", "B", "C");
revisar("eliminar inexistente", lista.eliminar((d) => d === "Z") === null && lista.tamanio === 3, lista);

lista = crear("A", "B");
revisar("insertar después de la cola", lista.insertarDespuesDe((d) => d === "B", "C") && lista.cola.dato === "C" && lista.tamanio === 3, lista);

lista = crear("A", "C");
revisar("insertar en el medio", lista.insertarDespuesDe((d) => d === "A", "B") && lista.cola.dato === "C", lista);

lista = crear("A");
revisar("insertar después de inexistente", lista.insertarDespuesDe((d) => d === "Z", "B") === false && lista.tamanio === 1, lista);
