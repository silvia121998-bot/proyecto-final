const express = require("express");
const cors = require("cors");

const conectarDB = require("./config/db");

const app = express();

conectarDB();

app.use(cors());
app.use(express.json());


// RUTA USUARIOS
app.use("/usuarios", require("./routes/usuarios"));
app.use("/productos", require("./routes/productos"));
app.use("/auth", require("./routes/auth"));


const PORT = 3000;

app.listen(PORT, ()=>{

    console.log("Servidor funcionando en puerto 3000");

});