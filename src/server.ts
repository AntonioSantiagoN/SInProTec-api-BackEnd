import "dotenv/config";
import { app } from "./app";
import { AppDataSource } from "./config/data-source";
import { logger } from "./config/logger";

const PORT = process.env.PORT || 3333;

AppDataSource.initialize()
  .then(() => {
    logger.info("Banco de dados conectado.");
    app.listen(PORT, () => {
      logger.info(`Servidor rodando em http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    logger.error("Erro ao conectar ao banco de dados.", { error: err });
    process.exit(1);
  });
