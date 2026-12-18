const ListaEnlazada = require("../estructuras/ListaEnlazada");

// Guarda el historial de cada mascota: Map nombre -> ListaEnlazada de atenciones.
class RegistroClinico {
  constructor() {
    this.historiales = new Map();
  }

  registrarAtencion(mascota, atencion) {
    if (!this.historiales.has(mascota)) {
      this.historiales.set(mascota, new ListaEnlazada());
    }
    this.historiales.get(mascota).agregarAlFinal(atencion);
  }

  obtenerHistorial(mascota) {
    return this.historiales.get(mascota) || new ListaEnlazada();
  }

  mascotas() {
    return [...this.historiales.keys()];
  }
}

module.exports = RegistroClinico;
