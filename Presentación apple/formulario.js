let botonNoche = document.getElementById("botonNoche");
let botonDia = document.getElementById("botonDia");

botonNoche.addEventListener("click", () => {
    document.body.classList.add("cajaNoche");
});

botonDia.addEventListener("click", () => {
    document.body.classList.remove("cajaNoche");
});