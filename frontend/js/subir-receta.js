document
  .getElementById("recetaCompleta")
  .addEventListener("submit", async function (e) {

    e.preventDefault();

    const receta = {
        titulo: document.querySelector("#titulo").value,
        descripcion: document.querySelector("#descripcion").value,
        ingredientes: document.querySelector("#ingredientes").value,
        preparacion: document.querySelector("#preparacion").value
    };

    const respuesta = await fetch("http://localhost:3000/recetas", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(receta)
    });

    if (respuesta.ok) {
        alert("Receta publicada");
        window.location.href = "../pagina.html";
    }
});