const arrayDeNotas = [
    4.4,
    4.3,
    4.2,
    4.1,
]

function calcularPromedio(notas) {
    let notaFinal = 0
    for (i = 0; i < notas.length; i++) {
        notaFinal = notaFinal + notas[i]
    }
    notaDefinitiva = notaFinal / notas.length
    return Number(notaDefinitiva.toFixed(2))
}

console.log(calcularPromedio(arrayDeNotas))

















//- Plataforma educativa.
//  Crea una función calcularPromedio(notas) que reciba un array de notas dado por el usuario
// (separadas por comas)  y retorne el promedio (redondeado a 2 decimales)