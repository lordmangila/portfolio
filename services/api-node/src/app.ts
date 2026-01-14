import Fastify from "fastify";
import { errorHandler } from "./errors";
import { corsPlugin } from "./plugins/cors";
import { apiRoutes } from "./routes/api";
import { isDevelopment, loadConfig } from "./config";

export async function buildApp() {
  const config = loadConfig();

  const app = Fastify({
    logger: {
      level: config.logLevel,
      transport: isDevelopment(config)
        ? {
            target: "pino-pretty",
            options: {
              translateTime: "HH:MM:ss Z",
              ignore: "pid,hostname",
            },
          }
        : undefined,
    },
  });

  // Register error handler
  app.setErrorHandler(errorHandler);

  // Register plugins
  await app.register(corsPlugin);
  await app.register(apiRoutes);

  return app;
}
