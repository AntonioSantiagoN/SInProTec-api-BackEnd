import { DataSource } from "typeorm";
import { DemandSubject } from "../entities/DemandSubject";

export async function seedDemandSubjects(dataSource: DataSource): Promise<DemandSubject[]> {
  const repo = dataSource.getRepository(DemandSubject);

  const subjects = await repo.save([
    repo.create({ name: "Asma" }),
    repo.create({ name: "Oncologia" }),
    repo.create({ name: "Diabetes" }),
    repo.create({ name: "Glaucoma" }),
    repo.create({ name: "Hipertensão Arterial" }),
  ]);

  console.log(`✔ ${subjects.length} assuntos de demanda criados`);
  return subjects;
}
