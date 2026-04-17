import { Router } from "express";
import {
  getAll,
  getById,
  create,
  update,
  remove,
} from "../controllers/hafalanController.js";
import {
  createHafalanValidator,
  updateHafalanValidator,
} from "../validators/hafalanValidator.js";
import { handleValidation } from "../middlewares/validationMiddleware.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = Router();

router.use(authenticate);

router.get("/", getAll);
router.get("/:id", getById);
router.post("/", createHafalanValidator, handleValidation, create);
router.put("/:id", updateHafalanValidator, handleValidation, update);
router.delete("/:id", remove);

export default router;
