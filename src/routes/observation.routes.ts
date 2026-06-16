import { Router } from "express";
import { ObservationController } from "../controllers/ObservationController";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/rbac.middleware";
import { validate } from "../middlewares/validate.middleware";
import { createObservationSchema } from "../schemas/observation.schema";
import { UserRole } from "../entities/enums";

const router = Router();

router.use(authenticate);

router.get("/protocols/:protocolId/observations", ObservationController.getByProtocol);

router.post(
  "/protocols/:protocolId/observations",
  authorize(UserRole.ADMIN, UserRole.COLABORADOR),
  validate(createObservationSchema),
  ObservationController.create
);

router.delete(
  "/observations/:id",
  authorize(UserRole.ADMIN),
  ObservationController.remove
);

export { router as observationRouter };
