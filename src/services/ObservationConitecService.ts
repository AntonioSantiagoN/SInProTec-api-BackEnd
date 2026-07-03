import { AppDataSource } from "../config/data-source";
import { ObservationConitec } from "../entities/ObservationConitec";
import { AppError } from "../errors/AppError";
import { AuditLogService } from "./AuditLogService";

const repo = () => AppDataSource.getRepository(ObservationConitec);

export interface CreateObservationConitecDto {
  text_observation?: string | null;
}

export const ObservationConitecService = {
  async findByMonitoring(monitoringId: number) {
    return repo().find({
      where: { id_conitec_monitoring: monitoringId },
      order: { date_observation: "DESC" },
    });
  },

  async create(monitoringId: number, userId: number, dto: CreateObservationConitecDto) {
    const observation = repo().create({
      id_conitec_monitoring: monitoringId,
      user_id: userId,
      text_observation: dto.text_observation ?? null,
    });
    const saved = await repo().save(observation);
    await AuditLogService.logCreate("ObservationConitec", saved.id, userId, saved);
    return saved;
  },

  async delete(id: number, userId: number) {
    const observation = await repo().findOneBy({ id });
    if (!observation) throw new AppError("Observação não encontrada.", 404);
    const snapshot = { ...observation };
    await repo().remove(observation);
    await AuditLogService.logDelete("ObservationConitec", id, userId, snapshot);
  },
};
