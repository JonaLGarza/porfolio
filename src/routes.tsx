import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import { LazyWrapper } from "./components/atoms/LazyWrapper/LazyWrapper";
import HomePage from "./pages/Home";

const ProjectsPage = lazy(() => import("./pages/Projects"));
const ContactPage = lazy(() => import("./pages/Contact"));
const Web3LabPage = lazy(() => import("./pages/Web3Lab"));
const NotFoundPage = lazy(() => import("./pages/NotFound"));
import FallbackMessage from "./components/molecules/FallBackMessage/FallBackMessage";

const pages: RouteObject[] = [
  { index: true, element: <HomePage /> },
  { path: "projects", element: <ProjectsPage /> },
  { path: "lab", element: <Web3LabPage /> },
  { path: "contact", element: <ContactPage /> },
  { path: "*", element: <NotFoundPage /> },
];

const tree = (path: string): RouteObject => ({
  path,
  element: <MainLayout />,
  errorElement: <FallbackMessage />,
  children: [{ element: <LazyWrapper />, errorElement: <FallbackMessage />, children: pages }],
});

/** Shared by the browser router and the build-time prerenderer. Spanish lives under /porfolio/es. */
export const routes: RouteObject[] = [tree("/porfolio/es"), tree("/porfolio")];
