import { DataSource } from "typeorm";
import { Protocol } from "../entities/Protocol";
import { DemandSubject } from "../entities/DemandSubject";
import { ProtocolStatus, YesNo } from "../entities/enums";

export async function seedProtocols(
  dataSource: DataSource,
  subjects: DemandSubject[]
): Promise<Protocol[]> {
  const repo = dataSource.getRepository(Protocol);

  const protocols = await repo.save([
    repo.create({
      nup: "25000.001234/2024",
      is_new: YesNo.SIM,
      id_demand_subject: subjects[0].id, // Asma
      technology: "Omalizumabe",
      technical_area_return: YesNo.NAO,
      cgitec_review: YesNo.NAO,
      status: ProtocolStatus.AGUARDANDO_AREA_TECNICA,
    }),
    repo.create({
      nup: "25000.005678/2024",
      is_new: YesNo.NAO,
      recommendation_report: "RELATÓRIO Nº 001/2024",
      id_demand_subject: subjects[1].id, // Oncologia
      technology: "Pembrolizumabe",
      technical_area_return: YesNo.SIM,
      cgitec_review: YesNo.NAO,
      status: ProtocolStatus.AREA_TECNICA_RETORNOU,
    }),
    repo.create({
      nup: "25000.009012/2024",
      is_new: YesNo.SIM,
      id_demand_subject: subjects[2].id, // Diabetes
      technology: "Semaglutida",
      technical_area_return: YesNo.SIM,
      cgitec_review: YesNo.SIM,
      status: ProtocolStatus.FINALIZADO,
    }),
    repo.create({
      nup: "25000.003456/2023",
      is_new: YesNo.NAO,
      id_demand_subject: subjects[3].id, // Glaucoma
      technology: "Bimatoprosta",
      technical_area_return: YesNo.NAO,
      cgitec_review: YesNo.NAO,
      status: ProtocolStatus.SOBRESTADO,
    }),
    repo.create({
      nup: "25000.007890/2024",
      is_new: YesNo.SIM,
      id_demand_subject: subjects[4].id, // Hipertensão
      technology: "Sacubitril/Valsartana",
      technical_area_return: YesNo.SIM,
      cgitec_review: YesNo.NAO,
      status: ProtocolStatus.AGUARDANDO_AREA_TECNICA,
    }),
  ]);

  console.log(`✔ ${protocols.length} protocolos criados`);
  return protocols;
}
