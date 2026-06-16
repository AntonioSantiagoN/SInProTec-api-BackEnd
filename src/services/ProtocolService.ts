import { AppDataSource } from "../config/data-source";
import { Protocol } from "../entities/Protocol";
import { ProtocolStatus, YesNo } from "../entities/enums";
import { AppError } from "../errors/AppError";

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

  async create(dto: CreateProtocolDto) {
    const existing = await repo().findOneBy({ nup: dto.nup });
    if (existing) throw new AppError("Já existe um protocolo com este NUP.", 409);

    const protocol = repo().create(dto);
    return repo().save(protocol);
  },

  async update(id: number, dto: UpdateProtocolDto) {
    const protocol = await repo().findOneBy({ id });
    if (!protocol) throw new AppError("Protocolo não encontrado.", 404);

    if (dto.nup && dto.nup !== protocol.nup) {
      const existing = await repo().findOneBy({ nup: dto.nup });
      if (existing) throw new AppError("Já existe um protocolo com este NUP.", 409);
    }

    Object.assign(protocol, dto);
    return repo().save(protocol);
  },

  async delete(id: number) {
    const protocol = await repo().findOneBy({ id });
    if (!protocol) throw new AppError("Protocolo não encontrado.", 404);
    await repo().remove(protocol);
  },
};
