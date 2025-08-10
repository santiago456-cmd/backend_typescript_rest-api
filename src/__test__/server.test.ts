/**
//este metodo sirve para agrupar una serie de pruebas que esten relacionadas. toma dos parametros, el nombre de nuestra prueba como primer parametro, y como segundo parametro toma un callback
describe("nuestra primera prueba", () => {
    //ahora debemos ir agregando las pruebas de forma individual, se puede hacer tanto con test() o it()
    it("debe revisar que 1 + 1 sean 2", () => {
        //debemos poner que es lo que esperamos que haga usando expect(), luego cual seria el resultado o valor usando toBe()
        expect(1+1).toBe(2)
    })
})
*/

import { connectDB } from "../server";
import db from "../config/db";


//creacion de mock
jest.mock("../config/db")

describe("connectDB", () => {
    it("should handle database connection error", async () => {
        jest.spyOn(db, "authenticate").mockRejectedValueOnce(new Error("Hubo un error al conectar a la DB"))
        const consoleSpy = jest.spyOn(console, "log")

        await connectDB()
        expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining("Hubo un error al conectar a la DB")
    )
    })
})