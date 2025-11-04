const prompt = require("prompt-sync")();

function convertirMoneda(monto, monedaDestino){
    Presupuesto = 0
    
    if (monedaDestino === "EUR"){
        Presupuesto = monto * 0.00023;
    }else if (monedaDestino === "USD"){
        Presupuesto = monto * 0.00026;
    }
    return Number(Presupuesto.toFixed(2))
}

let presupuesInicial = Number(prompt("Digite su monto: "))
let destinoFinal = prompt("Quiere convertirlo a USD o EUR?: ")
console.log(convertirMoneda(presupuesInicial, destinoFinal))