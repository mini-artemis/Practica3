function guardarLocalStorage() {
    let nombre = "Pepe";
    localStorage.setItem("usuario", nombre);
    const persona = { nombre: "Jose", edad: 20, nacionalidad: "Mexicana" }
    localStorage.setItem("datosPersona", JSON.stringify(persona));
}