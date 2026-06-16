import bcrypt from "bcryptjs";
import { DataSource } from "typeorm";
import { User } from "../entities/User";
import { UserRole } from "../entities/enums";

export async function seedUsers(dataSource: DataSource): Promise<User[]> {
  const repo = dataSource.getRepository(User);

  const users = await repo.save([
    repo.create({
      name: "Administrador",
      surname: "do Sistema",
      email: "admin@sinprotec.gov.br",
      password_hash: await bcrypt.hash("admin123", 12),
      role: UserRole.ADMIN,
    }),
    repo.create({
      name: "Colaborador",
      surname: "Exemplo",
      email: "colaborador@sinprotec.gov.br",
      password_hash: await bcrypt.hash("colab123", 12),
      role: UserRole.COLABORADOR,
    }),
    repo.create({
      name: "Leitor",
      surname: "Exemplo",
      email: "leitor@sinprotec.gov.br",
      password_hash: await bcrypt.hash("leitor123", 12),
      role: UserRole.LEITOR,
    }),
  ]);

  console.log(`✔ ${users.length} usuários criados`);
  return users;
}
