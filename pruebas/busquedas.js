// Pruebas de buscarServicio, rutaDeServicio, precioPaquete y serviciosEnRango.
const c = require("../src/dominio/catalogo");

function revisar(nombre, obtenido, esperado) {
  const ok = JSON.stringify(obtenido) === JSON.stringify(esperado);
  console.log(`${ok ? "OK   " : "FALLA"} ${nombre}: ${JSON.stringify(obtenido)}`);
}

const catalogo = c.crearCatalogo();
const cirugias = catalogo.subcategorias[1];

revisar("buscarServicio primer nivel (Rabia)", c.buscarServicio(catalogo, "Rabia"), { nombre: "Rabia", precio: 45000 });
revisar("buscarServicio más profundo (Cardiología)", c.buscarServicio(catalogo, "Cardiología"), { nombre: "Cardiología", precio: 130000 });
revisar("buscarServicio inexistente (Peluquería)", c.buscarServicio(catalogo, "Peluquería"), null);

revisar("rutaDeServicio(Gata)", c.rutaDeServicio(catalogo, "Gata"), ["Patitas", "Cirugías", "Esterilización", "Gata"]);
revisar("rutaDeServicio(Rabia)", c.rutaDeServicio(catalogo, "Rabia"), ["Patitas", "Vacunas", "Rabia"]);
revisar("rutaDeServicio(Peluquería)", c.rutaDeServicio(catalogo, "Peluquería"), null);

revisar("sumarPrecios(Cirugías)", c.sumarPrecios(cirugias), 780000);
revisar("precioPaquete(Cirugías)", c.precioPaquete(cirugias), 702000);

const enRango = c.serviciosEnRango(catalogo, 80000, 150000).map((s) => s.nombre);
revisar("serviciosEnRango(80.000 a 150.000)", enRango, ["Consulta a domicilio", "Dermatología", "Cardiología", "Con anestesia", "Triple felina"]);
revisar("serviciosEnRango sin resultados", c.serviciosEnRango(catalogo, 1, 100), []);
