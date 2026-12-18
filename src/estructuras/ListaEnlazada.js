const Nodo = require("./Nodo");

// Lista enlazada simple con referencia a la cabeza y a la cola.
class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  // O(1): gracias a la cola no hay que recorrer la lista.
  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);
    if (this.cabeza === null) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      this.cola.siguiente = nuevo;
      this.cola = nuevo;
    }
    this.tamanio++;
  }

  // O(1): el nuevo nodo apunta a la cabeza actual y pasa a ser la cabeza.
  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);
    nuevo.siguiente = this.cabeza;
    this.cabeza = nuevo;
    if (this.cola === null) {
      this.cola = nuevo;
    }
    this.tamanio++;
  }

  // O(n): llama al callback con el dato de cada nodo, en orden.
  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  // O(n): copia los datos en un arreglo (útil para imprimir y probar).
  aArreglo() {
    const resultado = [];
    this.recorrer((dato) => resultado.push(dato));
    return resultado;
  }

  // O(n): devuelve el primer dato que cumple la condición, o null.
  buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }
      actual = actual.siguiente;
    }
    return null;
  }

  // O(n): inserta un dato justo después del primer nodo que cumple la condición.
  // Devuelve true si lo insertó y false si no encontró el nodo.
  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = actual.siguiente;
        actual.siguiente = nuevo;
        if (actual === this.cola) {
          this.cola = nuevo;
        }
        this.tamanio++;
        return true;
      }
      actual = actual.siguiente;
    }
    return false;
  }

  // O(n): elimina el primer nodo que cumple la condición y devuelve su dato, o null.
  eliminar(condicion) {
    if (this.cabeza === null) {
      return null;
    }
    // Caso 1: el nodo a eliminar es la cabeza
    if (condicion(this.cabeza.dato)) {
      const eliminado = this.cabeza;
      this.cabeza = eliminado.siguiente;
      if (this.cabeza === null) {
        this.cola = null;
      }
      this.tamanio--;
      return eliminado.dato;
    }
    // Caso 2 y 3: nodo del medio o la cola. Necesito el nodo anterior.
    let anterior = this.cabeza;
    while (anterior.siguiente !== null) {
      if (condicion(anterior.siguiente.dato)) {
        const eliminado = anterior.siguiente;
        anterior.siguiente = eliminado.siguiente;
        if (eliminado === this.cola) {
          this.cola = anterior;
        }
        this.tamanio--;
        return eliminado.dato;
      }
      anterior = anterior.siguiente;
    }
    return null;
  }

  // ---------- Versiones recursivas (MiniReto 11) ----------
  // Cada una usa un ayudante que recibe un nodo; la lista vacía (nodo null) es el caso base.

  tamanioRecursivo() {
    const contar = (nodo) => (nodo === null ? 0 : 1 + contar(nodo.siguiente));
    return contar(this.cabeza);
  }

  costoTotalRecursivo() {
    const sumar = (nodo) => (nodo === null ? 0 : nodo.dato.costo + sumar(nodo.siguiente));
    return sumar(this.cabeza);
  }

  buscarRecursivo(condicion) {
    const buscarDesde = (nodo) => {
      if (nodo === null) {
        return null;
      }
      if (condicion(nodo.dato)) {
        return nodo.dato;
      }
      return buscarDesde(nodo.siguiente);
    };
    return buscarDesde(this.cabeza);
  }

  // Imprime del último al primero sin arreglos ni pilas propias:
  // primero baja hasta el final y imprime al ir regresando.
  imprimirAlReves(formato = (dato) => dato) {
    const imprimirDesde = (nodo) => {
      if (nodo === null) {
        return;
      }
      imprimirDesde(nodo.siguiente);
      console.log(formato(nodo.dato));
    };
    imprimirDesde(this.cabeza);
  }

  estaVacia() {
    return this.tamanio === 0;
  }

  obtenerTamanio() {
    return this.tamanio;
  }
}

module.exports = ListaEnlazada;
