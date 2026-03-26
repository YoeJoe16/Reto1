// Variable para almacenar el texto
let textoGuardado = "";

// Obtener referencias a los elementos
const inputTexto = document.getElementById("inputTexto");
const btnGuardar = document.getElementById("btnGuardar");

// Escuchar el evento click del botón
btnGuardar.addEventListener("click", function() {
  // Almacenar lo que escribió en la variable
  textoGuardado = inputTexto.value;
  
  
  
  // Opcional: mostrar un mensaje de alerta
  alert("¡Hola " + textoGuardado + "!");
});
