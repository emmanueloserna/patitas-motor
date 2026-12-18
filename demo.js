// Demostración completa del motor de Patitas (v1.0).
// Uso: node demo.js
const RegistroClinico = require("./src/dominio/RegistroClinico");
const Editor = require("./src/dominio/Editor");
const catalogo = require("./src/dominio/catalogo");
const { atenciones } = require("./src/datos/datosClinica");
const { llegadas } = require("./src/datos/llegadasManana");
const { simularManana, promedioEspera } = require("./src/simulacion");

function seccion(titulo) {
  console.log("\n" + "=".repeat(52));
  console.log(" " + titulo);
  console.log("=".repeat(52));
}

function pesos(valor) {
  return "$" + valor.toLocaleString("es-CO");
}

// 1. Catálogo
seccion("1. Catálogo de servicios");
const arbol = catalogo.crearCatalogo();
catalogo.listarCatalogo(arbol);
console.log(`\nServicios: ${catalogo.contarServicios(arbol)} | Niveles: ${catalogo.profundidad(arbol)}`);

// 2. Simulación de la mañana
seccion("2. Mañana en la recepción (urgencias primero)");
const atendidos = simularManana(llegadas);
for (const a of atendidos) {
  console.log(`  ${a.atencion.padStart(5)}  ${a.mascota.padEnd(6)} ${a.tipo.padEnd(9)} llegó ${a.horaLlegada.padStart(5)}, esperó ${String(a.espera).padStart(2)} min`);
}
console.log(`Espera promedio: urgencias ${promedioEspera(atendidos, "Urgencia").toFixed(2)} min, generales ${promedioEspera(atendidos, "General").toFixed(2)} min`);

// 3. Deshacer y rehacer
seccion("3. Registro con deshacer y rehacer");
const registro = new RegistroClinico();
const editor = new Editor(registro);
for (const { mascota, especie, ...atencion } of atenciones) {
  editor.agregar(mascota, atencion);
}
const consulta = { fecha: "18/12", motivo: "Consulta general", veterinario: "Dr. Gómez", costo: 60000 };
editor.agregar("Toby", consulta);
console.log(`Se anotó una consulta en Toby por error. Atenciones de Toby: ${registro.obtenerHistorial("Toby").obtenerTamanio()}`);
editor.deshacer();
console.log(`Deshacer. Atenciones de Toby: ${registro.obtenerHistorial("Toby").obtenerTamanio()}`);
editor.agregar("Lola", consulta);
console.log(`Se anotó en Lola, que era la correcta. Atenciones de Lola: ${registro.obtenerHistorial("Lola").obtenerTamanio()}`);
console.log(`Rehacer ahora no hace nada: ${editor.rehacer()}`);

// 4. Historiales finales
seccion("4. Historiales finales");
for (const mascota of registro.mascotas()) {
  const historial = registro.obtenerHistorial(mascota);
  let total = 0;
  historial.recorrer((a) => (total += a.costo));
  console.log(`\n${mascota}: ${historial.obtenerTamanio()} atenciones, ${pesos(total)}`);
  historial.recorrer((a) => console.log(`  ${a.fecha}  ${a.motivo.padEnd(24)} ${pesos(a.costo).padStart(9)}`));
}

// 5. Búsqueda en el catálogo
seccion("5. Búsqueda de servicios y paquetes");
for (const nombre of ["Gata", "Cardiología", "Peluquería"]) {
  const ruta = catalogo.rutaDeServicio(arbol, nombre);
  console.log(`  ${nombre.padEnd(12)} ${ruta ? ruta.join(" > ") : "no existe en el catálogo"}`);
}
for (const categoria of arbol.subcategorias) {
  console.log(`  Paquete ${categoria.nombre.padEnd(10)} ${pesos(catalogo.sumarPrecios(categoria)).padStart(9)} → con 10 %: ${pesos(catalogo.precioPaquete(categoria))}`);
}
const rango = catalogo.serviciosEnRango(arbol, 80000, 150000).map((s) => s.nombre);
console.log(`  Servicios entre $80.000 y $150.000 (${rango.length}): ${rango.join(", ")}`);
