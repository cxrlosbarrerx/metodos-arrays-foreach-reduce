const productos = [
  { nombre: "Laptop",      precio: 1200 },
  { nombre: "Teclado",     precio: 85   },
  { nombre: "Mouse",       precio: 45   },
  { nombre: "Monitor",     precio: 350  },
  { nombre: "Auriculares", precio: 120  },
];

console.log("============================================");
console.log("   LISTADO DE PRODUCTOS (forEach)");
console.log("============================================");

productos.forEach((producto) => {
  const linea = `  • ${producto.nombre.padEnd(15)} $${producto.precio}`;
  console.log(linea);
});

console.log("============================================");

const total = productos.reduce((acumulador, producto) => {
  return acumulador + producto.precio;
}, 0);

console.log(`\n  Total del inventario: $${total}`);
console.log("============================================\n");

const retornoForEach = productos.forEach(() => {});
const retornoReduce  = productos.reduce((ac, p) => ac + p.precio, 0);

console.log("--- Comparación de valores de retorno ---");
console.log("forEach retorna:", retornoForEach);
console.log("reduce  retorna:", retornoReduce);  
console.log("-----------------------------------------\n");