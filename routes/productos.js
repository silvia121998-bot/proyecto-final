const express = require("express");

const router = express.Router();

const Producto = require("../models/Producto");


// CREAR PRODUCTO
router.post("/", async(req,res)=>{

    const producto = new Producto(req.body);

    await producto.save();

    res.json(producto);

});


// OBTENER PRODUCTOS
router.get("/", async(req,res)=>{

    const productos = await Producto.find();

    res.json(productos);

});


// ACTUALIZAR PRODUCTO
router.put("/:id", async(req,res)=>{

    const producto = await Producto.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );

    res.json(producto);

});


// ELIMINAR PRODUCTO
router.delete("/:id", async(req,res)=>{

    await Producto.findByIdAndDelete(req.params.id);

    res.json({
        mensaje:"Producto eliminado"
    });

});

module.exports = router;