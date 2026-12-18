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

`src/estructuras/ListaEnlazada.js` guarda tres cosas: `cabeza` (primer nodo), `cola` (último nodo) y `tamanio`.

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

## MiniReto 4: Registro clínico v0.1

`src/dominio/RegistroClinico.js` guarda un `Map` donde la llave es el nombre de la mascota y el valor es una `ListaEnlazada` con sus atenciones en orden. `registrarAtencion(mascota, atencion)` crea la lista la primera vez y después agrega al final en O(1).

`node src/reporte.js` muestra para cada mascota su historial, el número de atenciones, el costo total y la última vacunación:

| Mascota | Atenciones | Costo total | Última vacunación |
|---|---|---|---|
| Lola | 3 | $275.000 | 02/02 |
| Toby | 3 | $265.000 | 05/04 |
| Mía | 2 | $280.000 | sin registro |

La última vacunación sale de `buscar(a => a.motivo.includes("Vacunación"))`, sin usar índices. `buscar` devuelve la primera coincidencia; en estos datos cada mascota tiene a lo sumo una vacunación, así que la primera también es la última. Si una mascota tuviera varias, habría que recorrer toda la lista quedándose con la última que cumpla.

### Lista enlazada contra arreglo

| Operación | Lista enlazada (con cola) | Arreglo | Comentario |
|---|---|---|---|
| Agregar al final | O(1) | O(1) (`push`) | empate |
| Agregar al inicio | O(1) | O(n) (`unshift` corre todos los elementos) | gana la lista |
| Acceder a la posición k | O(n) (hay que caminar k nodos) | O(1) (`arr[k]`) | gana el arreglo |
| Buscar por condición | O(n) | O(n) | empate |
| Eliminar el primero | O(1) | O(n) (`shift` corre todo) | gana la lista |

Para un historial clínico casi siempre se agrega al final y se recorre completo, así que la lista funciona bien. Si se necesitara saltar a "la atención número 50", el arreglo sería mejor.

## MiniReto 5: La cola de la recepción

`src/estructuras/Cola.js` reutiliza `Nodo`. Guarda `frente` (por donde salen), `final` (por donde entran) y `cantidad`. Un turno es un objeto `{ mascota, tutor, horaLlegada, motivo }`.

### Dibujo

```
encolar Lola, Toby, Mía:
frente → [Lola] → [Toby] → [Mía] ← final

desencolar (sale Lola):
frente → [Toby] → [Mía] ← final
```

Si al desencolar la cola queda vacía, `frente` y `final` pasan los dos a `null`. Si no hiciera eso, `final` seguiría apuntando a un nodo que ya salió.

### Pruebas (`node pruebas/cola.js`)

Todas dan OK: desencolar en cola vacía devuelve null; con 5 turnos el tamaño es 5; `verFrente` muestra a Lola sin sacarla; salen en orden de llegada (Lola, Toby, Mía, Max, Luna); al vaciarse, `frente` y `final` quedan en `null`.

### Medición: 100.000 turnos que entran y salen

| Estructura | Tiempo |
|---|---|
| Cola con nodos | 22,49 ms |
| Arreglo con `push` y `shift` | 755,55 ms |

`shift` saca el primer elemento del arreglo y corre todos los demás una posición hacia adelante, así que cada salida cuesta O(n) y vaciar la cola completa cuesta O(n²). En la cola con nodos sacar el frente es solo mover una referencia: O(1).

### Complejidad

| Método | Tiempo |
|---|---|
| encolar | O(1) |
| desencolar | O(1) |
| verFrente, estaVacia, tamanio | O(1) |

## MiniReto 6: Urgencias primero

`src/dominio/Recepcion.js` tiene dos colas, `urgencias` y `generales`. `registrarLlegada(turno)` mete el turno en la cola que le toca y `llamarSiguiente()` saca primero de urgencias y, solo si está vacía, de generales. Si no hay nadie, devuelve `null`.

### Cálculo a mano (antes de programar)

Reglas: un consultorio, 20 minutos por atención, solo se llama a quien ya llegó.

| Hora | ¿Quién espera? | Pasa | Termina | Espera |
|---|---|---|---|---|
| 8:00 | Toby (G) | Toby | 8:20 | 0 min |
| 8:20 | Max (G), Luna (U), Simón (G) | Luna (urgencia) | 8:40 | 10 min |
| 8:40 | Max, Simón, Kira (U), Nala (G) | Kira (urgencia) | 9:00 | 15 min |
| 9:00 | Max, Simón, Nala, Rocky (U) | Rocky (urgencia) | 9:20 | 0 min |
| 9:20 | Max, Simón, Nala | Max | 9:40 | 75 min |
| 9:40 | Simón, Nala | Simón | 10:00 | 80 min |
| 10:00 | Nala | Nala | 10:20 | 80 min |

