import { Router } from "express";
import authRoutes from "./auth.routes.js";


//========== INICIALIZACIÓN DEL ROUTER ==========//

const router = Router();



//========== ESTADO DEL SERVIDOR ==========//

/**
 * Comprueba el estado del servidor y su conexión
 * con la base de datos.
 */

app.get("/health", async (req, res) => {
    try {
        await connection.authenticate();

        res.status(200).json({
            status: "ok",
            database: "Base de datos conectada con éxito"
        });

    } catch (error) {
        res.status(503).json({
            status: "error",
            database: "No se ha podido conectar a la base de datos"
        });
    }
});




//========== RUTAS DE LA API ==========//

router.use("/auth", authRoutes);


export default router;