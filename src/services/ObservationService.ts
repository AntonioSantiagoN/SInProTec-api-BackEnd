import { AppDataSource } from "../config/data-source";
import { ObservationProtocol } from "../entities/ObservationProtocol";
import { AppError } from "../errors/AppError";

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
    return repo().save(observation);
  },

  async delete(id: number) {
    const observation = await repo().findOneBy({ id });
    if (!observation) throw new AppError("Observação não encontrada.", 404);
    await repo().remove(observation);
  },
};
