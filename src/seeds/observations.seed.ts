import { DataSource } from "typeorm";
import { ObservationProtocol } from "../entities/ObservationProtocol";
import { Protocol } from "../entities/Protocol";

export async function seedObservations(
  dataSource: DataSource,
  protocols: Protocol[]
): Promise<void> {
  const repo = dataSource.getRepository(ObservationProtocol);

  const observations = await repo.save([
    repo.create({
      id_protocol: protocols[0].id,
      text_observation: "Demanda recebida e encaminhada para área técnica em 15/01/2024.",
    }),
    repo.create({
      id_protocol: protocols[0].id,
      text_observation: "Aguardando parecer do Departamento de Assistência Farmacêutica.",
    }),
    repo.create({
      id_protocol: protocols[1].id,
      text_observation: "Área técnica retornou com recomendação favorável condicionada.",
    }),
    repo.create({
      id_protocol: protocols[1].id,
      text_observation: "Revisão da CGITEC agendada para 20/03/2024.",
    }),
    repo.create({
      id_protocol: protocols[2].id,
      text_observation: "Protocolo finalizado e publicado no Diário Oficial em 05/04/2024.",
    }),
    repo.create({
      id_protocol: protocols[3].id,
      text_observation: "Processo sobrestado por decisão judicial — aguardando desfecho.",
    }),
    repo.create({
      id_protocol: protocols[4].id,
      text_observation: "Nova demanda registrada. Análise de custo-efetividade em andamento.",
    }),
  ]);

  console.log(`✔ ${observations.length} observações criadas`);
}
