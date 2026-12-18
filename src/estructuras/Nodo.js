// Un nodo guarda un dato y la referencia al siguiente nodo.
class Nodo {
  constructor(dato) {
    this.dato = dato;
    this.siguiente = null;
  }
}

module.exports = Nodo;
