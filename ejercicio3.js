






// - Sistema de gestión de inventario.
//  Crea una función buscarProducto(nombre, inventario) que retorne el producto si existe, o null si no. El 
// inventario debería estar PREDEFINIDO 
// ejemplo: 
// const inventario = [
//  { nombre: "Camisa", precio: 20 },
//  { nombre: "Zapatos", precio: 50 }
//  ];


const inventarioAbecedario = [
    "a",
    "b",
    "c",
    "d",
];


const inventarioRopa = [
    { nombre: "Camisa", precio: 20 }, 
    { nombre: "Zapatos", precio: 50 }, 
    { nombre: "Pantalones", precio: 30 },
]; //inventarioRopa.length = 3


const inventarioConsolas = [
    { nombre: "Xbos ", precio: 3333 },
    { nombre: "Playstation 5", precio: 4000 },
    { nombre: "Playstation 4", precio: 2000 },
    { nombre: "Nintendo Switch", precio: 3000 },
]; //inventarioConsolas.length = 4

const inventarioCarros = [
    { nombre: "Mustang", precio: 3333 }, //i = 0
    { nombre: "Ferrari", precio: 4000 },//i = 1
    { nombre: "BMW", precio: 2000 },//i = 2
    { nombre: "Audi", precio: 3000 },//i = 3
    { nombre: "Mercedes", precio: 2000 },
    { nombre: "Lamborghini", precio: 5000 },
];  //inventarioCarros.length = 6





//buscarProducto("Camisa", inventarioRopa);
//console.log(buscarProducto("Camisa", inventarioRopa)); ->
function buscarProductoEnInventario  (nombreProducto, inventario){
    for(i = 0; i< inventario.length; i ++){

        if (nombreProducto === inventario[i].nombre){
           return inventario[i];

        } else {
            return null;
        }
        

    }
}

console.log(buscarProductoEnInventario("Camisa", inventarioRopa));
// { nombre: "Camisa", precio: 20 }

// guardar nombre de inventario a buscar y el nombre del producto 
// comparar con nuombres 