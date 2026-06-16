import { Router } from "express";
import { UserController } from "../controllers/UserController";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/rbac.middleware";
import { validate } from "../middlewares/validate.middleware";
import { updateUserSchema } from "../schemas/user.schema";
import { UserRole } from "../entities/enums";

const router = Router();

router.use(authenticate);
router.use(authorize(UserRole.ADMIN));

router.get("/", UserController.getAll);
router.put("/:id", validate(updateUserSchema), UserController.update);
router.delete("/:id", UserController.remove);

export { router as userRouter };
