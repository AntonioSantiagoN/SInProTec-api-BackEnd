import { AppDataSource } from "../config/data-source";
import { ObservationProtocol } from "../entities/ObservationProtocol";
import { AppError } from "../errors/AppError";
import { AuditLogService } from "./AuditLogService";

const repo = () => AppDataSource.getRepository(ObservationProtocol);

export interface CreateObservationDto {
  text_observation?: string | null;
}

export const ObservationService = {
  async findByProtocol(protocolId: number) {
    return repo().find({
      where: { id_protocol: protocolId },
      order: { date_observation: "DESC" },
    });
  },

  async create(protocolId: number, userId: number, dto: CreateObservationDto) {
    const observation = repo().create({
      id_protocol: protocolId,
      user_id: userId,
      text_observation: dto.text_observation ?? null,
    });
    const saved = await repo().save(observation);
    await AuditLogService.logCreate("ObservationProtocol", saved.id, userId, saved);
    return saved;
  },

  async delete(id: number, userId: number) {
    const observation = await repo().findOneBy({ id });
    if (!observation) throw new AppError("Observação não encontrada.", 404);
    const snapshot = { ...observation };
    await repo().remove(observation);
    await AuditLogService.logDelete("ObservationProtocol", id, userId, snapshot);
  },
};
