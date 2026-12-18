# Patitas: motor de la veterinaria

Patitas es una clínica veterinaria. Este proyecto arma su motor con estructuras de datos hechas a mano en JavaScript (Node.js), sin librerías: historiales clínicos con listas enlazadas, turnos de recepción con colas y deshacer/rehacer con pilas.

## Cómo ejecutar

Necesitas Node.js 18 o superior.

```bash
node pruebas/nodos.js      # historial de Lola enlazado a mano
node pruebas/lista.js      # pruebas de agregar al inicio y al final
node pruebas/eliminar.js   # pruebas de buscar, insertar y eliminar
node src/reporte.js        # historial, costo total y última vacunación de cada mascota
node pruebas/cola.js       # pruebas de la cola y medición contra un arreglo
node pruebas/editor.js     # deshacer y rehacer paso a paso
node src/simulacion.js     # mañana de la recepción con urgencias primero y registro en historiales
```

## Estructuras

- **Nodo:** guarda un dato y la referencia al siguiente.
- **ListaEnlazada:** cabeza, cola y tamaño; agrega al inicio y al final en O(1), busca, inserta y elimina en O(n).
- **RegistroClinico:** un Map de mascota a su ListaEnlazada de atenciones.
- **Cola:** frente y final; encolar y desencolar en O(1).
- **Recepcion:** dos colas, urgencias y generales; las urgencias pasan primero.
- **Pila:** tope; apilar y desapilar en O(1).
- **Editor:** dos pilas para deshacer y rehacer cambios en el registro clínico.
