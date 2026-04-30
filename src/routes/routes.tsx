import { RootRoute, Route } from "@tanstack/react-router";
import { RootLayout } from "./routeHandlers";
import Chat from "../pages/Chat";

export const rootRoute = new RootRoute({
  component: RootLayout,
});

const homeRoute = new Route({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Chat,
})

const chatRoute = new Route({
  getParentRoute: () => rootRoute,
  path: "chat",
  component: Chat,
});

export const routeTree = rootRoute.addChildren([
  homeRoute,
  chatRoute,
]);
