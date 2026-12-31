import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import connection from "./config/database.js";
import { env } from "./config/env.js";
import { notFound, errorHandler } from "./middlewares/error.middleware.js";
import router from "./routes/auth.routes.js";



const app = express();
const PORT = process.env.PORT || 3000;


//========== MIDDLEWARES GLOBALES ==========//

// Configuración de CORS para la comunicación con el frontend.
app.use(cors({
    origin: env.FRONTEND_URL,
    credentials: true
}));

// Permite recibir peticiones con datos en formato JSON.
app.use(express.json());

// Permite acceder a las cookies de las peticiones.
app.use(cookieParser());


//========== RUTAS ======================//

app.use("/api", router);

//========== GESTIÓN GLOBAL DE ERRORES ==========//

app.use(notFound);
app.use(errorHandler);


//========== INICIO DEL SERVIDOR ==========//

async function startServer() {
    const maxAttempts = 5;
    let attempts = maxAttempts;

    while (attempts) {
        try {
            await connection.authenticate();
            console.log("Base de datos conectada con éxito");

            app.listen(PORT, "0.0.0.0", () => {
                console.log(`Servidor activo en el puerto ${PORT}`);
            });

            break;

        } catch (error) {
            console.error(
                `Intento ${maxAttempts - attempts + 1}: error en la conexión a la base de datos`,
                error.message
            );
        }

        attempts--;

        if (attempts > 0) {
            await new Promise((resolve) => setTimeout(resolve, 5000));
        }
    }

    if (attempts === 0) {
        console.error(
            `Conexión a la base de datos fallida después de ${maxAttempts} intentos`
        );
        process.exit(1);
    }
}

startServer();