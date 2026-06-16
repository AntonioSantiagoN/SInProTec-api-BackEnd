import { Router } from "express";
import { authRouter } from "./auth.routes";
import { userRouter } from "./user.routes";
import { protocolRouter } from "./protocol.routes";
import { demandSubjectRouter } from "./demandSubject.routes";
import { observationRouter } from "./observation.routes";

const router = Router();

router.use("/auth", authRouter);
router.use("/users", userRouter);
router.use("/protocols", protocolRouter);
router.use("/demand-subjects", demandSubjectRouter);
router.use("/", observationRouter);

export { router };
