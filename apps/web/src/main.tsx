import ReactDOM from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { getRouter } from "./router";
import { setApiBaseUrl } from "@repo/api";
import { AppProviders } from "./providers";

import "./styles.css";

export const routerTree = getRouter();

const rootElement = document.getElementById("app")!;

setApiBaseUrl(import.meta.env.VITE_BASE_URL);

if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <AppProviders>
      <RouterProvider router={routerTree} />
    </AppProviders>,
  );
}
