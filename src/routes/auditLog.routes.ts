import { Router } from "express";
import { AuditLogController } from "../controllers/AuditLogController";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/rbac.middleware";
import { UserRole } from "../entities/enums";

const router = Router();

router.use(authenticate);

router.get("/", authorize(UserRole.ADMIN), AuditLogController.getByEntity);

export { router as auditLogRouter };
