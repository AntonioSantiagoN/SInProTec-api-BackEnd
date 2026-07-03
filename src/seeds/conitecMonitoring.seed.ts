import { DataSource } from "typeorm";
import { ConitecMonitoring } from "../entities/ConitecMonitoring";
import { ResponsibleArea } from "../entities/enums";

export async function seedConitecMonitoring(dataSource: DataSource): Promise<ConitecMonitoring[]> {
  const repo = dataSource.getRepository(ConitecMonitoring);

  const records = await repo.save([
    repo.create({
      tecnologia: "Trastuzumabe Entansina",
      portaria_incorporacao: "PORT-SCTIE/MS Nº 45/2024",
      relatorio_recomendacao: "REL-REC-112/2024",
      data_incorporacao: new Date("2024-03-15"),
      limite_disponibilizacao: new Date("2024-09-11"),
      data_disponibilizacao: new Date("2024-08-20"),
      status: "disponibilizado",
      portaria_disponibilizacao: "PORT-DISP-078/2024",
      codigo_procedimento: "0604030250",
      area_responsavel: ResponsibleArea.CGCAN,
      sei: "25000.112345/2024-01",
    }),
    repo.create({
      tecnologia: "Pembrolizumabe",
      portaria_incorporacao: "PORT-SCTIE/MS Nº 62/2024",
      relatorio_recomendacao: "REL-REC-130/2024",
      data_incorporacao: new Date("2024-05-10"),
      limite_disponibilizacao: new Date("2024-11-06"),
      data_disponibilizacao: null,
      status: "ver com CGCAN",
      portaria_disponibilizacao: null,
      codigo_procedimento: "0604030285",
      area_responsavel: ResponsibleArea.CGCAN,
      sei: "25000.223456/2024-02",
    }),
    repo.create({
      tecnologia: "Omalizumabe",
      portaria_incorporacao: "PORT-SCTIE/MS Nº 18/2025",
      relatorio_recomendacao: "REL-REC-045/2025",
      data_incorporacao: new Date("2025-01-20"),
      limite_disponibilizacao: new Date("2025-07-19"),
      data_disponibilizacao: new Date("2025-06-10"),
      status: "disponibilizado",
      portaria_disponibilizacao: "PORT-DISP-032/2025",
      codigo_procedimento: "0604030310",
      area_responsavel: ResponsibleArea.CGAE,
      sei: "25000.334567/2025-03",
    }),
    repo.create({
      tecnologia: "Semaglutida 1mg",
      portaria_incorporacao: "PORT-SCTIE/MS Nº 33/2025",
      relatorio_recomendacao: "REL-REC-078/2025",
      data_incorporacao: new Date("2025-03-01"),
      limite_disponibilizacao: new Date("2025-08-28"),
      data_disponibilizacao: null,
      status: "ver com DAHUD",
      portaria_disponibilizacao: null,
      codigo_procedimento: "0604030345",
      area_responsavel: ResponsibleArea.DAHUD,
      sei: "25000.445678/2025-04",
    }),
    repo.create({
      tecnologia: "Sacubitril/Valsartana",
      portaria_incorporacao: "PORT-SCTIE/MS Nº 51/2025",
      relatorio_recomendacao: "REL-REC-099/2025",
      data_incorporacao: new Date("2025-04-15"),
      limite_disponibilizacao: new Date("2025-10-12"),
      data_disponibilizacao: null,
      status: "ver com CGSH",
      portaria_disponibilizacao: null,
      codigo_procedimento: "0604030378",
      area_responsavel: ResponsibleArea.CGSH,
      sei: "25000.556789/2025-05",
    }),
  ]);

  console.log(`✔ ${records.length} registros de monitoramento Conitec criados`);
  return records;
}
