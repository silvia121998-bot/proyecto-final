const mongoose = require("mongoose");

const conectarDB = async () => {

    try {

        await mongoose.connect(
            "mongodb://127.0.0.1:27017/proyectoFinal"
        );

        console.log("MongoDB conectado");

    } catch (error) {

        console.log(error);

    }

}

module.exports = conectarDB;