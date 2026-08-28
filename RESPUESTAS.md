# RESPUESTAS

Aprendiz: Yeferson Correa Pisso  |  Ficha: 3410385

## Bloque 1

1. `setVentas(ventas + 3)` funciona para una actualización aislada porque calcula el siguiente valor a partir de la instantánea actual. Dejaría de ser suficiente si hubiera varias actualizaciones encadenadas que dependieran entre sí; allí se usa la función actualizadora.
2. Cerrar caja provoca un solo render adicional en React 18 porque las dos actualizaciones ocurren en el mismo manejador y React hace batching. StrictMode puede mostrar la función de render dos veces durante desarrollo, pero eso no son dos actualizaciones de interfaz independientes.
3. Si ventas vale 2, la cola es «reemplazar por 6», «sumar 1», «reemplazar por 3». El valor final es 3: 6, luego 7, luego 3.
4. La función actualizadora evita trabajar con una instantánea que podría quedar vieja si hay actualizaciones agrupadas o eventos rápidos. `Math.max(0, anterior - 1)` garantiza que nunca sea negativo.
5. Sin StrictMode desaparece el montaje, desmontaje y montaje adicional de efectos en desarrollo y también la doble ejecución de renders e inicializadores. StrictMode se mantiene porque revela impurezas y efectos sin limpieza.

## Bloque 2

1. `romperTodo` cambia el objeto en memoria, pero entrega la misma referencia a React; por eso no hay render inmediato. Cuando otro cambio sí provoca un render, React vuelve a leer el objeto mutado y aparece el precio 99999.
2. Al cambiar la ciudad se crean tres objetos nuevos: el `contacto`, el `proveedor` y el `producto`. Las ramas que no cambian pueden conservar sus referencias.
3. Un estado `hayCambios` podría quedar desactualizado, exigir sincronizaciones adicionales y producir renders extra. Como se calcula directamente comparando los datos actuales con los iniciales, siempre representa la realidad.
4. `name` identifica qué propiedad debe actualizar el manejador genérico. Si dos inputs comparten `name`, ambos modificarán la misma propiedad y el valor del segundo sobrescribirá el del primero.
5. Aplanaría el estado o lo normalizaría por identificadores. Para este dominio usaría `productos` como colección plana y referencias como `proveedorId`; para formularios muy profundos también evaluaría Immer.

## Bloque 3

1. Aunque parezca funcionar, `existente.cantidad = existente.cantidad + 1` muta un objeto que pertenece al estado. Puede no haber render, y otros componentes pueden observar referencias alteradas de manera impredecible.
2. Un `total` guardado como estado tendría que actualizarse en cada operación, incluida la nueva función de descuentos. Si se omite un caso, el total queda desincronizado; al derivarlo del carrito siempre se recalcula correctamente.
3. Dos booleanos permitirían: `enviando=false/enviado=false` (listo), `true/false` (enviando), `false/true` (enviado) y `true/true`. La última combinación es imposible en el flujo real.
4. Sí. Normalizaría `promociones` por identificador y dejaría el item con `promocionId` o `descuentoPorcentaje`, evitando reconstruir varios niveles para un cambio pequeño.
5. Con `key={i}`, al eliminar el primer elemento React reutiliza las filas con claves desplazadas y puede mezclar inputs o estados internos. Con `key={item.productoId}`, cada fila conserva la identidad del producto.

## Bloque 4

1. Con debounce, tres letras escritas rápidamente producen una petición para el valor final, además de la carga inicial. Sin debounce se produce una petición por cada cambio, además de la inicial.
2. Sin la limpieza, una respuesta vieja puede llegar después de la nueva y sobrescribir la lista. Por eso podrían aparecer productos de «caf» después de haber escrito «ja».
3. `[unidades]` expresa exactamente cuándo cambia lo que se muestra en el título. Con `[items]` el efecto se ejecutaría también cuando cambien referencias sin variar unidades; ambas funcionan, pero `[unidades]` es más preciso.
4. La edición se guarda dentro del estado `productos` del hook mediante `actualizarProducto`, que usa `map` y reemplaza solo el producto editado. Así App no duplica el catálogo y se conserva una única fuente de verdad; el total del carrito se deriva de `items`.
5. App muestra sus estados propios y los estados expuestos por `useProducts`. ProductList es controlado y no necesita hooks de estado. `useProducts` muestra varios estados porque encapsula productos, carga, error y el debounce.
6. El error es `Rendered more hooks than during the previous render` o la advertencia del linter sobre hooks condicionales. La llamada debe estar siempre en el mismo orden y nivel superior, porque React identifica cada hook por su posición.

## Decisión de diseño R8

El catálogo editable vive en el estado interno de `useProducts`, y el hook expone `actualizarProducto`. No copio `productos` a App: eso duplicaría la fuente de verdad y permitiría inconsistencias. El carrito mantiene solo los items necesarios para la venta; sus totales y unidades son valores derivados.
