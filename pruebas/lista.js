// Pruebas de agregarAlFinal y agregarAlInicio: lista vacía, con 1 nodo y con varios.
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

function revisar(nombre, lista, cabeza, cola, tamanio) {
  const ok =
    (lista.cabeza ? lista.cabeza.dato : null) === cabeza &&
    (lista.cola ? lista.cola.dato : null) === cola &&
    lista.obtenerTamanio() === tamanio &&
    lista.cola.siguiente === null;
  console.log(`${ok ? "OK   " : "FALLA"} ${nombre} -> [${lista.aArreglo().join(", ")}] cabeza=${cabeza} cola=${cola} tamaño=${tamanio}`);
}

let lista = new ListaEnlazada();
console.log("Lista nueva vacía:", lista.estaVacia(), "tamaño", lista.obtenerTamanio());

lista = new ListaEnlazada();
lista.agregarAlFinal("A");
revisar("agregarAlFinal en lista vacía", lista, "A", "A", 1);
lista.agregarAlFinal("B");
revisar("agregarAlFinal con 1 nodo", lista, "A", "B", 2);
lista.agregarAlFinal("C");
revisar("agregarAlFinal con varios", lista, "A", "C", 3);

lista = new ListaEnlazada();
lista.agregarAlInicio("A");
revisar("agregarAlInicio en lista vacía", lista, "A", "A", 1);
lista.agregarAlInicio("B");
revisar("agregarAlInicio con 1 nodo", lista, "B", "A", 2);
lista.agregarAlInicio("C");
revisar("agregarAlInicio con varios", lista, "C", "A", 3);
