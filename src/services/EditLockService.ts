import { AppDataSource } from "../config/data-source";
import { EditLock } from "../entities/EditLock";
import { AppError } from "../errors/AppError";

const LOCK_DURATION_MS = 5 * 60 * 1000; // 5 minutos

const repo = () => AppDataSource.getRepository(EditLock);

function expiresAt(): Date {
  return new Date(Date.now() + LOCK_DURATION_MS);
}

export const EditLockService = {
  async acquire(entityName: string, entityId: number, userId: number) {
    // Remove locks expirados antes de tentar adquirir
    await repo()
      .createQueryBuilder()
      .delete()
      .where("entity_name = :entityName AND entity_id = :entityId AND expires_at < NOW()", {
        entityName,
        entityId,
      })
      .execute();

    const existing = await repo().findOne({
      where: { entity_name: entityName, entity_id: entityId },
      relations: ["user"],
    });

    if (existing) {
      if (existing.user_id === userId) {
        // Já é o próprio usuário — renova o lock
        existing.expires_at = expiresAt();
        return repo().save(existing);
      }
      throw new AppError(
        `Registro está sendo editado por ${existing.user?.name ?? "outro usuário"} e será liberado automaticamente em breve.`,
        423
      );
    }

    const lock = repo().create({
      entity_name: entityName,
      entity_id: entityId,
      user_id: userId,
      expires_at: expiresAt(),
    });
    return repo().save(lock);
  },

  async renew(entityName: string, entityId: number, userId: number) {
    const lock = await repo().findOneBy({ entity_name: entityName, entity_id: entityId });

    if (!lock) throw new AppError("Nenhum lock ativo para este registro.", 404);
    if (lock.user_id !== userId) throw new AppError("Você não possui o lock deste registro.", 403);

    lock.expires_at = expiresAt();
    return repo().save(lock);
  },

  async release(entityName: string, entityId: number, userId: number) {
    const lock = await repo().findOneBy({ entity_name: entityName, entity_id: entityId });

    if (!lock) return; // Já expirou ou nunca existiu — sem problema
    if (lock.user_id !== userId) throw new AppError("Você não possui o lock deste registro.", 403);

    await repo().remove(lock);
  },

  async check(entityName: string, entityId: number) {
    // Remove expirados primeiro
    await repo()
      .createQueryBuilder()
      .delete()
      .where("entity_name = :entityName AND entity_id = :entityId AND expires_at < NOW()", {
        entityName,
        entityId,
      })
      .execute();

    const lock = await repo().findOne({
      where: { entity_name: entityName, entity_id: entityId },
      relations: ["user"],
    });

    return lock
      ? { locked: true, user_id: lock.user_id, user_name: lock.user?.name ?? null, expires_at: lock.expires_at }
      : { locked: false };
  },

  async assertCanEdit(entityName: string, entityId: number, userId: number) {
    const status = await this.check(entityName, entityId);
    if (status.locked && status.user_id !== userId) {
      throw new AppError(
        `Registro está sendo editado por ${status.user_name ?? "outro usuário"}. Aguarde o lock expirar.`,
        423
      );
    }
  },
};
