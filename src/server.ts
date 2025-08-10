import colors from 'colors'
import express from 'express'
import cors ,{ CorsOptions } from 'cors'
import swaggerUi from "swagger-ui-express"
import swaggerSpec from './config/swagger'
import router from './router'
import db from './config/db'
import morgan from 'morgan'

//conectar a base de datos
export async function connectDB() {
    try {
        await db.authenticate()
        db.sync()
       // console.log(colors.blue.bold('conexion exitosa a la DB'))
    } catch (error) {
        console.log(error)
        console.log(colors.bgRed.white('Hubo un error al conectar a la DB'))
    }
}
connectDB()

// instancia de express
const server = express()

//permitir conexiones - cors
const corsOptions : CorsOptions = {
    //quien me envia la peticion
    origin: function(origin, callback) {
        if (origin === process.env.FRONTEND_URL){
            callback(null, true)
        } else {
            callback(new Error("Error de CORS"))
        }
    }
}

server.use(cors(corsOptions))

// leer datos de formularios
server.use(express.json())

server.use(morgan("dev"))
server.use('/api/products', router)

//cliente para documentacion swagger
server.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))

export default server