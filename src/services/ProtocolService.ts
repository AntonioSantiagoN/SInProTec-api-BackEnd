import { AppDataSource } from "../config/data-source";
import { Protocol } from "../entities/Protocol";
import { ProtocolStatus, YesNo } from "../entities/enums";
import { AppError } from "../errors/AppError";
import { AuditLogService } from "./AuditLogService";
import { EditLockService } from "./EditLockService";

const repo = () => AppDataSource.getRepository(Protocol);

export interface CreateProtocolDto {
  nup: string;
  is_new: YesNo;
  recommendation_report?: string | null;
  id_demand_subject: number;
  technology?: string | null;
  technical_area_return: YesNo;
  cgitec_review: YesNo;
  status: ProtocolStatus;
}

export type UpdateProtocolDto = Partial<CreateProtocolDto>;

export interface ProtocolFilters {
  status?: ProtocolStatus;
  search?: string;
  page?: number;
  limit?: number;
}

export const ProtocolService = {
  async findAll(filters?: ProtocolFilters) {
    const page  = filters?.page  ?? 1;
    const limit = filters?.limit ?? 10;

    const qb = repo()
      .createQueryBuilder("p")
      .leftJoinAndSelect("p.demandSubject", "ds")
      .leftJoinAndSelect("p.observations", "obs")
      .orderBy("p.created_at", "DESC")
      .skip((page - 1) * limit)
      .take(limit);

    if (filters?.status) {
      qb.andWhere("p.status = :status", { status: filters.status });
    }

    if (filters?.search) {
      qb.andWhere("(p.nup ILIKE :search OR p.technology ILIKE :search)", {
        search: `%${filters.search}%`,
      });
    }

    const [data, total] = await qb.getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  },

  async findById(id: number) {
    const protocol = await repo().findOne({
      where: { id },
      relations: ["demandSubject", "observations"],
    });
    if (!protocol) throw new AppError("Protocolo não encontrado.", 404);
    return protocol;
  },

  async create(dto: CreateProtocolDto, userId: number) {
    const existing = await repo().findOneBy({ nup: dto.nup });
    if (existing) throw new AppError("Já existe um protocolo com este NUP.", 409);

    const protocol = repo().create({ ...dto, updated_by: userId });
    const saved = await repo().save(protocol);
    await AuditLogService.logCreate("Protocol", saved.id, userId, saved);
    return saved;
  },

  async update(id: number, dto: UpdateProtocolDto, userId: number) {
    await EditLockService.assertCanEdit("Protocol", id, userId);

    const protocol = await repo().findOneBy({ id });
    if (!protocol) throw new AppError("Protocolo não encontrado.", 404);

    if (dto.nup && dto.nup !== protocol.nup) {
      const existing = await repo().findOneBy({ nup: dto.nup });
      if (existing) throw new AppError("Já existe um protocolo com este NUP.", 409);
    }

    const oldValues = { ...protocol };
    Object.assign(protocol, dto, { updated_by: userId });
    const saved = await repo().save(protocol);
    await AuditLogService.logUpdate("Protocol", id, userId, oldValues, saved);
    return saved;
  },

  async delete(id: number, userId: number) {
    const protocol = await repo().findOneBy({ id });
    if (!protocol) throw new AppError("Protocolo não encontrado.", 404);
    const snapshot = { ...protocol };
    await repo().remove(protocol);
    await AuditLogService.logDelete("Protocol", id, userId, snapshot);
  },
};
