import { Masthead } from "../../site/Brand";
import icon from "../../site/public/favicon.svg?url";
import { lazy, Suspense } from "react";
import HistoryPage from "./HistoryPage";
import ContactSheetPage from "./ContactSheetPage";
import FontProbePage from "./FontProbePage";
import Experiments from "./Experiments";

const BeforeAfterPage = lazy(() => import("./BeforeAfterPage"));
const ComparePage = lazy(() => import("./ComparePage"));
const Gallery = lazy(() => import("./Gallery"));

export default function App() {
  const url = new URL(window.location.href);
  const route = ({ "/dev/plate-compare": "/compare", "/dev/plate-compare/all-states": "/contact-sheet", "/dev/plate-compare/font-probe": "/font-probe" } as Record<string, string>)[url.pathname] ?? url.pathname;
  const state = url.searchParams.get("state") ?? undefined;
  const plate = url.searchParams.get("plate")?.slice(0, 20);
  const links = [
    ["/", "Gallery"],
    ["/compare", "Compare plates"],
    ["/before-after" + url.search, "Before & after"],
    ["/history" + url.search, "History"],
    ["/experiments?state=" + encodeURIComponent(state ?? "GA"), "Experiments"],
    ["/contact-sheet", "Contact sheet"],
    ["/font-probe", "Font probe"],
  ];
  return <>
    <link rel="icon" href={icon} />
    <Masthead home="/" icon={icon} workshop>
      {links.map(([href, label]) => <a key={href} href={href}
        aria-current={route === href.split("?")[0] ? "page" : undefined}>{label}</a>)}
    </Masthead>
    {route !== "/before-after" && route !== "/history" && <p className="font-notice">Preview lettering uses Platekit’s bundled fonts. Import <code>platekit/fonts.css</code> in your app to reproduce it.</p>}
    {route === "/" ? <Suspense fallback={<p className="p-8" role="status">Loading gallery…</p>}>
      <Gallery initialPlate={plate} />
    </Suspense>
      : route === "/history" ? <HistoryPage state={state} plate={plate} />
      : route === "/compare" ? <Suspense fallback={<p className="p-8" role="status">Loading comparisons…</p>}>
        <ComparePage state={state} plate={plate} showAll={url.searchParams.get("view") === "all"} />
      </Suspense>
      : route === "/before-after" ? <Suspense fallback={<p className="p-8" role="status">Loading release plates…</p>}>
        <BeforeAfterPage state={state} plate={plate} slider={url.searchParams.get("view") === "slider"} blank={url.searchParams.get("blank") === "1"} />
      </Suspense>
      : route === "/experiments" ? <Experiments state={state?.toUpperCase() ?? "GA"} session={url.searchParams.get("session")} />
      : route === "/contact-sheet" ? <ContactSheetPage />
      : route === "/font-probe" ? <FontProbePage />
      : <main className="p-8"><h1>Page not found</h1><a href="/">Return to gallery</a></main>}
  </>;
}
