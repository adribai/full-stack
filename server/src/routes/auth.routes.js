import { Router } from "express";
import authController from "../controllers/auth.controller.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";

//========== INICIALIZACIÓN DEL ROUTER ==========//
const router = Router();



//========== RUTAS PÚBLICAS ==========//
router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/logout", authController.logout);



//========== RUTAS PROTEGIDAS ==========//
router.get("/me", isAuthenticated, authController.getMe);


export default router;