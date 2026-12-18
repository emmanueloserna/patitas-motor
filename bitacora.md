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

## MiniReto 2: La clase ListaEnlazada

`src/ListaEnlazada.js` guarda tres cosas: `cabeza` (primer nodo), `cola` (último nodo) y `tamanio`.

### agregarAlFinal

```
Antes:   cabeza → [A] → [B] ← cola
Nuevo:   [C]
Paso 1:  cola.siguiente = C     [A] → [B] → [C]
Paso 2:  cola = C               cabeza → [A] → [B] → [C] ← cola
```

Si la lista está vacía, el nuevo nodo es cabeza y cola a la vez.

### agregarAlInicio

```
Antes:   cabeza → [A] → [B] ← cola
Nuevo:   [C]
Paso 1:  C.siguiente = cabeza   [C] → [A] → [B]
Paso 2:  cabeza = C             cabeza → [C] → [A] → [B] ← cola
```

Si la lista estaba vacía, además la cola pasa a ser el nuevo nodo.

### Pruebas (`node pruebas/lista.js`)

| Caso | Resultado | cabeza | cola | tamaño |
|---|---|---|---|---|
| agregarAlFinal en vacía | OK | A | A | 1 |
| agregarAlFinal con 1 nodo | OK | A | B | 2 |
| agregarAlFinal con varios | OK | A | C | 3 |
| agregarAlInicio en vacía | OK | A | A | 1 |
| agregarAlInicio con 1 nodo | OK | B | A | 2 |
| agregarAlInicio con varios | OK | C | A | 3 |

En todos los casos también reviso que `cola.siguiente` sea `null`.

### Complejidad

| Método | Tiempo | Por qué |
|---|---|---|
| agregarAlFinal | O(1) | gracias a `cola` no hay que recorrer para encontrar el último |
| agregarAlInicio | O(1) | solo se cambian dos referencias |
| recorrer, aArreglo | O(n) | pasan por todos los nodos |
| estaVacia, obtenerTamanio | O(1) | leen `tamanio`, que se actualiza en cada inserción |

Sin la referencia `cola`, agregar al final sería O(n), porque tocaría caminar desde la cabeza hasta el último nodo cada vez.

## MiniReto 3: Buscar, insertar y eliminar

### Los tres casos de eliminar

**Caso 1: eliminar la cabeza.** La cabeza pasa a ser el segundo nodo. Si la lista queda vacía, la cola también pasa a `null`.

```
Antes:  cabeza → [A] → [B] → [C] ← cola
Después: cabeza → [B] → [C] ← cola        ([A] queda sin nadie que lo apunte)
```

**Caso 2: eliminar del medio.** Busco el nodo **anterior** al que quiero borrar y hago que salte por encima.

```
Antes:   [A] → [B] → [C]
anterior = A,  A.siguiente = B.siguiente
Después: [A] ──────▶ [C]
```

**Caso 3: eliminar la cola.** Igual que el caso 2, pero además la cola pasa a ser el nodo anterior, y su `siguiente` queda en `null`.

```
Antes:   cabeza → [A] → [B] → [C] ← cola
Después: cabeza → [A] → [B] ← cola → null
```

### Por qué eliminar la cola necesita recorrer la lista

La lista es simple: cada nodo solo sabe quién va **después**, no quién va antes. Tengo la referencia a la cola, pero para quitarla necesito cambiar el `siguiente` del penúltimo nodo y convertirlo en la nueva cola. La única forma de llegar al penúltimo es caminar desde la cabeza. Por eso agregar al final es O(1) y eliminar al final es O(n).

### Pruebas (`node pruebas/eliminar.js`)

| Caso | Resultado | Lista después |
|---|---|---|
| buscar B | OK | devuelve B |
| buscar inexistente | OK | devuelve null |
| eliminar en lista vacía | OK | null, la lista sigue vacía |
| eliminar el único nodo | OK | cabeza y cola en null, tamaño 0 |
| eliminar la cabeza | OK | [B, C], cabeza B |
| eliminar del medio | OK | [A, C] |
| eliminar la cola | OK | [A, B], nueva cola B con siguiente null |
| eliminar inexistente | OK | null, tamaño sigue en 3 |
| insertar después de la cola | OK | [A, B, C], la cola se actualiza a C |
| insertar en el medio | OK | [A, B, C] |
| insertar después de inexistente | OK | false, no cambia nada |

### Complejidad

| Método | Tiempo | Por qué |
|---|---|---|
| buscar | O(n) | en el peor caso revisa todos los nodos |
| insertarDespuesDe | O(n) | primero hay que encontrar el nodo; enlazar es O(1) |
| eliminar cabeza | O(1) | no hay que recorrer |
| eliminar del medio o la cola | O(n) | hay que llegar al nodo anterior |
