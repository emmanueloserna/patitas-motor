// Simula la mañana minuto a minuto: un consultorio, 20 minutos por atención.
// Solo se puede llamar a quien ya llegó.
const Recepcion = require("./Recepcion");
const { llegadas } = require("./llegadasManana");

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

if (require.main === module) {
  const atendidos = simularManana(llegadas);
  console.table(atendidos.map((a) => ({ mascota: a.mascota, tipo: a.tipo, llegada: a.horaLlegada, atención: a.atencion, "espera (min)": a.espera })));
  console.log(`Espera promedio urgencias: ${promedioEspera(atendidos, "Urgencia").toFixed(2)} min`);
  console.log(`Espera promedio generales: ${promedioEspera(atendidos, "General").toFixed(2)} min`);

  const vacia = new Recepcion();
  console.log("Llamar con la recepción vacía:", vacia.llamarSiguiente() ?? "no hay pacientes esperando");
}

module.exports = { simularManana, promedioEspera, aMinutos, aHora };