- Promedio urgencias: (10 + 15 + 0) / 3 = **8,33 min**.
- Promedio generales: (0 + 75 + 80 + 80) / 4 = **58,75 min**.

Toby pasa primero aunque sea general porque a las 8:00 es el único que ha llegado.

### Simulación (`node src/simulacion.js`)

El programa avanza minuto a minuto desde las 8:00. En cada minuto primero registra a quienes llegan y después, si el consultorio está libre, llama al siguiente. El resultado es igual al cálculo a mano: mismo orden (Toby, Luna, Kira, Rocky, Max, Simón, Nala), espera promedio de urgencias 8,33 min y de generales 58,75 min.

Un detalle importante: a las 8:20 llega Simón justo cuando se libera el consultorio. Por eso registro las llegadas antes de llamar; si lo hiciera al revés, Simón quedaría por fuera de ese minuto (aunque igual no pasaría, porque Luna es urgencia).

### Lo que muestra

La prioridad funciona para las urgencias (8 minutos de espera promedio), pero los generales esperan casi una hora. Con un solo consultorio y tres urgencias seguidas, Max llega a las 8:05 y no lo atienden sino hasta las 9:20.

## MiniReto 7: Deshacer y rehacer con pilas

### Pila con nodos

`src/estructuras/Pila.js` apila y desapila siempre por el `tope`. Con nodos, apilar es crear un nodo que apunta al tope actual y moverlo; desapilar es mover el tope a su `siguiente`. Las dos son O(1), igual que `verTope`, `estaVacia` y `tamanio`. Con un arreglo también se podría (`push` y `pop` son O(1)), pero usar nodos me deja reutilizar la clase `Nodo` y no depende de cómo JavaScript agranda los arreglos por dentro.

### Editor

`src/dominio/Editor.js` envuelve el `RegistroClinico`. Cada cambio se guarda como una acción `{ tipo, mascota, atencion, anterior }` en la pila de deshacer.

- **deshacer:** saca la última acción y hace lo contrario (si fue agregar, elimina; si fue eliminar, devuelve la atención a su lugar usando `anterior`). La acción pasa a la pila de rehacer.
- **rehacer:** saca de la pila de rehacer, vuelve a hacer la acción y la regresa a la pila de deshacer.
- **acción nueva:** vacía la pila de rehacer, porque ya no tiene sentido rehacer algo que venía de otra historia.

### Traza (`node pruebas/editor.js`)

| Paso | Historial de Lola | Pila deshacer (tope primero) | Pila rehacer (tope primero) |
|---|---|---|---|
| 1. agregar A | [A] | agregar A | vacía |
| 2. agregar B | [A, B] | agregar B, agregar A | vacía |
| 3. eliminar A | [B] | eliminar A, agregar B, agregar A | vacía |
| 4. deshacer | [A, B] | agregar B, agregar A | eliminar A |
| 5. deshacer | [A] | agregar A | agregar B, eliminar A |
| 6. rehacer | [A, B] | agregar B, agregar A | eliminar A |
| 7. agregar C | [A, B, C] | agregar C, agregar B, agregar A | vacía |
| 8. rehacer | [A, B, C] | agregar C, agregar B, agregar A | vacía |

En el paso 4 la A vuelve a su lugar original (antes de B) y no al final, porque la acción guardó que no tenía ninguna atención antes y se insertó al inicio. El paso 8 no hace nada y devuelve `null`: el paso 7 fue una acción nueva y vació la pila de rehacer. Deshacer con la pila vacía también devuelve `null` sin romper el programa.

## MiniReto 8: Recepción y registro conectados, v0.2

`node src/simulacion.js` ahora hace la mañana completa:

1. Simula la recepción con urgencias primero (igual que el MiniReto 6).
2. Cada atención que termina se anota en el historial de la mascota con el `Editor`.
3. Simula un error real de recepción: la atención de Kira (herida en pata) se anota por equivocación en el historial de Luna. Con `deshacer()` se quita de Luna y después se anota en Kira.
4. Llamar al siguiente con la recepción vacía muestra "no hay pacientes esperando" en lugar de romper el programa.

Resultado: las 7 atenciones quedan cada una en el historial correcto, y el de Luna solo tiene su intoxicación.

### Estructuras del proyecto

| Estructura | Principio | Uso en Patitas | Complejidad principal |
|---|---|---|---|
| ListaEnlazada | secuencia de nodos enlazados | historial clínico de cada mascota | agregar al final O(1), buscar y eliminar O(n) |
| Cola | FIFO: el primero que llega sale primero | turnos de urgencias y de consultas generales | encolar y desencolar O(1) |
| Pila | LIFO: el último que entra sale primero | deshacer y rehacer cambios en el registro | apilar y desapilar O(1) |
| Map | llave → valor | nombre de la mascota → su historial | buscar por nombre O(1) en promedio |

