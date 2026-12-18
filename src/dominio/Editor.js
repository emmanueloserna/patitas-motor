const Pila = require("../estructuras/Pila");

// Envuelve el registro clínico para poder deshacer y rehacer cambios.
// Cada cambio se guarda como una acción: { tipo, mascota, atencion, anterior }.
class Editor {
  constructor(registro) {
    this.registro = registro;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    this.pilaDeshacer.apilar({ tipo: "agregar", mascota, atencion });
    this.pilaRehacer = new Pila(); // una acción nueva borra lo que se podía rehacer
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.obtenerHistorial(mascota);
    // Guardo cuál atención iba antes, para poder devolverla a su lugar al deshacer.
    let anterior = null;
    let encontrada = null;
    historial.recorrer((dato) => {
      if (encontrada === null && condicion(dato)) {
        encontrada = dato;
      } else if (encontrada === null) {
        anterior = dato;
      }
    });
    if (encontrada === null) {
      return null;
    }
    historial.eliminar((dato) => dato === encontrada);
    this.pilaDeshacer.apilar({ tipo: "eliminar", mascota, atencion: encontrada, anterior });
    this.pilaRehacer = new Pila();
    return encontrada;
  }

  deshacer() {
    const accion = this.pilaDeshacer.desapilar();
    if (accion === null) {
      return null;
    }
    const historial = this.registro.obtenerHistorial(accion.mascota);
    if (accion.tipo === "agregar") {
      historial.eliminar((dato) => dato === accion.atencion);
    } else if (accion.anterior === null) {
      historial.agregarAlInicio(accion.atencion);
    } else {
      historial.insertarDespuesDe((dato) => dato === accion.anterior, accion.atencion);
    }
    this.pilaRehacer.apilar(accion);
    return accion;
  }

  rehacer() {
    const accion = this.pilaRehacer.desapilar();
    if (accion === null) {
      return null;
    }
    const historial = this.registro.obtenerHistorial(accion.mascota);
    if (accion.tipo === "agregar") {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    } else {
      historial.eliminar((dato) => dato === accion.atencion);
    }
    this.pilaDeshacer.apilar(accion);
    return accion;
  }
}

module.exports = Editor;
