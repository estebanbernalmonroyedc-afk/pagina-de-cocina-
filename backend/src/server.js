const express = require("express");
const app = express();

app.use(express.json());

// memoria temporal de recetas
const recetas = [];

// GUARDAR RECETA
app.post("/recetas", (req, res) => {

    const receta = req.body;

    console.log("Receta recibida:");
    console.log(receta);

    recetas.push(receta); // ← se guarda

    res.json({ mensaje: "Receta guardada correctamente" });
});

// OBTENER TODAS LAS RECETAS
app.get("/recetas", (req, res) => {
    res.json(recetas);
});

app.listen(3000, () => {
    console.log("Servidor corriendo en http://localhost:3000");
});