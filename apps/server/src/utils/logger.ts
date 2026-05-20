import pino from "pino";

const isDevelopment = process.env.NODE_ENV === "development";

export const logger = pino({
  level: isDevelopment ? "debug" : "info",
  transport: {
    targets: [
      {
        target: "pino-pretty",
        // target: isDevelopment ? "pino-pretty" : "pino/file",
        options: isDevelopment
          ? {
              colorize: true,
              translateTime: "SYS:standard",
              ignore: "pid,hostname",
            }
          : {},
      },
      // {
      //   target: "pino/file",
      //   options: {
      //     destination: "./logs/app.log",
      //     mkdir: true,
      //   },
      // },
    ],
  },
});

export default logger;
