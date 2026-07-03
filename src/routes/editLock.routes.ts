import { Router } from "express";
import { EditLockController } from "../controllers/EditLockController";
import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/rbac.middleware";
import { validate } from "../middlewares/validate.middleware";
import { editLockSchema } from "../schemas/editLock.schema";
import { UserRole } from "../entities/enums";

const router = Router();

router.use(authenticate);

// Verificar status do lock (leitura — qualquer autenticado)
router.get("/:entity_name/:entity_id", EditLockController.check);

// Ações de edição — apenas quem pode editar (ADMIN/COLABORADOR)
const canEdit = authorize(UserRole.ADMIN, UserRole.COLABORADOR);

// Adquirir lock (iniciar edição)
router.post("/", canEdit, validate(editLockSchema), EditLockController.acquire);

// Renovar lock (manter edição ativa)
router.put("/", canEdit, validate(editLockSchema), EditLockController.renew);

// Liberar lock (salvar ou cancelar edição)
router.delete("/", canEdit, validate(editLockSchema), EditLockController.release);

export { router as editLockRouter };
