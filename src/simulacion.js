// Simula la mañana minuto a minuto: un consultorio, 20 minutos por atención.
// Solo se puede llamar a quien ya llegó.
const Recepcion = require("./dominio/Recepcion");
const RegistroClinico = require("./dominio/RegistroClinico");
const Editor = require("./dominio/Editor");
const { llegadas } = require("./datos/llegadasManana");

const DURACION = 20;

function aMinutos(hora) {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
}

function aHora(minutos) {
  return `${Math.floor(minutos / 60)}:${String(minutos % 60).padStart(2, "0")}`;
}

function simularManana(llegadas) {
  const recepcion = new Recepcion();
  const atendidos = [];
  let pendientes = llegadas.length;
  let siguienteLlegada = 0;
  let consultorioLibre = aMinutos(llegadas[0].horaLlegada);
  let minuto = consultorioLibre;

  while (pendientes > 0) {
    // 1. Registrar a quienes llegan en este minuto
    while (siguienteLlegada < llegadas.length && aMinutos(llegadas[siguienteLlegada].horaLlegada) === minuto) {
      recepcion.registrarLlegada(llegadas[siguienteLlegada]);
      siguienteLlegada++;
    }
    // 2. Si el consultorio está libre, llamar al siguiente
    if (minuto >= consultorioLibre) {
      const turno = recepcion.llamarSiguiente();
      if (turno !== null) {
        const espera = minuto - aMinutos(turno.horaLlegada);
        atendidos.push({ ...turno, atencion: aHora(minuto), fin: aHora(minuto + DURACION), espera });
        consultorioLibre = minuto + DURACION;
        pendientes--;
      }
    }
    minuto++;
  }
  return atendidos;
}

function promedioEspera(atendidos, tipo) {
  const grupo = atendidos.filter((a) => a.tipo === tipo);
  return grupo.reduce((suma, a) => suma + a.espera, 0) / grupo.length;
}

// Registra en el historial de cada mascota la atención que terminó, usando el editor.
// Simula un error de recepción: la atención de Kira se anota en Luna, se deshace y se anota bien.
function registrarManana(atendidos, editor) {
  for (const a of atendidos) {
    const atencion = { fecha: "18/12", hora: a.atencion, motivo: a.motivo, tipo: a.tipo };
    if (a.mascota === "Kira") {
      editor.agregar("Luna", atencion);
      console.log(`Error: la atención de Kira (${a.motivo}) quedó en el historial de Luna.`);
      editor.deshacer();
      console.log("Deshacer: se quitó del historial de Luna.");
    }
    editor.agregar(a.mascota, atencion);
  }
}

if (require.main === module) {
  const atendidos = simularManana(llegadas);
  console.table(atendidos.map((a) => ({ mascota: a.mascota, tipo: a.tipo, llegada: a.horaLlegada, atención: a.atencion, "espera (min)": a.espera })));
  console.log(`Espera promedio urgencias: ${promedioEspera(atendidos, "Urgencia").toFixed(2)} min`);
  console.log(`Espera promedio generales: ${promedioEspera(atendidos, "General").toFixed(2)} min`);

  const vacia = new Recepcion();
  console.log("Llamar con la recepción vacía:", vacia.llamarSiguiente() ?? "no hay pacientes esperando");

  console.log("\nRegistro de las atenciones en los historiales:");
  const registro = new RegistroClinico();
  registrarManana(atendidos, new Editor(registro));

  console.log("\nHistoriales al final de la mañana:");
  let total = 0;
  for (const mascota of registro.mascotas()) {
    const historial = registro.obtenerHistorial(mascota);
    total += historial.obtenerTamanio();
    const lineas = historial.aArreglo().map((a) => `${a.hora} ${a.motivo}`).join(" | ");
    console.log(`  ${mascota.padEnd(6)} (${historial.obtenerTamanio()}): ${lineas}`);
  }
  console.log(`Atenciones registradas: ${total}`);
}

module.exports = { simularManana, promedioEspera, registrarManana, aMinutos, aHora };
