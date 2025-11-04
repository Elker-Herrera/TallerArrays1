const prompt = require("prompt-sync")();

function calcularPropina(total, porcentaje){
    let propinaR;
    let calpropina;
    calpropina = porcentaje / 100
    propinaR =  total * calpropina                                                    
    return propinaR
} 
total = Number(prompt("Digite el total del pedido: "));
porcentaje = Number(prompt("digite el porcentaje de propina solo en numero: "));
resultado = calcularPropina(total, porcentaje);
console.log("el total es: ", total, "y la propina es de: ", resultado)



//Crea una función calcularPropina(total, porcentaje) que reciba el total de la cuenta y el porcentaje de 
//propina, y retorne el monto final a pagar (total + propina)