import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../Pages/Home";
import Apps from "../Pages/Apps";
import Installation from "../Pages/Installation";
import AppDetails from "../Pages/AppDetails";
import PageNotFound from "../Components/PageNotFound";
import AppNotFound from "../Components/AppNotFound";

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
        // errorElement: <AppNotFound />,
      },
      {
        path: "/installation",
        Component: Installation,
      },
      {
        path: "/*",
        Component: PageNotFound,
      },
    ],
  },
]);

export default router;
