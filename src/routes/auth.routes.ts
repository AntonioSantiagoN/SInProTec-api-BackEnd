import { Router } from "express";
import { AuthController } from "../controllers/AuthController";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/rbac.middleware";
import { validate } from "../middlewares/validate.middleware";
import { loginSchema, registerSchema } from "../schemas/auth.schema";
import { UserRole } from "../entities/enums";

const router = Router();

router.post("/login", validate(loginSchema), AuthController.login);

router.post(
  "/register",
  authenticate,
  authorize(UserRole.ADMIN),
  validate(registerSchema),
  AuthController.register
);

export { router as authRouter };
