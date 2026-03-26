#### Métodos de Arrays: reduce y forEach

Proyecto desarrollado como video tutorial para el curso de Desarrollo Web.
Demuestra el uso de los métodos `forEach` y `reduce` de JavaScript aplicados
a un array de productos (inventario).

\---





#### Descripción

* **`forEach`** recorre el array e imprime un listado formateado de productos.
No retorna ningún valor (`undefined`).
* **`reduce`** recorre el array acumulando los precios y retorna el total
del inventario como un único número.

\---





#### Requisitos

* [Node.js](https://nodejs.org/) instalado (versión 14 o superior)

\---





#### Cómo ejecutar

```bash
node inventario.js
```

\---





#### Salida esperada

```
============================================
   LISTADO DE PRODUCTOS (forEach)
============================================
  • Laptop          $1200
  • Teclado         $85
  • Mouse           $45
  • Monitor         $350
  • Auriculares     $120
============================================





  Total del inventario: $1800
============================================
--- Comparación de valores de retorno ---
forEach retorna: undefined
reduce  retorna: 1800
-----------------------------------------
```

\---





#### Mejoras futuras

Combinar `.filter()` con `.reduce()` para calcular el total
solo de los productos que superen un precio determinado:

```js
const totalFiltrado = productos
  .filter((p) => p.precio > 100)
  .reduce((acum, p) => acum + p.precio, 0);

console.log(`Total productos > $100: $${totalFiltrado}`); // $1670
```







"# metodos-arrays-foreach-reduce" 
