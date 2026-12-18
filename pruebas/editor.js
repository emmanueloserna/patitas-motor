// Secuencia de deshacer/rehacer con el estado de las dos pilas en cada paso.
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Editor = require("../src/dominio/Editor");

const editor = new Editor(new RegistroClinico());
const A = { fecha: "01/06", motivo: "A: Consulta general", costo: 60000 };
const B = { fecha: "02/06", motivo: "B: Vacuna rabia", costo: 45000 };
const C = { fecha: "03/06", motivo: "C: Control", costo: 40000 };

function nombre(accion) {
  return `${accion.tipo} ${accion.atencion.motivo[0]}`;
}

function mostrar(paso) {
  const historial = editor.registro.obtenerHistorial("Lola").aArreglo().map((a) => a.motivo[0]);
  const deshacer = editor.pilaDeshacer.aArreglo().map(nombre);
  const rehacer = editor.pilaRehacer.aArreglo().map(nombre);
  console.log(
    `${paso.padEnd(18)} historial [${historial.join(", ")}]`.padEnd(42) +
      `deshacer (tope→) [${deshacer.join(", ")}]`.padEnd(56) +
      `rehacer (tope→) [${rehacer.join(", ")}]`
  );
}

editor.agregar("Lola", A); mostrar("1. agregar A");
editor.agregar("Lola", B); mostrar("2. agregar B");
editor.eliminar("Lola", (a) => a === A); mostrar("3. eliminar A");
editor.deshacer(); mostrar("4. deshacer");
editor.deshacer(); mostrar("5. deshacer");
editor.rehacer(); mostrar("6. rehacer");
editor.agregar("Lola", C); mostrar("7. agregar C");
const resultado = editor.rehacer(); mostrar("8. rehacer");
console.log(`\nEl último rehacer devolvió ${resultado} porque agregar C vació la pila de rehacer.`);
console.log("deshacer con la pila vacía:", new Editor(new RegistroClinico()).deshacer());
