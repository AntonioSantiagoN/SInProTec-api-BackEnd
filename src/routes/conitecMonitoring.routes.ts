import { Router } from "express";
import { ConitecMonitoringController } from "../controllers/ConitecMonitoringController";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/rbac.middleware";
import { validate } from "../middlewares/validate.middleware";
import { createConitecMonitoringSchema, updateConitecMonitoringSchema } from "../schemas/conitecMonitoring.schema";
import { UserRole } from "../entities/enums";

const router = Router();

router.use(authenticate);

router.get("/", ConitecMonitoringController.getAll);
router.get("/:id", ConitecMonitoringController.getOne);

router.post(
  "/",
  authorize(UserRole.ADMIN, UserRole.COLABORADOR),
  validate(createConitecMonitoringSchema),
  ConitecMonitoringController.create
);

router.put(
  "/:id",
  authorize(UserRole.ADMIN, UserRole.COLABORADOR),
  validate(updateConitecMonitoringSchema),
  ConitecMonitoringController.update
);

router.delete(
  "/:id",
  authorize(UserRole.ADMIN),
  ConitecMonitoringController.remove
);

export { router as conitecMonitoringRouter };
