import { Router } from "express";
import { DemandSubjectController } from "../controllers/DemandSubjectController";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/rbac.middleware";
import { validate } from "../middlewares/validate.middleware";
import { createDemandSubjectSchema } from "../schemas/demandSubject.schema";
import { UserRole } from "../entities/enums";

const router = Router();

router.use(authenticate);

router.get("/", DemandSubjectController.getAll);
router.get("/:id", DemandSubjectController.getOne);

router.post(
  "/",
  authorize(UserRole.ADMIN, UserRole.COLABORADOR),
  validate(createDemandSubjectSchema),
  DemandSubjectController.create
);

router.delete(
  "/:id",
  authorize(UserRole.ADMIN),
  DemandSubjectController.remove
);

export { router as demandSubjectRouter };
