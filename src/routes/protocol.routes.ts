import { Router } from "express";
import { ProtocolController } from "../controllers/ProtocolController";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/rbac.middleware";
import { validate } from "../middlewares/validate.middleware";
import { createProtocolSchema, updateProtocolSchema } from "../schemas/protocol.schema";
import { UserRole } from "../entities/enums";

const router = Router();

router.use(authenticate);

router.get("/", ProtocolController.getAll);
router.get("/:id", ProtocolController.getOne);

router.post(
  "/",
  authorize(UserRole.ADMIN, UserRole.COLABORADOR),
  validate(createProtocolSchema),
  ProtocolController.create
);

router.put(
  "/:id",
  authorize(UserRole.ADMIN, UserRole.COLABORADOR),
  validate(updateProtocolSchema),
  ProtocolController.update
);

router.delete(
  "/:id",
  authorize(UserRole.ADMIN),
  ProtocolController.remove
);

export { router as protocolRouter };
