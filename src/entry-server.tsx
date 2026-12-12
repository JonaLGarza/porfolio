import { StrictMode } from "react";
import { prerenderToNodeStream } from "react-dom/static";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router-dom";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { ThemeProvider } from "next-themes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ErrorBoundary } from "./components/organisms/ErrorBoundary/ErrorBoundary";
import i18n from "./lib/i18n";
import { langFromPath } from "./lib/locale";
import { routes } from "./routes";

/**
 * Build-time renderer (scripts/prerender.mjs). Mirrors main.tsx's provider tree
 * so the client can hydrate the HTML instead of replacing it.
 */
export async function render(url: string) {
  await i18n.changeLanguage(langFromPath(new URL(url).pathname));

  const handler = createStaticHandler(routes);
  const context = await handler.query(new Request(url));
  if (context instanceof Response) throw new Error(`Unexpected redirect for ${url}`);
  const router = createStaticRouter(handler.dataRoutes, context);

  const helmetContext: { helmet?: HelmetServerState } = {};
  const queryClient = new QueryClient();

  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <HelmetProvider context={helmetContext}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            <ErrorBoundary>
              <StaticRouterProvider router={router} context={context} hydrate={false} />
            </ErrorBoundary>
          </ThemeProvider>
        </HelmetProvider>
      </QueryClientProvider>
    </StrictMode>,
  );

  let html = "";
  for await (const chunk of prelude) html += chunk;
  return { html, helmet: helmetContext.helmet!, status: context.statusCode };
}
