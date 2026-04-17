import { Router } from "express";
import { register, login, me } from "../controllers/authController.js";
import { registerValidator, loginValidator } from "../validators/authValidator.js";
import { handleValidation } from "../middlewares/validationMiddleware.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = Router();

router.post("/register", registerValidator, handleValidation, register);
router.post("/login", loginValidator, handleValidation, login);
router.get("/me", authenticate, me);

export default router;
