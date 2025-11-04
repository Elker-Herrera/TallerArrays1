let arrayDeCaracteres = [];

function contarPalabras(texto){
    arrayDeCaracteres = texto.split(" ")
    return arrayDeCaracteres.length
}

console.log(contarPalabras("Soy un tipo feliz y divertido"))
