import express from "express";
import router from "./router.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

app.use(router)

app.listen(
    3000,
    ()=>{
        console.log("Servidor escuchando en el puerto 3000");
    }
)