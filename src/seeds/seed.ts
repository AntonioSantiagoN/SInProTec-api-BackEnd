import "dotenv/config";
import "reflect-metadata";
import { AppDataSource } from "../config/data-source";
import { seedUsers } from "./users.seed";
import { seedDemandSubjects } from "./demandSubjects.seed";
import { seedProtocols } from "./protocols.seed";
import { seedObservations } from "./observations.seed";

async function seed() {
  await AppDataSource.initialize();
  console.log("Banco conectado. Iniciando seed...\n");

  await seedUsers(AppDataSource);
  const subjects = await seedDemandSubjects(AppDataSource);
  const protocols = await seedProtocols(AppDataSource, subjects);
  await seedObservations(AppDataSource, protocols);

  console.log("\nSeed concluído com sucesso!\n");
  console.log("Credenciais de acesso:");
  console.log("  admin@sinprotec.gov.br        / admin123   (admin)");
  console.log("  colaborador@sinprotec.gov.br  / colab123   (colaborador)");
  console.log("  leitor@sinprotec.gov.br       / leitor123  (leitor)");

  await AppDataSource.destroy();
}

seed().catch((err) => {
  console.error("Erro no seed:", err);
  process.exit(1);
});
