import { Suspense } from "react";
import { Outlet } from "react-router-dom";

/** Reserves the viewport while a route chunk loads, so the footer never jumps (CLS). */
export const LazyWrapper = () => (
  <Suspense fallback={<div className="min-h-[100svh]" aria-busy="true" />}>
    <Outlet />
  </Suspense>
);
