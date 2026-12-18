// Pruebas de las funciones recursivas del catálogo.
const c = require("../src/dominio/catalogo");

function revisar(nombre, obtenido, esperado) {
  const ok = JSON.stringify(obtenido) === JSON.stringify(esperado);
  console.log(`${ok ? "OK   " : "FALLA"} ${nombre}: ${JSON.stringify(obtenido)}`);
}

const catalogo = c.crearCatalogo();
c.listarCatalogo(catalogo);
console.log();
revisar("contarServicios(Patitas)", c.contarServicios(catalogo), 9);
revisar("contarServicios(Cirugías)", c.contarServicios(catalogo.subcategorias[1]), 3);
revisar("contarServicios(categoría vacía)", c.contarServicios({ nombre: "X", servicios: [], subcategorias: [] }), 0);
revisar("profundidad(Patitas)", c.profundidad(catalogo), 3);

// Agregar Oftalmología como subcategoría de Especializada
catalogo.subcategorias[0].subcategorias[0].subcategorias.push({
  nombre: "Oftalmología",
  servicios: [{ nombre: "Examen de fondo de ojo", precio: 120000 }],
  subcategorias: [],
});
revisar("profundidad con Oftalmología", c.profundidad(catalogo), 4);
revisar("contarServicios con Oftalmología", c.contarServicios(catalogo), 10);
