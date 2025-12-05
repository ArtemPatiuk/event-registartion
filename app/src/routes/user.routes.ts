import { Router } from "express";
import { UserController } from "../controllers/user.controller";
import { loginSchema, registerSchema } from "../models/user/user-schema";
import { validation } from "../middlewares/validation";
import { auth } from "../middlewares/auth";

const router = Router();
const controller = new UserController();

router.post("/login", loginSchema, validation, controller.login.bind(controller));
router.post("/register", registerSchema, validation, controller.register.bind(controller));
router.get("/current", auth, controller.current.bind(controller));

export default router;
