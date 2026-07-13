// Idea to pass the fetch from the backend and when we reset the password then fetch passes into all the classes and will only be formulated if the class is passed!
//structure :- 1) schema 2) model 3) middlewear 4) index.ts
//public entry point for the all three services that are present

import { AuthMiddleware } from "./middleware";

export { AuthMiddleware };

export async function authenticate() {
    return await AuthMiddleware.authenticate();
}