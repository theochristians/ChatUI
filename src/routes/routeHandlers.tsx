import type { FC } from "react";
import { Outlet } from "@tanstack/react-router";

export const RootLayout: FC = () => {
  return (
    <div className="min-h-screen">
      <Outlet />
    </div>
  );
};
