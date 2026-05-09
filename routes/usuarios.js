const express = require("express");

const router = express.Router();

const Usuario = require("../models/Usuario");


// CREAR USUARIO AUTOMÁTICO
router.get("/crear", async(req,res)=>{

    const nuevoUsuario = new Usuario({

        nombre:"Silvia",
        correo:"silvia@gmail.com",
        password:"123456"

    });

    await nuevoUsuario.save();

    res.send("Usuario creado");

});


// CREAR USUARIO
router.post("/", async(req,res)=>{

    const usuario = new Usuario(req.body);

    await usuario.save();

    res.json(usuario);

});


// OBTENER USUARIOS
router.get("/", async(req,res)=>{

    const usuarios = await Usuario.find();

    res.json(usuarios);

});


// ACTUALIZAR USUARIO
router.put("/:id", async(req,res)=>{

    const usuario = await Usuario.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );

    res.json(usuario);

});


// ELIMINAR USUARIO
router.delete("/:id", async(req,res)=>{

    await Usuario.findByIdAndDelete(req.params.id);

    res.json({
        mensaje:"Usuario eliminado"
    });

});

module.exports = router;