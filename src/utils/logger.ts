import winston from 'winston';

const { combine, timestamp, errors, colorize, printf, json } = winston.format;

const consoleFormat = combine(
  colorize({ all: true }),
  timestamp(),
  errors({ stack: true }),
  printf(({ level, message, timestamp: logTime, stack }) => {
    if (stack) {
      return `[${logTime}] ${level}: ${message}\n${stack}`;
    }
    return `[${logTime}] ${level}: ${message}`;
  }),
);

const logger = winston.createLogger({
  level: process.env['LOG_LEVEL'] ?? 'info',
  format: combine(timestamp(), errors({ stack: true }), json()),
  defaultMeta: { service: 'openjobs-api' },
  transports: [
    new winston.transports.Console({
      format: consoleFormat,
    }),
  ],
});

export default logger;
