import { lazy, Suspense } from "react";
import Gallery from "./Gallery";
import ComparePage from "./ComparePage";
import ContactSheetPage from "./ContactSheetPage";
import FontProbePage from "./FontProbePage";
import Experiments from "./Experiments";

const BeforeAfterPage = lazy(() => import("./BeforeAfterPage"));

export default function App() {
  const url = new URL(window.location.href);
  const route = ({ "/dev/plate-compare": "/compare", "/dev/plate-compare/all-states": "/contact-sheet", "/dev/plate-compare/font-probe": "/font-probe" } as Record<string, string>)[url.pathname] ?? url.pathname;
  const state = url.searchParams.get("state") ?? undefined;
  const plate = url.searchParams.get("plate")?.slice(0, 20);
  return <>
    <nav className="flex flex-wrap gap-x-5 gap-y-2 bg-white px-4 py-4 text-sm sm:px-8" aria-label="Workshop">
      <span className="font-semibold">Platekit / workshop</span>
      <a href="/">Gallery</a>
      <a href="/compare">Compare plates</a>
      <a href={`/before-after${url.search}`} aria-current={route === "/before-after" ? "page" : undefined}
        className="aria-[current=page]:font-semibold aria-[current=page]:underline underline-offset-4">Before &amp; after</a>
      <a href={`/experiments?state=${encodeURIComponent(state ?? "GA")}`}>Experiments</a>
      <a href="/contact-sheet">Contact sheet</a>
      <a href="/font-probe">Font probe</a>
    </nav>
    {route !== "/before-after" && <p className="px-8 pt-3 text-xs text-zinc-500">Preview lettering uses Platekit’s bundled fonts. Import <code>platekit/fonts.css</code> in your app to reproduce it.</p>}
    {route === "/" ? <Gallery initialPlate={plate} />
      : route === "/compare" ? <ComparePage state={state} plate={plate} />
      : route === "/before-after" ? <Suspense fallback={<p className="p-8" role="status">Loading release plates…</p>}>
        <BeforeAfterPage state={state} plate={plate} slider={url.searchParams.get("view") === "slider"} blank={url.searchParams.get("blank") === "1"} />
      </Suspense>
      : route === "/experiments" ? <Experiments state={state?.toUpperCase() ?? "GA"} session={url.searchParams.get("session")} />
      : route === "/contact-sheet" ? <ContactSheetPage />
      : route === "/font-probe" ? <FontProbePage />
      : <main className="p-8"><h1>Page not found</h1><a href="/">Return to gallery</a></main>}
  </>;
}
