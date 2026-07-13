export class AuthMiddleware {
    static async authenticate() {
        const tokenVersion =
            Number(localStorage.getItem("tokenVersion")) || 0;

        const response = await fetch("/login/auth", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ tokenVersion }),
        });

        return response.json();
    }
}