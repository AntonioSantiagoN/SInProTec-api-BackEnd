import { AppDataSource } from "../config/data-source";
import { DemandSubject } from "../entities/DemandSubject";
import { AppError } from "../errors/AppError";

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

  async create(name: string) {
    const existing = await repo()
      .createQueryBuilder("ds")
      .where("LOWER(ds.name) = LOWER(:name)", { name })
      .getOne();

    if (existing) throw new AppError("Já existe um assunto com esse nome.", 409);

    const subject = repo().create({ name });
    return repo().save(subject);
  },

  async delete(id: number) {
    const subject = await repo().findOneBy({ id });
    if (!subject) throw new AppError("Assunto de demanda não encontrado.", 404);

    try {
      await repo().remove(subject);
    } catch {
      throw new AppError(
        "Não é possível excluir: existem protocolos vinculados a este assunto.",
        409
      );
    }
  },
};
