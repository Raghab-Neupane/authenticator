export class AuthSchema {
    static validate(tokenVersion: unknown): tokenVersion is number {
        return (
            typeof tokenVersion === "number" &&
            tokenVersion >= 0
        );
    }
}