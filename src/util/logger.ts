import winston from "winston";
import config from "../config/index";
const logsDirectory = "./logs";
const {logsDir,isDev} = config;





const logFileFormat = winston.format.combine(
  winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
  winston.format.errors({ stack: true }),
  winston.format.splat(),
  winston.format.json()
);

const logConsoleFormat = winston.format.combine(
  winston.format.colorize(),
  winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
  winston.format.errors({ stack: true }),
  winston.format.printf(({ timestamp, level, message, stack }) => {
    return `${timestamp} ${level}: ${stack || message}`;
  })
);

const logger = winston.createLogger({
  level: "info",
  format: logFileFormat,
  transports: [
    new winston.transports.Console({
      format: logConsoleFormat,
    }),
    new winston.transports.File({
      filename: "logs/error.log",
      level: "error",
    }),
    new winston.transports.File({
      filename: "logs/all.log",
    }),
  ],
  exceptionHandlers: [
    new winston.transports.File({
      filename: "logs/exceptions.log",dirname: logsDirectory
    }),
  ],
});
if(isDev){
    logger.add(new winston.transports.Console({
        format: logConsoleFormat,
    }));
    logger.level="debug";

}

export default logger;