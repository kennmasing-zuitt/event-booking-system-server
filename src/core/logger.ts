import winston from "winston";

const { combine, timestamp, errors, json, colorize, printf } = winston.format;

const devFormat = combine(
    colorize(),
    timestamp({ format: "HH:mm:ss" }),
    errors({ stack: true }),
    printf(({ timestamp, level, message, stack, ...meta }) => {
        const extra = Object.keys(meta).length
            ? ` ${JSON.stringify(meta)}`
            : "";
        return `${timestamp} ${level}: ${message}${extra}${stack ? `\n${stack}` : ""}`;
    }),
);

export const logger = winston.createLogger({
    format: devFormat,
    transports: [new winston.transports.Console()],
});
