function obtenerLocalStorage() {
    if (localStorage.getItem("datosPersona")) {
        let nombreRecuperado = localStorage.getItem("datosPersona");
        console.log("Nombre:", nombreRecuperado);
        let personaRecuperada = JSON.parse(localStorage.getItem("datosPersona"));
        console.log("Objeto persona:", personaRecuperada);
    }
    else {
        console.log("No hay entradas en el local storage");
    }
}
