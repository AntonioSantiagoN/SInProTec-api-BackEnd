import { DataSource } from "typeorm";
import { ObservationConitec } from "../entities/ObservationConitec";
import { ConitecMonitoring } from "../entities/ConitecMonitoring";

export async function seedObservationsConitec(
  dataSource: DataSource,
  monitorings: ConitecMonitoring[]
): Promise<void> {
  const repo = dataSource.getRepository(ObservationConitec);

  const observations = await repo.save([
    repo.create({
      id_conitec_monitoring: monitorings[0].id,
      text_observation: "Tecnologia incorporada e disponibilizada dentro do prazo. Procedimento já consta na tabela SUS.",
    }),
    repo.create({
      id_conitec_monitoring: monitorings[0].id,
      text_observation: "Portaria de disponibilização publicada no DOU em 20/08/2024.",
    }),
    repo.create({
      id_conitec_monitoring: monitorings[1].id,
      text_observation: "Aguardando definição de protocolo clínico pela CGCAN. Prazo se aproximando.",
    }),
    repo.create({
      id_conitec_monitoring: monitorings[1].id,
      text_observation: "Encaminhado ofício para CGCAN solicitando posicionamento urgente.",
    }),
    repo.create({
      id_conitec_monitoring: monitorings[2].id,
      text_observation: "Disponibilização concluída com 39 dias de antecedência ao limite.",
    }),
    repo.create({
      id_conitec_monitoring: monitorings[3].id,
      text_observation: "DAHUD informou que está em fase de análise de impacto orçamentário.",
    }),
    repo.create({
      id_conitec_monitoring: monitorings[4].id,
      text_observation: "CGSH solicitou prazo adicional para revisão do código de procedimento.",
    }),
  ]);

  console.log(`✔ ${observations.length} observações de monitoramento Conitec criadas`);
}
