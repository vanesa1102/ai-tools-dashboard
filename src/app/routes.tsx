import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { Dashboard } from "./pages/Dashboard";
import { HerramientasIA } from "./pages/HerramientasIA";
import { Analisis } from "./pages/Analisis";
import { Reportes } from "./pages/Reportes";
import { Usuarios } from "./pages/Usuarios";
import { Configuracion } from "./pages/Configuracion";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Dashboard },
      { path: "herramientas", Component: HerramientasIA },
      { path: "analisis", Component: Analisis },
      { path: "reportes", Component: Reportes },
      { path: "usuarios", Component: Usuarios },
      { path: "configuracion", Component: Configuracion },
    ],
  },
]);
