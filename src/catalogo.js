// Catálogo de servicios de Patitas como árbol: cada categoría tiene servicios y subcategorías.
function crearCatalogo() {
  return {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
      {
        nombre: "Consultas",
        servicios: [
          { nombre: "Consulta general", precio: 60000 },
          { nombre: "Consulta a domicilio", precio: 90000 },
        ],
        subcategorias: [
          {
            nombre: "Especializada",
            servicios: [
              { nombre: "Dermatología", precio: 110000 },
              { nombre: "Cardiología", precio: 130000 },
            ],
            subcategorias: [],
          },
        ],
      },
      {
        nombre: "Cirugías",
        servicios: [],
        subcategorias: [
          {
            nombre: "Esterilización",
            servicios: [
              { nombre: "Gata", precio: 280000 },
              { nombre: "Perra", precio: 350000 },
            ],
            subcategorias: [],
          },
          {
            nombre: "Limpieza dental",
            servicios: [{ nombre: "Con anestesia", precio: 150000 }],
            subcategorias: [],
          },
        ],
      },
      {
        nombre: "Vacunas",
        servicios: [
          { nombre: "Rabia", precio: 45000 },
          { nombre: "Triple felina", precio: 85000 },
        ],
        subcategorias: [],
      },
    ],
  };
}

// ---------- Recursión sobre el catálogo (MiniReto 9) ----------

// Caso base: una categoría sin subcategorías cuenta solo sus servicios.
// Reducción: cada subcategoría es un catálogo más pequeño.
// Combinación: mis servicios + lo que cuente cada subcategoría.
function contarServicios(categoria) {
  let total = categoria.servicios.length;
  for (const sub of categoria.subcategorias) {
    total += contarServicios(sub);
  }
  return total;
}

// Imprime el árbol con sangría según el nivel.
function listarCatalogo(categoria, nivel = 0) {
  console.log(" ".repeat(nivel * 2) + "▸ " + categoria.nombre);
  for (const servicio of categoria.servicios) {
    console.log(" ".repeat(nivel * 2 + 2) + `- ${servicio.nombre} ($${servicio.precio.toLocaleString("es-CO")})`);
  }
  for (const sub of categoria.subcategorias) {
    listarCatalogo(sub, nivel + 1);
  }
}

// Niveles de categorías, contando la raíz como 1.
function profundidad(categoria) {
  let masProfunda = 0;
  for (const sub of categoria.subcategorias) {
    masProfunda = Math.max(masProfunda, profundidad(sub));
  }
  return 1 + masProfunda;
}

module.exports = { crearCatalogo, contarServicios, listarCatalogo, profundidad };
