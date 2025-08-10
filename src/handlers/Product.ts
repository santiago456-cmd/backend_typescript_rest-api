import { Request, Response } from 'express'
//import { check, validationResult } from "express-validator"
import Product from '../models/Product.model'


export const getProducts = async (req: Request, res: Response) => {
    try {
        const products = await Product.findAll({
            order: [
                ["price", "DESC"]
            ],
            //limit: 2,
            attributes: {exclude: ["createdAt", "updatedAt"]}
        })
        res.json({data: products})
    } catch (error) {
        console.log(error)
    }
}

export const getProductById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        const product = await Product.findByPk(id)

        if (!product) {
            return res.status(404).json({
                error: 'Producto No Encontrado'
            })
        }

        res.json({data: product})
    } catch (error) {
        console.log(error)
    }
}


export const createProduct = async (req : Request, res : Response) => {
    /* opcion 1 de 2 para validar los campos de la api
    // validacion 
    await check("name").notEmpty().withMessage("El nombre del producto no puede ir vacio")
                        .run(req)// se le pasa como string el campo a validar y luego seguido de un . un metodo donde podemos elegir de que forma se validara

    await check("price").isNumeric().withMessage("valor ingresado no valido")
                        .notEmpty().withMessage("El precio no puede ir vacio")
                        .custom( value => value > 0).withMessage("El precio del producto debe ser mayor a 0")
                        .run(req)
    let errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json({errors: errors.array()})
    }

    */


    try {

        // genera el producto usando el modelo y recuperando desde req.body
        const product = new Product(req.body)

        // guarda el producto en la base de datos
        const savedProduct = await product.save()

        // genera y guarda el producto en un solo paso
        // const product = await Product.create(req.body)

        res.status(201).json({data: savedProduct})
        
    } catch (error) {
        console.log(error)
    }

    
    
    
}

export const putProductById = async (req: Request, res: Response) => {
    try {
        const {id} = req.params
        const product = await Product.findByPk(id)
        
        //comprueba de que exista
        if (!product) {
            return res.status(404).json({
                error: "Producto no Encontrado"
            })
        }

        //actualizar producto
        await product.update(req.body)
        //almacena | guarda cambios en DB
        await product.save()

        res.json({data: product})

    } catch (error) {
        console.log(error)
    }
}


export const patchAvailabilityById = async (req: Request, res: Response) => {
    try {
        const {id} = req.params
        const product = await Product.findByPk(id)
        
        //comprueba de que exista
        if (!product) {
            return res.status(404).json({
                error: "Producto no Encontrado"
            })
        }

        //actualizar disponibilidad
        product.availability = !product.dataValues.availability
        //almacena | guarda cambios en DB
        await product.save()

        res.json({data: product})

    } catch (error) {
        console.log(error)
    }
}


export const deleteProductById = async (req: Request, res: Response) => {
    try {
        const {id} = req.params
        const product = await Product.findByPk(id)
        
        //comprueba de que exista
        if (!product) {
            return res.status(404).json({
                error: "Producto no Encontrado"
            })
        }

        //elimina producto desde la DB
        await product.destroy()
        //retornamos data
        res.json({data: "Producto Eliminado"})


    } catch (error) {
        console.log(error)
    }
}