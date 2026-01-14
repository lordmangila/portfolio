export interface Config {
  port: number;
  host: string;
  environment: string;
  logLevel: string;
}

export function loadConfig(): Config {
  const port = parseInt(process.env.PORT || "4000", 10);

  if (isNaN(port) || port <= 0 || port > 65535) {
    throw new Error(`Invalid PORT: ${process.env.PORT}. Must be between 1 and 65535`);
  }

  return {
    port,
    host: process.env.HOST || "0.0.0.0",
    environment: process.env.ENVIRONMENT || "development",
    logLevel: process.env.LOG_LEVEL || "info",
  };
}

export function isProduction(config: Config): boolean {
  return config.environment === "production";
}

export function isDevelopment(config: Config): boolean {
  return config.environment === "development";
}
