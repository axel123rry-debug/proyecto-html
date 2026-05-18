
let nombre = document.getElementById("nombre")
let correo = document.getElementById("correo")
let mensaje = document.getElementById("mensaje")
let boton = document.getElementById("boton")
let botonDato = document.getElementById("boton-dato")
let botonColor = document.getElementById("boton-color")
let datoCurioso = document.getElementById("dato-curioso")
let listaResultado = document.getElementById("lista-resultado")
let salidaFormulario = document.getElementById("salida-formulario")
let seccionMultiplicacion = document.getElementById("multiplicacion")


let colores = ["#eef3ff", "#d4f4dd", "#fef3cd", "#fde0e0", "#e8d6ff"]
let indiceColor = 0


datoCurioso.classList.add("oculto")
salidaFormulario.classList.add("oculto")



botonDato.addEventListener("click", mostrarDato)

function mostrarDato() {
    if (datoCurioso.classList.contains("oculto")) {
        datoCurioso.classList.remove("oculto")
        botonDato.textContent = "Ocultar dato"
    } else {
        datoCurioso.classList.add("oculto")
        botonDato.textContent = " ¿Sabías que...?"
    }
}



botonColor.addEventListener("click", cambiarColor)

function cambiarColor() {
    indiceColor = (indiceColor + 1) % colores.length
    seccionMultiplicacion.style.backgroundColor = colores[indiceColor]
}



boton.addEventListener("click", enviarFormulario)

function enviarFormulario() {

    const datos = {
        nombreUsuario: nombre.value,
        correoUsuario: correo.value,
        mensajeUsuario: mensaje.value
    }

    console.log(datos)

    
    if (datos.nombreUsuario === "" || datos.correoUsuario === "" || datos.mensajeUsuario === "") {
        alert("Por favor, completa todos los campos antes de enviar.")
        return
    }

    
  

    
    salidaFormulario.classList.remove("oculto")

    listaResultado.innerHTML = ""

    let item1 = document.createElement("li")
    item1.textContent = "Nombre: " + datos.nombreUsuario
    listaResultado.appendChild(item1)

    let item2 = document.createElement("li")
    item2.textContent = "Correo: " + datos.correoUsuario
    listaResultado.appendChild(item2)

    let item3 = document.createElement("li")
    item3.textContent = "Mensaje: " + datos.mensajeUsuario
    listaResultado.appendChild(item3)

    // Limpiar campos
    nombre.value = ""
    correo.value = ""
    mensaje.value = ""
}

