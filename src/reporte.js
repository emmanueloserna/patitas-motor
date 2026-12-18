// Reporte de historiales clínicos de Patitas.
// Uso: node src/reporte.js
const RegistroClinico = require("./dominio/RegistroClinico");
const { atenciones } = require("./datos/datosClinica");

function pesos(valor) {
  return "$" + valor.toLocaleString("es-CO");
}

const registro = new RegistroClinico();
for (const { mascota, especie, ...atencion } of atenciones) {
  registro.registrarAtencion(mascota, atencion);
}

for (const mascota of registro.mascotas()) {
  const historial = registro.obtenerHistorial(mascota);
  console.log(`\n=== ${mascota} ===`);

  let total = 0;
  historial.recorrer((a) => {
    console.log(`  ${a.fecha}  ${a.motivo.padEnd(24)} ${a.veterinario.padEnd(10)} ${pesos(a.costo).padStart(9)}`);
    total += a.costo;
  });

  const vacuna = historial.buscar((a) => a.motivo.includes("Vacunación"));
  console.log(`  Atenciones: ${historial.obtenerTamanio()}`);
  console.log(`  Costo total: ${pesos(total)}`);
  console.log(`  Última vacunación: ${vacuna ? vacuna.fecha : "sin registro"}`);
}
