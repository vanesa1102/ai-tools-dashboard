import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { Dashboard } from "./pages/Dashboard";
import { Resumen } from "./pages/Resumen";
import { Configuracion } from "./pages/Configuracion";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Resumen },
      { path: "dashboard", Component: Dashboard },
      { path: "configuracion", Component: Configuracion },
    ],
  },
]);
