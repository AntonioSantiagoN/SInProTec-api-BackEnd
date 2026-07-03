import { AppDataSource } from "../config/data-source";
import { DemandSubject } from "../entities/DemandSubject";
import { AppError } from "../errors/AppError";
import { AuditLogService } from "./AuditLogService";

const repo = () => AppDataSource.getRepository(DemandSubject);

export const DemandSubjectService = {
  async findAll() {
    return repo().find({ order: { name: "ASC" } });
  },

  async findById(id: number) {
    const subject = await repo().findOneBy({ id });
    if (!subject) throw new AppError("Assunto de demanda não encontrado.", 404);
    return subject;
  },

  async create(name: string, userId: number) {
    const existing = await repo()
      .createQueryBuilder("ds")
      .where("LOWER(ds.name) = LOWER(:name)", { name })
      .getOne();

    if (existing) throw new AppError("Já existe um assunto com esse nome.", 409);

    const subject = repo().create({ name });
    const saved = await repo().save(subject);
    await AuditLogService.logCreate("DemandSubject", saved.id, userId, saved);
    return saved;
  },

  async delete(id: number, userId: number) {
    const subject = await repo().findOneBy({ id });
    if (!subject) throw new AppError("Assunto de demanda não encontrado.", 404);

    const snapshot = { ...subject };
    try {
      await repo().remove(subject);
    } catch {
      throw new AppError(
        "Não é possível excluir: existem protocolos vinculados a este assunto.",
        409
      );
    }
    await AuditLogService.logDelete("DemandSubject", id, userId, snapshot);
  },
};
