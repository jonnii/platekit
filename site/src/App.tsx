import { PublicHeader } from "../Brand.tsx";
import Progress, { showcase } from "./Progress.tsx";
import { useState } from "react";
import { getPlateVariants, LicensePlate, PLATES, PLATE_STATES, type PlateState, type PlateVariant } from "../../src/index.ts";
import CodeBlock from "./CodeBlock.tsx";

const states = [...PLATE_STATES].sort((a, b) => PLATES[a].name.localeCompare(PLATES[b].name));
const links = [["progress", "Coverage"], ["get-started", "Installation"], ["playground", "Plate preview"], ["usage", "Usage"], ["props", "API reference"], ["fonts", "Fonts"], ["states", "All plates"]] as const;
const variables = [
  ["--font-plate-ny", "Condensed headings", "sans-serif"],
  ["--font-plate-script", "Script headings", "cursive"],
  ["--font-geist-sans", "Sans-serif lettering", "Arial, sans-serif"],
];

const designCount = states.reduce((total, state) => total + Math.max(1, getPlateVariants(state).length), 0);

function DesignPicker({ state, variant, onChange }: {
  state: PlateState;
  variant?: PlateVariant;
  onChange: (variant: PlateVariant) => void;
}) {
  const designs = getPlateVariants(state);
  if (!designs.length) return null;
  return <label>Design<select value={variant ?? designs[0].id} onChange={event => onChange(event.target.value as PlateVariant)}>
    {designs.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
  </select></label>;
}

// Fit the examples to the artwork until the visitor supplies their own registration.
function samplePlate(state: PlateState, variant?: PlateVariant) {
  if (state === "FL") return "ABC123";
  if (!variant || variant === getPlateVariants(state)[0]?.id) return "ABC1234";
  if (state === "UT") return variant === "skier" ? "A123BC" : "1234A";
  if (state === "MT" && variant !== "1989") return "123456A";
  if (state === "NM") return variant === "chile" ? "ABCD12" : "123ABC";
  if (state === "NY" || state === "NC" || state === "PA" || variant === "peach" || variant === "no-tree") return "ABC1234";
  return "ABC123";
}

function GalleryPlate({ code }: { code: PlateState }) {
  const [variant, setVariant] = useState<PlateVariant>();
  return <article>
    <div className="state-preview"><LicensePlate state={code} variant={variant} plate={samplePlate(code, variant)} /></div>
    <h3>{PLATES[code].name}<span>{code}</span></h3>
    <DesignPicker state={code} variant={variant} onChange={setVariant} />
  </article>;
}

export default function App() {
  const [state, setState] = useState<PlateState>("NY");
  const [variant, setVariant] = useState<PlateVariant>();
  const [registration, setPlate] = useState<string>();
  const plate = registration ?? samplePlate(state, variant);
  const [countyName, setCountyName] = useState("");
  const showCounty = state === "FL" && variant === "county";
  const [search, setSearch] = useState("");
  const [mountingHoles, setMountingHoles] = useState<false | "slots" | "round">(false);
  const [registrationStickerAreas, setRegistrationStickerAreas] = useState(false);
  const shown = states.filter((code) => `${code} ${PLATES[code].name}`.toLowerCase().includes(search.toLowerCase().trim()));
  const example = `<LicensePlate\n  state=${JSON.stringify(state)}${variant ? `\n  variant="${variant}"` : ""}${showCounty && countyName ? `\n  countyName=${JSON.stringify(countyName)}` : ""}\n  plate=${JSON.stringify(plate)}${mountingHoles ? `\n  mountingHoles="${mountingHoles}"` : ""}${registrationStickerAreas ? "\n  registrationStickerAreas" : ""}\n  style={{ width: 400 }}\n/>`;
  return <>
    <PublicHeader release={showcase} />

    <main className="page-width">
      <section className="page-heading" aria-labelledby="home-title">
        <div>
          <h1 id="home-title">License plates for React</h1>
          <p>SVG components for all 50 states and the District of Columbia.</p>
          <nav className="page-links" aria-label="Documentation shortcuts">
            <a href="#playground">Plate preview</a>
            <a href="#get-started">Installation</a>
            <a href="#props">API reference</a>
          </nav>
        </div>
        <figure className="sample">
          <LicensePlate state="NY" plate="ABC1234" />
          <figcaption>New York · Excelsior</figcaption>
        </figure>
      </section>
      <Progress designs={designCount} />
      <div className="docs-layout">
        <aside className="sidebar">
          <p className="eyebrow">Documentation</p>
          <nav aria-label="Documentation">{links.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
          <div className="sidebar-note">React 19 · ESM · TypeScript</div>
        </aside>
        <div className="manual">
        <section id="get-started" className="doc-section">
          <h2>Installation</h2>
          <p>Requires React 19 and Node.js 20 or later. The font stylesheet is optional.</p>
          <CodeBlock label="terminal">{`npm install platekit`}</CodeBlock>
          <CodeBlock>{`import { LicensePlate } from "platekit";\nimport "platekit/fonts.css";\n\nexport function Example() {\n  return (\n    <LicensePlate\n      state="NY"\n      plate="ABC1234"\n      style={{ width: 400 }}\n    />\n  );\n}`}</CodeBlock>
        </section>

        <section id="playground" className="doc-section">
          <h2>Plate preview</h2>
          <p>Select a state and enter a registration to generate the component code.</p>
          <div className="playground">
            <div className="playground-controls">
              <label>State<select value={state} onChange={(event) => { setState(event.target.value as PlateState); setVariant(undefined); }}>{states.map((code) => <option key={code} value={code}>{PLATES[code].name}</option>)}</select></label>
              <label>Registration<input value={plate} onChange={(event) => setPlate(event.target.value)} maxLength={20} spellCheck={false} /></label>
              <DesignPicker state={state} variant={variant} onChange={setVariant} />
              {showCounty && <label>County name<input value={countyName} onChange={event => setCountyName(event.target.value)} /></label>}
              <label>Mounting holes<select value={mountingHoles || "none"} onChange={(event) => setMountingHoles(event.target.value === "none" ? false : event.target.value as "slots" | "round")}><option value="none">None</option><option value="slots">Slots</option><option value="round">Round</option></select></label>
              <label>Registration sticker areas<select value={String(registrationStickerAreas)} onChange={(event) => setRegistrationStickerAreas(event.target.value === "true")}><option value="false">Hidden</option><option value="true">Show where supported</option></select></label>
            </div>
            <div className="playground-preview"><LicensePlate state={state} variant={variant} countyName={showCounty ? countyName : undefined} plate={plate} mountingHoles={mountingHoles} registrationStickerAreas={registrationStickerAreas} /></div>
            <CodeBlock>{example}</CodeBlock>
          </div>
          <p className="small">This preview uses <a href="#fonts"><code>platekit/fonts.css</code></a>.</p>
        </section>

        <section id="usage" className="doc-section">
          <h2>Usage</h2>
          <h3>State selection</h3>
          <p><code>LicensePlate</code> accepts a state code or full name, ignoring case and surrounding whitespace. Unknown states render a generic plate. The dispatcher imports all {designCount} designs.</p>
          <CodeBlock>{`<LicensePlate state="California" plate="1ABC234" />\n<LicensePlate state="ny" plate="ABC1234" />`}</CodeBlock>
          <h3>Plate designs</h3>
          <p>Use the Design menu in the playground or gallery to try alternatives. <code>getPlateVariants("NY")</code> lists New York’s designs with the default first. States with a single design return an empty list.</p>
          <CodeBlock>{`<LicensePlate state="NY" variant="empire-gold" plate="FAA4563" />
<LicensePlate state="CA" variant="legacy-1960s" plate="ABC123" />
<LicensePlate state="FL" variant="county" countyName="Orange" plate="ABC123" />`}</CodeBlock>
          <h3>Single-state imports</h3>
          <p>Import a state component directly to omit the full registry. Only the registration is required.</p>
          <CodeBlock>{`import NewYorkPlate from "platekit/plates/NewYorkPlate";\n\n<NewYorkPlate plate="ABC1234" />`}</CodeBlock>
          <h3>On-demand loading</h3>
          <p><code>PLATE_LOADERS</code> maps each state code to a dynamic import of its component for <code>React.lazy</code>. Importing the map loads no artwork, so bundlers emit one chunk per plate.</p>
          <CodeBlock>{`import { lazy, Suspense } from "react";\nimport { PLATE_LOADERS } from "platekit";\n\nconst Plate = lazy(PLATE_LOADERS[state]);\n\n<Suspense fallback={null}><Plate plate="ABC1234" /></Suspense>`}</CodeBlock>
          <p>For Empire Gold, use <code>PLATE_VARIANT_LOADERS.NY["empire-gold"]</code>.</p>
          <h3>Dimensions and attributes</h3>
          <p>Plates scale to the container width at a 2:1 ratio. The wrapper accepts standard div props, including styles, accessible labels, event handlers and refs.</p>
          <CodeBlock>{`<LicensePlate\n  state="GA"\n  plate="PEACH123"\n  className="profile-plate"\n  style={{ width: "100%", maxWidth: 460 }}\n  aria-label="Your Georgia license plate"\n/>`}</CodeBlock>
        </section>

        <section id="props" className="doc-section">
          <h2>API reference</h2>
          <div className="table-scroll"><table><thead><tr><th>Prop</th><th>Type</th><th>Behavior</th></tr></thead><tbody>
            <tr><th><code>plate</code></th><td><code>string</code></td><td>Required. Registration text; formatting varies by state.</td></tr>
            <tr><th><code>state</code></th><td><code>string</code></td><td>Required for the dispatcher. Optional label override for an individual plate.</td></tr>
            <tr><th><code>countyName</code></th><td><code>string</code></td><td>Optional footer on Florida’s county design. It appears in capitals and defaults to blank.</td></tr>
            <tr><th><code>variant</code></th><td><code>PlateVariant</code></td><td>Optional design on the dispatcher. An omitted or unsupported design uses the state default.</td></tr>
            <tr><th><code>className</code></th><td><code>string</code></td><td>Class applied to the wrapping div.</td></tr>
            <tr><th><code>style</code></th><td><code>CSSProperties</code></td><td>Wrapper styles, merged with layout defaults.</td></tr>
            <tr><th><code>ref</code></th><td><code>Ref&lt;HTMLDivElement&gt;</code></td><td>Access the wrapping div.</td></tr>
            <tr><th><code>mountingHoles</code></th><td><code>boolean | "slots" | "round"</code></td><td>Optional shared overlay for any plate. Hidden by default; true selects slots.</td></tr>
            <tr><th><code>registrationStickerAreas</code></th><td><code>boolean</code></td><td>Show unassigned sticker areas included in the selected design. Hidden by default.</td></tr>
            <tr><th>Other div props</th><td>HTML attributes</td><td>Forwarded to the wrapper. Children are reserved for artwork.</td></tr>
          </tbody></table></div>
          <p>Types <code>LicensePlateProps</code>, <code>PlateProps</code>, <code>PlateVariant</code>, and <code>PlateState</code> are exported from the package root. <code>PLATES</code> maps codes to names and components; <code>PLATE_STATES</code> lists the supported codes.</p>
          <p>Components support server rendering and include client boundaries for React hooks in Next.js applications.</p>
        </section>

        <section id="fonts" className="doc-section">
          <h2>Fonts</h2>
          <p>Import the stylesheet once to use the bundled fonts.</p>
          <CodeBlock label="tsx">{`import "platekit/fonts.css";`}</CodeBlock>
          <p>Registrations and outlined state names require no fonts. Live text uses Bebas Neue, Yellowtail, Geist or the system font Georgia. The package includes <a href="https://github.com/jonnii/platekit/blob/main/src/fonts/NOTICE.md">font licenses and attribution</a>.</p>
          <p>Without the stylesheet, live text uses the following system fonts.</p>
          <div className="table-scroll"><table><thead><tr><th>CSS variable</th><th>Used for</th><th>Fallback</th></tr></thead><tbody>{variables.map(([variable, use, fallback]) => <tr key={variable}><th><code>{variable}</code></th><td>{use}</td><td>{fallback}</td></tr>)}</tbody></table></div>
          <p>To override a font, load it in the app and set its variable on a parent element.</p>
          <CodeBlock label="css">{`.profile-plate {\n  --font-plate-ny: "Your Condensed Font", sans-serif;\n  --font-plate-script: "Your Script Font", cursive;\n}`}</CodeBlock>
        </section>

        <section id="states" className="doc-section">
          <div className="section-heading"><h2>All plates</h2><span className="count">{shown.length} / {states.length}</span></div>
          <label className="search-label">Search by state<input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="State name or code" /></label>
          <div className="state-grid">{shown.map(code => <GalleryPlate key={code} code={code} />)}</div>
          {!shown.length && <p role="status">No matches for “{search}”.</p>}
        </section>

        <footer className="site-footer"><span className="brand">platekit</span><p>React components · ESM · TypeScript</p><a href="https://github.com/jonnii/platekit/blob/main/LICENSE">MIT license ↗</a></footer>
        </div>
      </div>
    </main>
  </>;
}
