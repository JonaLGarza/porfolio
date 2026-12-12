import { AlertTriangle } from "lucide-react";

/** Shown when a route throws. Plain links keep it working even if the router itself failed. */
function FallbackMessage({
  title = "Something went wrong",
  message = "This page hit an unexpected error. Reload it, or go back to the home page.",
}: { title?: string; message?: string }) {
  return (
    <section role="alert" className="mx-auto w-full max-w-3xl px-5 py-20 sm:px-8">
      <AlertTriangle className="size-8 text-destructive" aria-hidden />
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{message}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="inline-flex h-11 items-center rounded-lg bg-primary px-4 font-semibold text-primary-foreground hover:bg-primary/90"
        >
          Reload page
        </button>
        <a href="/porfolio/" className="inline-flex h-11 items-center rounded-lg border border-input px-4 font-semibold hover:bg-secondary">
          Go to home page
        </a>
        <a
          href="https://github.com/JonaLGarza/porfolio/issues"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center px-2 font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          Report the issue
        </a>
      </div>
    </section>
  );
}

export default FallbackMessage;
