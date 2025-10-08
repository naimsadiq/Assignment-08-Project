import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../Pages/Home";
import Apps from "../Pages/Apps";
import Installation from "../Pages/Installation";
import AppDetails from "../Pages/AppDetails";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        loader: () => fetch("/appsData.json").then((res) => res.json()),
        Component: Home,
      },
      {
        path: "/apps",
        loader: () => fetch("/appsData.json").then((res) => res.json()),
        Component: Apps,
      },
      {
        path: "/apps-details/:id",
        loader: () => fetch("/appsData.json").then((res) => res.json()),
        Component: AppDetails,
      },
      {
        path: "/installation",
        Component: Installation,
      },
    ],
  },
]);

export default router;
