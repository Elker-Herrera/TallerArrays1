
function validarContraseña(contraseña) {
    let tieneMayuscula = false;
    let longitudMayor8 = false
    let tieneNumero = false;
    let validacionTotal = false;
    const longitudContraseña = (contraseña.length)
    if (longitudContraseña >= 8) {
        longitudMayor8 = true
    }
    const listaDeMayusculas = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]
    for (var i = 0; i < contraseña.length; i++) {
        if (typeof Number(contraseña[i]) === "number") {
            tieneNumero = true
        }
        for (var j = 0; j < listaDeMayusculas.length; j++) {
            if (contraseña[i] == listaDeMayusculas[j]) {
                tieneMayuscula = true;
            }
        }
    }

    if (tieneMayuscula === true && longitudMayor8 === true && tieneNumero === true) {
        validacionTotal = true
    }
    return validacionTotal
}

let validacionFinal = validarContraseña("Elker")


console.log(validacionFinal)










