import { app } from "./app";
import { connectDB } from "./config/database";
import { env } from "./config/env";

const start = async (): Promise<void> => {
  await connectDB();
  app.listen(env.port, () => console.log(`Servidor en http://localhost:${env.port}`));
};

start().catch((error) => {
  console.error("Error al iniciar:", error);
  process.exit(1);
});
