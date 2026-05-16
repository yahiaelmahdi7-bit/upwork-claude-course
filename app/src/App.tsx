import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { SiteHeader, SiteFooter } from "./components/SiteChrome";
import { Home } from "./pages/Home";

const Module = lazy(() => import("./pages/Module").then((m) => ({ default: m.Module })));
const Lesson = lazy(() => import("./pages/Lesson").then((m) => ({ default: m.Lesson })));
const Watch = lazy(() => import("./pages/Watch").then((m) => ({ default: m.Watch })));
const FlashcardsPage = lazy(() =>
  import("./pages/FlashcardsPage").then((m) => ({ default: m.FlashcardsPage }))
);
const Examples = lazy(() => import("./pages/Examples").then((m) => ({ default: m.Examples })));
const ModulesIndex = lazy(() =>
  import("./pages/ModulesIndex").then((m) => ({ default: m.ModulesIndex }))
);
const NotFound = lazy(() => import("./pages/NotFound").then((m) => ({ default: m.NotFound })));
const Progress = lazy(() => import("./pages/Progress").then((m) => ({ default: m.Progress })));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

function PageFallback() {
  return (
    <div className="mx-auto max-w-3xl px-5 md:px-8 py-16">
      <div className="h-8 w-2/3 rounded-md bg-[var(--surface-2)] animate-pulse mb-4" />
      <div className="h-4 w-1/2 rounded bg-[var(--surface)] animate-pulse mb-10" />
      <div className="space-y-3">
        <div className="h-4 rounded bg-[var(--surface)] animate-pulse" />
        <div className="h-4 rounded bg-[var(--surface)] animate-pulse" />
        <div className="h-4 w-5/6 rounded bg-[var(--surface)] animate-pulse" />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:outline-none"
        style={{
          background: "var(--primary)",
          color: "var(--primary-foreground)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
        }}
      >
        Skip to content
      </a>
      <ScrollToTop />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/modules" element={<ModulesIndex />} />
            <Route path="/module/:id" element={<Module />} />
            <Route path="/lesson/:slug" element={<Lesson />} />
            <Route path="/watch/:slug" element={<Watch />} />
            <Route path="/flashcards" element={<FlashcardsPage />} />
            <Route path="/flashcards/:deckId" element={<FlashcardsPage />} />
            <Route path="/examples" element={<Examples />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
