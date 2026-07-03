import { AppDataSource } from "../config/data-source";
import { AuditLog } from "../entities/AuditLog";
import { AuditAction } from "../entities/enums";

interface LogParams {
  entityName: string;
  entityId: number;
  action: AuditAction;
  userId: number;
  oldValues?: Record<string, any> | null;
  newValues?: Record<string, any> | null;
}

function getChangedFields(
  oldObj: Record<string, any>,
  newObj: Record<string, any>
): { old: Record<string, any>; new: Record<string, any> } | null {
  const oldDiff: Record<string, any> = {};
  const newDiff: Record<string, any> = {};

  for (const key of Object.keys(newObj)) {
    if (["updated_at", "updated_by"].includes(key)) continue;
    const oldVal = oldObj[key];
    const newVal = newObj[key];
    if (JSON.stringify(oldVal) !== JSON.stringify(newVal)) {
      oldDiff[key] = oldVal;
      newDiff[key] = newVal;
    }
  }

  if (Object.keys(newDiff).length === 0) return null;
  return { old: oldDiff, new: newDiff };
}

const repo = () => AppDataSource.getRepository(AuditLog);

export const AuditLogService = {
  async log(params: LogParams) {
    const entry = repo().create({
      entity_name: params.entityName,
      entity_id: params.entityId,
      action: params.action,
      user_id: params.userId,
      old_values: params.oldValues ?? null,
      new_values: params.newValues ?? null,
    });
    await repo().save(entry);
  },

  async logCreate(entityName: string, entityId: number, userId: number, newValues: Record<string, any>) {
    await this.log({
      entityName,
      entityId,
      action: AuditAction.CREATE,
      userId,
      newValues,
    });
  },

  async logUpdate(entityName: string, entityId: number, userId: number, oldRecord: Record<string, any>, newRecord: Record<string, any>) {
    const diff = getChangedFields(oldRecord, newRecord);
    if (!diff) return;
    await this.log({
      entityName,
      entityId,
      action: AuditAction.UPDATE,
      userId,
      oldValues: diff.old,
      newValues: diff.new,
    });
  },

  async logDelete(entityName: string, entityId: number, userId: number, snapshot: Record<string, any>) {
    await this.log({
      entityName,
      entityId,
      action: AuditAction.DELETE,
      userId,
      oldValues: snapshot,
    });
  },

  async findByEntity(entityName: string, entityId: number) {
    return repo().find({
      where: { entity_name: entityName, entity_id: entityId },
      relations: ["user"],
      order: { created_at: "DESC" },
    });
  },
};
