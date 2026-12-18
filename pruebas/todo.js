// Corre una prueba normal y una de borde por cada estructura. Uso: node pruebas/todo.js
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");
const catalogo = require("../src/dominio/catalogo");

let fallas = 0;
function prueba(nombre, condicion) {
  if (!condicion) fallas++;
  console.log(`${condicion ? "OK   " : "FALLA"} ${nombre}`);
}

// ListaEnlazada
const lista = new ListaEnlazada();
["A", "B", "C"].forEach((d) => lista.agregarAlFinal(d));
prueba("Lista: agregar 3 y eliminar la cola deja cola = B", lista.eliminar((d) => d === "C") === "C" && lista.cola.dato === "B" && lista.cola.siguiente === null);
const vacia = new ListaEnlazada();
prueba("Lista (borde): eliminar en lista vacía devuelve null", vacia.eliminar(() => true) === null && vacia.obtenerTamanio() === 0);

// Cola
const cola = new Cola();
cola.encolar(1); cola.encolar(2);
prueba("Cola: sale primero el que entró primero", cola.desencolar() === 1 && cola.verFrente() === 2);
cola.desencolar();
prueba("Cola (borde): al vaciarse frente y final quedan null", cola.frente === null && cola.final === null && cola.desencolar() === null);

// Pila
const pila = new Pila();
pila.apilar(1); pila.apilar(2);
prueba("Pila: sale primero el último que entró", pila.desapilar() === 2 && pila.verTope() === 1);
pila.desapilar();
prueba("Pila (borde): desapilar vacía devuelve null", pila.desapilar() === null && pila.estaVacia());

// RegistroClinico
const registro = new RegistroClinico();
registro.registrarAtencion("Lola", { costo: 85000 });
prueba("Registro: Lola tiene 1 atención", registro.obtenerHistorial("Lola").obtenerTamanio() === 1);
prueba("Registro (borde): mascota sin registro tiene historial vacío", registro.obtenerHistorial("Nadie").estaVacia());

// Recepcion
const recepcion = new Recepcion();
recepcion.registrarLlegada({ mascota: "Toby", tipo: "General" });
recepcion.registrarLlegada({ mascota: "Luna", tipo: "Urgencia" });
prueba("Recepción: la urgencia pasa antes aunque llegó después", recepcion.llamarSiguiente().mascota === "Luna");
recepcion.llamarSiguiente();
prueba("Recepción (borde): sin nadie devuelve null", recepcion.llamarSiguiente() === null);

// Editor
const editor = new Editor(new RegistroClinico());
editor.agregar("Mía", { motivo: "X" });
editor.deshacer();
prueba("Editor: deshacer quita lo agregado", editor.registro.obtenerHistorial("Mía").estaVacia());
editor.agregar("Mía", { motivo: "Y" });
prueba("Editor (borde): rehacer después de una acción nueva no hace nada", editor.rehacer() === null);

// Catálogo
const arbol = catalogo.crearCatalogo();
prueba("Catálogo: 9 servicios, 3 niveles", catalogo.contarServicios(arbol) === 9 && catalogo.profundidad(arbol) === 3);
prueba("Catálogo: paquete Cirugías = 702.000", catalogo.precioPaquete(arbol.subcategorias[1]) === 702000);
prueba("Catálogo (borde): servicio inexistente da null", catalogo.rutaDeServicio(arbol, "Peluquería") === null);

console.log(fallas === 0 ? "\nTodas las pruebas pasaron." : `\n${fallas} prueba(s) fallaron.`);