## MiniReto 9: El catálogo como árbol

`src/dominio/catalogo.js` guarda los servicios de Patitas como un árbol: cada categoría tiene `servicios` y `subcategorias`, y cada subcategoría es a su vez una categoría. Por eso la recursión encaja: el mismo problema se repite en tamaño más pequeño.

### Las tres partes de cada función

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| contarServicios | categoría sin subcategorías: devuelve cuántos servicios tiene | llamar con cada subcategoría | mis servicios + la suma de lo que devuelve cada subcategoría |
| listarCatalogo | categoría sin subcategorías: imprime su nombre y sus servicios y termina | llamar con cada subcategoría y `nivel + 1` | no devuelve nada; la sangría `" ".repeat(nivel * 2)` muestra la jerarquía |
| profundidad | categoría sin subcategorías: vale 1 | llamar con cada subcategoría | 1 + la profundidad más grande de sus hijas |

### Resultados (`node pruebas/catalogo.js`)

- `contarServicios(Patitas)` = **9**.
- `profundidad(Patitas)` = **3** (Patitas → Consultas → Especializada).
- Después de agregar Oftalmología dentro de Especializada, la profundidad pasa a **4** y los servicios a 10.

### Traza de contarServicios(Cirugías)

```
contarServicios(Cirugías)                 servicios propios: 0
├── contarServicios(Esterilización)       servicios propios: 2, sin hijas → devuelve 2
└── contarServicios(Limpieza dental)      servicios propios: 1, sin hijas → devuelve 1
Cirugías devuelve 0 + 2 + 1 = 3
```

En la pila de llamadas nunca hay más de 2 llamadas a la vez: la de Cirugías y la de la subcategoría que se está contando. Cada subcategoría termina (caso base) y sale de la pila antes de que entre la siguiente.

## MiniReto 10: Buscar en el catálogo y armar paquetes

Las cuatro funciones nuevas de `src/dominio/catalogo.js` siguen el mismo patrón del MiniReto 9: primero miran los servicios propios de la categoría y después bajan a cada subcategoría.

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| buscarServicio | el servicio está en la categoría actual (lo devuelve) o la categoría no tiene hijas (devuelve null) | buscar en cada subcategoría | apenas una subcategoría devuelve algo distinto de null, se devuelve sin revisar las demás |
| rutaDeServicio | el servicio está en la categoría actual: devuelve `[categoría, servicio]` | buscar la ruta en cada subcategoría | si una hija encuentra la ruta, se le pone adelante el nombre de la categoría actual |
| sumarPrecios | categoría sin hijas: suma solo sus precios | sumar cada subcategoría | mis precios + lo que devuelve cada hija |
| serviciosEnRango | categoría sin hijas: devuelve sus servicios dentro del rango | pedir el rango a cada subcategoría | mis servicios en rango + los de cada hija |

`precioPaquete` no es recursiva: llama a `sumarPrecios` y aplica el 10 % de descuento una sola vez sobre el total. Si cada nivel aplicara su propio descuento, las categorías más profundas quedarían con descuentos acumulados.

### Traza de rutaDeServicio(Patitas, "Gata")

```
rutaDeServicio(Patitas)                 "Gata" no está en sus servicios
├── rutaDeServicio(Consultas)           no está
│   └── rutaDeServicio(Especializada)   no está y no tiene hijas → null
│   Consultas devuelve null
└── rutaDeServicio(Cirugías)            no está
    └── rutaDeServicio(Esterilización)  ¡está! → ["Esterilización", "Gata"]
    Cirugías devuelve ["Cirugías", "Esterilización", "Gata"]
Patitas devuelve ["Patitas", "Cirugías", "Esterilización", "Gata"]
```

Vacunas nunca se visita: la búsqueda se corta apenas encuentra el servicio. La pila más alta tiene 3 llamadas (Patitas → Cirugías → Esterilización).

### Resultados (`node pruebas/busquedas.js`)

| Prueba | Resultado |
|---|---|
| buscarServicio("Rabia"), primer nivel | `{ nombre: "Rabia", precio: 45000 }` |
| buscarServicio("Cardiología"), el nivel más profundo | `{ nombre: "Cardiología", precio: 130000 }` |
| buscarServicio("Peluquería"), no existe | `null` |
| rutaDeServicio("Rabia") | Patitas → Vacunas → Rabia |
| sumarPrecios(Cirugías) | 280.000 + 350.000 + 150.000 = $780.000 |
| precioPaquete(Cirugías) | 780.000 × 0,9 = $702.000 |
| serviciosEnRango(80.000 a 150.000) | Consulta a domicilio, Dermatología, Cardiología, Con anestesia, Triple felina |
| serviciosEnRango sin coincidencias | `[]` |

