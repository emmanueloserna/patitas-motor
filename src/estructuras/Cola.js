const Nodo = require("./Nodo");

// Cola FIFO con nodos: el primero que llega es el primero que sale.
class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this.cantidad = 0;
  }

  // O(1): entra por el final.
  encolar(dato) {
    const nuevo = new Nodo(dato);
    if (this.final === null) {
      this.frente = nuevo;
      this.final = nuevo;
    } else {
      this.final.siguiente = nuevo;
      this.final = nuevo;
    }
    this.cantidad++;
  }

  // O(1): sale por el frente. Con la cola vacía devuelve null.
  desencolar() {
    if (this.frente === null) {
      return null;
    }
    const dato = this.frente.dato;
    this.frente = this.frente.siguiente;
    if (this.frente === null) {
      this.final = null;
    }
    this.cantidad--;
    return dato;
  }

  verFrente() {
    return this.frente === null ? null : this.frente.dato;
  }

  estaVacia() {
    return this.cantidad === 0;
  }

  tamanio() {
    return this.cantidad;
  }
}

module.exports = Cola;
