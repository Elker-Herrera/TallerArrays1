const prompt = require("prompt-sync")();


function retirarDinero(saldo, monto){
    let nuevoSaldo = saldo - monto

    if (saldo < monto){
        console.log("Fondos insuficientes")
    }else{
        console.log("su nuevo salgo es: ", nuevoSaldo)
    }
    return nuevoSaldo
}

let ingresoSaldo = Number(prompt("Ingrese su saldo: "));
let ingresoMonto = Number(prompt("Ingrese su monto a retirar: "));
console.log(retirarDinero(ingresoSaldo, ingresoMonto))