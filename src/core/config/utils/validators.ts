import { EnvError, makeValidator } from "envalid";

export const mongoUri = makeValidator<string>((input) => {
    if (!/^mongodb(\+srv)?:\/\//.test(input)) {
        throw new EnvError("must start with mongodb:// or mongodb+srv://");
    }
    return input;
});

export const commaList = makeValidator<string[]>((input) =>
    input
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
);