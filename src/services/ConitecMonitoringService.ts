import { AppDataSource } from "../config/data-source";
import { ConitecMonitoring } from "../entities/ConitecMonitoring";
import { ResponsibleArea } from "../entities/enums";
import { AppError } from "../errors/AppError";
import { AuditLogService } from "./AuditLogService";
import { EditLockService } from "./EditLockService";

const repo = () => AppDataSource.getRepository(ConitecMonitoring);

export interface CreateConitecMonitoringDto {
  tecnologia: string;
  portaria_incorporacao: string;
  relatorio_recomendacao?: string | null;
  data_incorporacao?: Date | null;
  limite_disponibilizacao?: Date | null;
  data_disponibilizacao?: Date | null;
  status?: string | null;
  portaria_disponibilizacao?: string | null;
  codigo_procedimento: string;
  area_responsavel: ResponsibleArea;
  sei: string;
}

export type UpdateConitecMonitoringDto = Partial<CreateConitecMonitoringDto>;

export interface ConitecMonitoringFilters {
  area_responsavel?: ResponsibleArea;
  search?: string;
  page?: number;
  limit?: number;
}

export const ConitecMonitoringService = {
  async findAll(filters?: ConitecMonitoringFilters) {
    const page  = filters?.page  ?? 1;
    const limit = filters?.limit ?? 10;

    const qb = repo()
      .createQueryBuilder("cm")
      .leftJoinAndSelect("cm.observations", "obs")
      .orderBy("cm.created_at", "DESC")
      .skip((page - 1) * limit)
      .take(limit);

    if (filters?.area_responsavel) {
      qb.andWhere("cm.area_responsavel = :area", { area: filters.area_responsavel });
    }

    if (filters?.search) {
      qb.andWhere(
        "(cm.tecnologia ILIKE :search OR cm.sei ILIKE :search OR cm.codigo_procedimento ILIKE :search)",
        { search: `%${filters.search}%` }
      );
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
    const record = await repo().findOne({
      where: { id },
      relations: ["observations"],
    });
    if (!record) throw new AppError("Registro de monitoramento não encontrado.", 404);
    return record;
  },

  async create(dto: CreateConitecMonitoringDto, userId: number) {
    const record = repo().create({ ...dto, updated_by: userId });
    const saved = await repo().save(record);
    await AuditLogService.logCreate("ConitecMonitoring", saved.id, userId, saved);
    return saved;
  },

  async update(id: number, dto: UpdateConitecMonitoringDto, userId: number) {
    await EditLockService.assertCanEdit("ConitecMonitoring", id, userId);

    const record = await repo().findOneBy({ id });
    if (!record) throw new AppError("Registro de monitoramento não encontrado.", 404);

    const oldValues = { ...record };
    Object.assign(record, dto, { updated_by: userId });
    const saved = await repo().save(record);
    await AuditLogService.logUpdate("ConitecMonitoring", id, userId, oldValues, saved);
    return saved;
  },

  async delete(id: number, userId: number) {
    const record = await repo().findOneBy({ id });
    if (!record) throw new AppError("Registro de monitoramento não encontrado.", 404);
    const snapshot = { ...record };
    await repo().remove(record);
    await AuditLogService.logDelete("ConitecMonitoring", id, userId, snapshot);
  },
};