## MiniReto 11: Recursión sobre la lista enlazada

Una lista enlazada también es recursiva: una lista es un nodo seguido de otra lista más corta. Por eso cada método recursivo de `ListaEnlazada` usa un ayudante que recibe un nodo, y el caso base es siempre el nodo `null` (la lista vacía).

| Método | Caso base (`nodo === null`) | Reducción | Combinación |
|---|---|---|---|
| tamanioRecursivo | devuelve 0 | contar desde `nodo.siguiente` | 1 + lo que cuente el resto |
| costoTotalRecursivo | devuelve 0 | sumar desde `nodo.siguiente` | costo de este nodo + la suma del resto |
| buscarRecursivo | devuelve null | buscar desde `nodo.siguiente` | si este nodo cumple, lo devuelve sin bajar más |
| imprimirAlReves | no imprime nada | imprimir primero el resto | imprime este nodo al regresar, después del resto |

### Traza de tamanioRecursivo con el historial de Lola (3 atenciones)

```
contar(Vacunación anual)          → espera a contar(Control de peso)
  contar(Control de peso)         → espera a contar(Limpieza dental)
    contar(Limpieza dental)       → espera a contar(null)
      contar(null)                → caso base, devuelve 0
    devuelve 1 + 0 = 1
  devuelve 1 + 1 = 2
devuelve 1 + 2 = 3
```

En el punto más alto hay 4 llamadas en la pila: una por nodo más la del caso base. En general la pila crece a n + 1.

### Traza de imprimirAlReves con Lola

```
imprimirDesde(Vacunación)       baja sin imprimir
  imprimirDesde(Control)        baja sin imprimir
    imprimirDesde(Limpieza)     baja sin imprimir
      imprimirDesde(null)       caso base, regresa
    imprime "20/05 Limpieza dental"
  imprime "15/03 Control de peso"
imprime "02/02 Vacunación anual"
```

La lista no tiene enlaces hacia atrás. Lo que permite imprimir al revés es la pila de llamadas, que guarda los nodos pendientes y los suelta en orden inverso.

### Resultados (`node pruebas/recursion.js`)

| Mascota | tamanioRecursivo | costoTotalRecursivo | buscarRecursivo(vacunación) |
|---|---|---|---|
| Lola | 3 | $275.000 | igual a `buscar` |
| Toby | 3 | $265.000 | igual a `buscar` |
| Mía | 2 | $280.000 | igual a `buscar` |
| lista vacía | 0 | 0 | null |

### El límite de la pila

| Nodos | Conteo iterativo | tamanioRecursivo |
|---|---|---|
| 1.000 | OK | OK |
| 10.000 | OK | OK |
| 20.000 | OK | `RangeError: Maximum call stack size exceeded` |
| 100.000 | OK (0,65 ms) | `RangeError` |

Cada llamada ocupa un espacio en la pila de llamadas y Node.js tiene un límite. El ciclo `while` usa espacio O(1) y no tiene ese problema.

**Decisión:** para los historiales de Patitas (pocas atenciones por mascota) las versiones recursivas son seguras. Para listas muy largas se usan las versiones con ciclo.

## MiniReto 12: Organización final y demostración, v1.0

### Organización

Moví los archivos de `src/` a tres carpetas según su papel, y actualicé los `require` de cada archivo:

| Carpeta | Archivos | Qué guarda |
|---|---|---|
| `src/estructuras/` | Nodo, ListaEnlazada, Cola, Pila | estructuras genéricas, no saben nada de la veterinaria |
| `src/dominio/` | RegistroClinico, Recepcion, Editor, catalogo | la lógica de Patitas, construida sobre las estructuras |
| `src/datos/` | datosClinica, llegadasManana | datos de ejemplo |

### Demostración (`node demo.js`)

Corre en orden las cuatro partes del proyecto:

1. Catálogo de servicios con sangría: 9 servicios y 3 niveles.
2. Mañana en la recepción con urgencias primero: espera promedio de 8,33 min para urgencias y de 58,75 min para generales.
3. Registro con deshacer y rehacer: una consulta anotada en Toby por error se deshace y se anota en Lola. Después de esa acción nueva, rehacer ya no hace nada.
4. Historiales finales de cada mascota con su costo total.

### Pruebas (`node pruebas/todo.js`)

`pruebas/todo.js` reúne una prueba normal y una de borde por cada estructura (lista, cola, pila, registro, recepción, editor y catálogo): 15 pruebas, todas en OK.
