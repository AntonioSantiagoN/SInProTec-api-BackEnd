import { Router } from "express";
import { ObservationConitecController } from "../controllers/ObservationConitecController";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/rbac.middleware";
import { validate } from "../middlewares/validate.middleware";
import { createObservationConitecSchema } from "../schemas/observationConitec.schema";
import { UserRole } from "../entities/enums";

const router = Router();

router.use(authenticate);

router.get(
  "/conitec-monitoring/:monitoringId/observations",
  ObservationConitecController.getByMonitoring
);

router.post(
  "/conitec-monitoring/:monitoringId/observations",
  authorize(UserRole.ADMIN, UserRole.COLABORADOR),
  validate(createObservationConitecSchema),
  ObservationConitecController.create
);

router.delete(
  "/conitec-observations/:id",
  authorize(UserRole.ADMIN),
  ObservationConitecController.remove
);

export { router as observationConitecRouter };
