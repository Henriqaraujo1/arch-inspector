import { Logger } from "./utils/logger";
import { ProjectService } from "./services/projectService";
import { JsonReport } from "./reports/json";

async function main() {

  const root = process.argv[2];

  if (!root) {

    Logger.error("Informe o caminho do projeto.");

    return;

  }

  Logger.info("====================================");
  Logger.info("🏗️  ArchLens");
  Logger.info("====================================\n");

  const service = new ProjectService();

  const report = new JsonReport();

  const project = await service.load(root);

  Logger.success(`Projeto: ${project.name}`);

  Logger.success(`Arquivos: ${project.files.length}`);

  await report.generate(project);

  Logger.success("\nRelatório JSON gerado com sucesso.");

}

main();