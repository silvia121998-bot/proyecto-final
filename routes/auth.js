const express = require("express");

const router = express.Router();

const Usuario = require("../models/Usuario");


// LOGIN
router.post("/login", async(req,res)=>{

    const {correo, password} = req.body;

    const usuario = await Usuario.findOne({
        correo,
        password
    });

    if(usuario){

        res.json({
            mensaje:"Login correcto",
            usuario
        });

    }else{

        res.json({
            mensaje:"Credenciales incorrectas"
        });

    }

});

module.exports = router;