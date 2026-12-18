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

// ---------- Búsquedas y paquetes (MiniReto 10) ----------

// Devuelve el servicio con ese nombre o null. Apenas lo encuentra, deja de buscar.
function buscarServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return servicio;
    }
  }
  for (const sub of categoria.subcategorias) {
    const encontrado = buscarServicio(sub, nombre);
    if (encontrado !== null) {
      return encontrado;
    }
  }
  return null;
}

// Camino de categorías desde la raíz hasta el servicio, o null si no existe.
function rutaDeServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return [categoria.nombre, servicio.nombre];
    }
  }
  for (const sub of categoria.subcategorias) {
    const ruta = rutaDeServicio(sub, nombre);
    if (ruta !== null) {
      return [categoria.nombre, ...ruta];
    }
  }
  return null;
}

// Suma recursiva de todos los precios de una categoría (sin descuento).
function sumarPrecios(categoria) {
  let total = 0;
  for (const servicio of categoria.servicios) {
    total += servicio.precio;
  }
  for (const sub of categoria.subcategorias) {
    total += sumarPrecios(sub);
  }
  return total;
}

// Precio de llevar todos los servicios de una categoría: suma todo y aplica el 10 % una sola vez.
function precioPaquete(categoria) {
  return sumarPrecios(categoria) * 0.9;
}

// Servicios con precio entre minimo y maximo (incluidos), en cualquier nivel.
function serviciosEnRango(categoria, minimo, maximo) {
  const resultado = [];
  for (const servicio of categoria.servicios) {
    if (servicio.precio >= minimo && servicio.precio <= maximo) {
      resultado.push(servicio);
    }
  }
  for (const sub of categoria.subcategorias) {
    resultado.push(...serviciosEnRango(sub, minimo, maximo));
  }
  return resultado;
}

module.exports = {
  crearCatalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  sumarPrecios,
  precioPaquete,
  serviciosEnRango,
};
