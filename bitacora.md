# Bitácora: Patitas

## MiniReto 1: Nodos a mano

### Diagrama del historial de Lola

```
cabeza
  │
  ▼
┌──────────────────────┐    ┌──────────────────────┐    ┌──────────────────────┐
│ 02/02 Vacunación     │    │ 15/03 Control de     │    │ 20/05 Limpieza       │
│ anual, Dra. Ríos     │───▶│ peso, Dr. Gómez      │───▶│ dental, Dra. Ríos    │───▶ null
│ $85.000              │    │ $40.000              │    │ $150.000             │
└──────────────────────┘    └──────────────────────┘    └──────────────────────┘
```

Cada nodo tiene dos partes: `dato` (la atención) y `siguiente` (la flecha al próximo nodo). El último apunta a `null`, y así el `while` sabe dónde parar.

### Recorrido

`pruebas/nodos.js` empieza en `cabeza` y avanza con `actual = actual.siguiente` hasta llegar a `null`. El primer recorrido imprime las 3 atenciones y el segundo suma los costos: **$275.000**. No usé arreglos ni índices: la única forma de llegar a un nodo es seguir las flechas desde la cabeza.

### Experimento: perder un enlace

Después de los recorridos puse `cabeza.siguiente = null`. Al recorrer de nuevo solo aparece 1 nodo.

```
cabeza
  │
  ▼
┌────────────┐          ┌────────────┐    ┌────────────┐
│ Vacunación │───▶ null │ Control    │───▶│ Limpieza   │───▶ null
└────────────┘          └────────────┘    └────────────┘
                         (nadie apunta aquí)
```

Los nodos de control de peso y limpieza dental siguen existiendo un momento en memoria, pero ninguna variable ni ningún nodo apunta a ellos, así que ya no hay forma de llegar. Para el programa es como si se hubieran borrado, y el recolector de basura de JavaScript los termina liberando. Por eso en una lista enlazada hay que tener cuidado al cambiar un `siguiente`: si se pierde el enlace, se pierde todo lo que venía después.
