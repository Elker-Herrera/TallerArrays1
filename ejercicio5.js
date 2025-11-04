const prompt = require("prompt-sync")();


const listaUsuarios = [
    {nombre: "Ana", edad: 25},
    {nombre: "maria", edad: 20},
    {nombre: "pedro", edad: 18},
    {nombre: "juan", edad: 19},
    {nombre: "paula", edad: 15}

]

  let listaAdmitidos = []


function filtrarUsuario(edad){
    for (i = 0; i < listaUsuarios.length; i++){
        if(listaUsuarios[i].edad >= edad){
            listaAdmitidos.push(listaUsuarios[i]);
        }
    }
    return listaAdmitidos;
}

let edadRequerida = Number(prompt("digita la edad requeridad: "))
console.log(filtrarUsuario(edadRequerida))
