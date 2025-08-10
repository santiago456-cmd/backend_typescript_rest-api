import { Router } from "express"
import { body, param} from "express-validator"
import { createProduct, deleteProductById, getProductById, getProducts, patchAvailabilityById, putProductById } from "./handlers/Product"
import { handleInputErrors } from "./middleware"

const router = Router()

//swagger schema definition
/**
 * @swagger
 * components:
 *  schemas:
 *      product:
 *          type: object
 *          properties:
 *              id:
 *                  type: integer
 *                  description: The product ID
 *                  example: 1
 *              name:
 *                  type: string
 *                  description: The product NAME
 *                  example: Monitor Led IPS 24 Benq Gw2491 Black FHD 100Hz
 *              price:
 *                  type: number
 *                  description: The Product Price
 *                  example: 176.800,00
 *              availability:
 *                  type: boolean
 *                  description: The Product availability
 *                  example: true
 */

//routing
/**
 * @swagger
 * /api/products:
 *  get:
 *      summary: GET a List of Products
 *      tags: 
 *          - Products
 *      description: Return a List of Products
 *      responses:
 *          200: 
 *              description: Successful response
 *              content:
 *                  application/json:
 *                      schema:
 *                          type: array
 *                          items:
 *                              $ref: "#/components/schemas/product" 
 */
router.get('/', getProducts)

/**
 * @swagger
 * /api/products/{id}:
 *  get:
 *      summary: GET a Product by ID
 *      tags:
 *          - Products
 *      description: Return a Product based on its unique ID
 *      parameters:
 *        - in: path
 *          name: id
 *          description: The ID of the product to retrieve
 *          required: true
 *          schema:
 *              type: integer
 *      responses:
 *          200:
 *              description: Successful Response 
 *              content: 
 *                  application/json:
 *                      schema:
 *                          $ref: "#/components/schemas/product" 
 *          
 *          400:
 *              description: Not found Product
 *              
 *          
 *          404:
 *              description: Bad Request - Invalid ID
 */
router.get('/:id', 
    
    param("id").isInt().withMessage("ID no Valido"),
    handleInputErrors,    
    getProductById)


/**
 * @swagger
 * /api/products:
 *  post:
 *      summary: Creates a new Product
 *      tags:
 *          - Products
 *      description: Return a new record in DB
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          name: 
 *                              type: string
 *                              example: "Monitor LED IPS 22 Samsung Essential S3 100Hz 5ms FHD"
 *                          price:
 *                              type: number
 *                              example: 159.500
 *      responses:
 *          201:
 *              description: Successfull response 
 *              content:
 *                  application/json:
 *                      schema:
 *                          $ref: "#/components/schemas/product" 
 * 
 *          400:
 *              description: Bad Request - invalid input data
 */
router.post('/',

    //forma 2 de 2 para validar un campo de una api
    body("name").notEmpty().withMessage("El nombre del producto no puede ir vacio"),
                        // se le pasa como string el campo a validar y luego seguido de un . un metodo donde podemos elegir de que forma se validara

    body("price").isNumeric().withMessage("valor ingresado no valido")
                        .notEmpty().withMessage("El precio no puede ir vacio")
                        .custom( value => value > 0).withMessage("El precio del producto debe ser mayor a 0"),
    handleInputErrors,
    createProduct)


/**
 * @swagger
 * /api/products/{id}:
 *  put:
 *      summary: Updates a Product with user input
 *      tags:
 *        - Products
 *      description: Return the updated Product
 *      parameters:
 *        - in: path
 *          name: id
 *          description: The ID of the product to retrieve
 *          required: true
 *          schema:
 *              type: integer
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          name: 
 *                              type: string
 *                              example: "Monitor LED IPS 22 Samsung Essential S3 100Hz 5ms FHD"
 *                          price:
 *                              type: number
 *                              example: 159.500
 *                          availability:
 *                              type: boolean
 *                              example: true
 *      response: 
 *          200:
 *              description: Successfull response 
 *              content:
 *                  application/json:
 *                      schema:
 *                          $ref: "#/components/schemas/product" 
 * 
 *          400:
 *              description: Bad Request - Invalid ID or Invalid input data
 * 
 *          404:
 *              description: Product not Found
 *      
 */
router.put('/:id', 
    param("id").isInt().withMessage("ID no Valido"),
     body("name").notEmpty().withMessage("El nombre del producto no puede ir vacio"),
                        // se le pasa como string el campo a validar y luego seguido de un . un metodo donde podemos elegir de que forma se validara

    body("price").isNumeric().withMessage("valor ingresado no valido")
                        .notEmpty().withMessage("El precio no puede ir vacio")
                        .custom( value => value > 0).withMessage("El precio del producto debe ser mayor a 0"),
    handleInputErrors,        
    putProductById)


/**
 * @swagger
 * /api/products/{id}:
 *  patch:
 *      summary: Update Product availability
 *      tags:
 *        - Products
 *      description: Return the updated availability
 *      parameters:
 *        - in: path
 *          name: id
 *          description: The ID of the product to retrieve
 *          required: true
 *          schema:
 *              type: integer
 *      responses:
 *          200:
 *              description: Successfull response 
 *              content:
 *                  application/json:
 *                      schema:
 *                          $ref: "#/components/schemas/product" 
 * 
 *          400:
 *              description: Bad Request - Invalid ID
 * 
 *          404:
 *              description: Product not Found
 *  
 */
router.patch('/:id', 
    param("id").isInt().withMessage("ID no Valido"),
    handleInputErrors, 
    patchAvailabilityById)
    
/**
 * @swagger
 * /api/products/{id}:
 *  delete:
 *      summary: Deletes a Product by a given ID
 *      tags:
 *        - Products
 *      description: Returns a confirmation message
 *      parameters:
 *        - in: path
 *          name: id
 *          description: The ID of the product to delete
 *          required: true
 *          schema:
 *              type: integer
 *      responses:
 *          200:
 *              description: Successfull response 
 *              content:
 *                  application/json:
 *                      schema:
 *                          type: string
 *                          value: "Producto Eliminado"
 * 
 *          400:
 *              description: Bad Request - Invalid ID
 * 
 *          404:
 *              description: Product not Found
 */
router.delete('/:id',
    param("id").isInt().withMessage("ID no Valido"),
    handleInputErrors,
    deleteProductById
)

export default router