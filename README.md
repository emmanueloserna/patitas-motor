# Patitas: motor de la veterinaria

Patitas es una clínica veterinaria. Este proyecto es el motor de su día a día, escrito en JavaScript (Node.js) con estructuras de datos hechas a mano y sin librerías:

- **Historiales clínicos** de cada mascota con listas enlazadas.
- **Recepción** con dos colas, donde las urgencias pasan antes que las consultas generales.
- **Deshacer y rehacer** cambios en el registro con dos pilas.
- **Catálogo de servicios** como árbol, recorrido con recursión para contar, buscar rutas y calcular paquetes.

## Cómo ejecutar

Necesitas Node.js 18 o superior. No hay que instalar nada.

```bash
node demo.js            # demostración completa: catálogo, recepción, deshacer, historiales y búsquedas
node pruebas/todo.js    # una prueba normal y una de borde por cada estructura (OK / FALLA)
```

Otros scripts:

```bash
node src/reporte.js        # historial, costo total y última vacunación de cada mascota
node src/simulacion.js     # mañana de la recepción minuto a minuto y registro en historiales
node pruebas/nodos.js      # nodos enlazados a mano
node pruebas/lista.js      # agregar al inicio y al final
node pruebas/eliminar.js   # buscar, insertar y eliminar
node pruebas/cola.js       # cola de turnos y medición contra un arreglo con shift
node pruebas/editor.js     # deshacer y rehacer paso a paso
node pruebas/catalogo.js   # conteo, listado y profundidad del catálogo
node pruebas/busquedas.js  # ruta de un servicio, paquetes y rango de precios
node pruebas/recursion.js  # versiones recursivas de la lista y su límite
```

## Estructura

```
demo.js
src/
  estructuras/   Nodo, ListaEnlazada, Cola, Pila
  dominio/       RegistroClinico, Recepcion, Editor, catalogo
  datos/         atenciones de ejemplo y llegadas de la mañana
  reporte.js     reporte de historiales
  simulacion.js  simulación de la recepción
pruebas/         pruebas de cada parte y todo.js
bitacora.md      proceso, dibujos, trazas y decisiones de los 12 MiniRetos
```

## Complejidad

| Estructura | Operación | Tiempo |
|---|---|---|
| ListaEnlazada | agregarAlFinal, agregarAlInicio | O(1) |
| ListaEnlazada | buscar, insertarDespuesDe, eliminar | O(n) |
| ListaEnlazada | versiones recursivas | O(n) en tiempo y O(n) en pila de llamadas |
| Cola | encolar, desencolar, verFrente | O(1) |
| Pila | apilar, desapilar, verTope | O(1) |
| RegistroClinico | registrarAtencion, obtenerHistorial | O(1) en promedio (Map) |
| Recepcion | registrarLlegada, llamarSiguiente | O(1) |
| Editor | agregar, deshacer y rehacer de un agregar | O(1) + lo que cueste en la lista |
| catalogo | contarServicios, profundidad, buscar, ruta, paquete, rango | O(s), s = categorías y servicios del árbol |

## Versiones

- **v0.1:** historiales clínicos con lista enlazada.
- **v0.2:** recepción con colas y editor con pilas.
- **v1.0:** catálogo recursivo, recursión en la lista y demostración completa.
