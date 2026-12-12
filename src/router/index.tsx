import { createBrowserRouter } from "react-router-dom";
import { lazy } from "react";
import MainLayout from "../layout/MainLayout";
import { LazyWrapper } from "../components/atoms/LazyWrapper/LazyWrapper";

import HomePage from "../pages/Home";
const ProjectsPage = lazy(() => import("../pages/Projects"));
const ContactPage = lazy(() => import("../pages/Contact"));
const Web3LabPage = lazy(() => import("../pages/Web3Lab"));
const NotFoundPage = lazy(() => import("../pages/NotFound"));
const FallbackMessage = lazy(() => import("../components/molecules/FallBackMessage/FallBackMessage"));

export const router = createBrowserRouter([
  {
    path: "/porfolio",
    element: <MainLayout />,
    errorElement: <FallbackMessage />,
    children: [
      {
        element: <LazyWrapper />,
        errorElement: <FallbackMessage />,
        children: [
          { index: true, element: <HomePage /> },
          { path: "projects", element: <ProjectsPage /> },
          { path: "lab", element: <Web3LabPage /> },
          { path: "contact", element: <ContactPage /> },
          { path: "*", element: <NotFoundPage /> },
        ],
      },
    ],
  },
]);
