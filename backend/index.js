async function cargarRecetas() {

    const res = await fetch("http://localhost:3000/recetas");
    const recetas = await res.json();

    const contenedor = document.getElementById("contenedor-recetas");

    recetas.forEach(r => {

        contenedor.innerHTML += `
            <div class="col-md-4 mb-4">
                <div class="card receta">
                    <div class="card-body">
                        <h5>${r.titulo}</h5>
                        <p>${r.descripcion}</p>
                    </div>
                </div>
            </div>
        `;
    });
}

cargarRecetas();