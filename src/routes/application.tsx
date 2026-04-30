import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routes";

// Router with English paths: /, /about, /experience, /projects, /contact
export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
