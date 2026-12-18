const Nodo = require("./Nodo");

// Pila LIFO con nodos: el último que entra es el primero que sale.
// Todo pasa en el tope, así que cada operación es O(1).
class Pila {
  constructor() {
    this.tope = null;
    this.cantidad = 0;
  }

  apilar(dato) {
    const nuevo = new Nodo(dato);
    nuevo.siguiente = this.tope;
    this.tope = nuevo;
    this.cantidad++;
  }

  // Con la pila vacía devuelve null.
  desapilar() {
    if (this.tope === null) {
      return null;
    }
    const dato = this.tope.dato;
    this.tope = this.tope.siguiente;
    this.cantidad--;
    return dato;
  }

  verTope() {
    return this.tope === null ? null : this.tope.dato;
  }

  estaVacia() {
    return this.cantidad === 0;
  }

  tamanio() {
    return this.cantidad;
  }

  // Solo para mostrar la pila en las pruebas, del tope hacia abajo.
  aArreglo() {
    const resultado = [];
    let actual = this.tope;
    while (actual !== null) {
      resultado.push(actual.dato);
      actual = actual.siguiente;
    }
    return resultado;
  }
}

module.exports = Pila;
