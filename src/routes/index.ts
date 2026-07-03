import { Router } from "express";
import { authRouter } from "./auth.routes";
import { userRouter } from "./user.routes";
import { protocolRouter } from "./protocol.routes";
import { demandSubjectRouter } from "./demandSubject.routes";
import { observationRouter } from "./observation.routes";
import { conitecMonitoringRouter } from "./conitecMonitoring.routes";
import { observationConitecRouter } from "./observationConitec.routes";
import { auditLogRouter } from "./auditLog.routes";
import { editLockRouter } from "./editLock.routes";

const router = Router();

router.use("/auth", authRouter);
router.use("/users", userRouter);
router.use("/protocols", protocolRouter);
router.use("/demand-subjects", demandSubjectRouter);
router.use("/", observationRouter);
router.use("/conitec-monitoring", conitecMonitoringRouter);
router.use("/", observationConitecRouter);
router.use("/audit-logs", auditLogRouter);
router.use("/edit-locks", editLockRouter);

export { router };
