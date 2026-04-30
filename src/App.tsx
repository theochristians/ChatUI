import { RouterProvider } from "@tanstack/react-router";
import { router } from "./routes/application";

function App() {
  return <RouterProvider router={router} />;
}

export default App