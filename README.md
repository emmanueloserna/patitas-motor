# Patitas: motor de la veterinaria

Patitas es una clínica veterinaria. Este proyecto arma su motor con estructuras de datos hechas a mano en JavaScript (Node.js), sin librerías: historiales clínicos con listas enlazadas.

## Cómo ejecutar

Necesitas Node.js 18 o superior.

```bash
node pruebas/nodos.js      # historial de Lola enlazado a mano
node pruebas/lista.js      # pruebas de agregar al inicio y al final
node pruebas/eliminar.js   # pruebas de buscar, insertar y eliminar
node src/reporte.js        # historial, costo total y última vacunación de cada mascota
```

## Estructuras

- **Nodo:** guarda un dato y la referencia al siguiente.
- **ListaEnlazada:** cabeza, cola y tamaño; agrega al inicio y al final en O(1), busca, inserta y elimina en O(n).
- **RegistroClinico:** un Map de mascota a su ListaEnlazada de atenciones.
