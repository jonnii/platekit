import { useState } from "react";
import { getPlateVariants, LicensePlate, PLATES, PLATE_STATES, type PlateState, type PlateVariant } from "../../src";
import CodeBlock from "./CodeBlock";

const states = [...PLATE_STATES].sort((a, b) => PLATES[a].name.localeCompare(PLATES[b].name));
const links = [["get-started", "Get started"], ["playground", "Playground"], ["usage", "Usage"], ["props", "Props"], ["fonts", "Fonts"], ["states", "All plates"]] as const;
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

function GalleryPlate({ code }: { code: PlateState }) {
  const [variant, setVariant] = useState<PlateVariant>();
  return <article>
    <div className="state-preview"><LicensePlate state={code} variant={variant} plate="ABC1234" /></div>
    <h3>{PLATES[code].name}<span>{code}</span></h3>
    <DesignPicker state={code} variant={variant} onChange={setVariant} />
  </article>;
}

export default function App() {
  const [state, setState] = useState<PlateState>("NY");
  const [variant, setVariant] = useState<PlateVariant>();
  const [plate, setPlate] = useState("HELLO123");
  const [search, setSearch] = useState("");
  const [mountingHoles, setMountingHoles] = useState<false | "slots" | "round">(false);
  const [registrationStickerAreas, setRegistrationStickerAreas] = useState(false);
  const shown = states.filter((code) => `${code} ${PLATES[code].name}`.toLowerCase().includes(search.toLowerCase().trim()));
  const example = `<LicensePlate\n  state=${JSON.stringify(state)}${variant ? `\n  variant="${variant}"` : ""}\n  plate=${JSON.stringify(plate)}${mountingHoles ? `\n  mountingHoles="${mountingHoles}"` : ""}${registrationStickerAreas ? "\n  registrationStickerAreas" : ""}\n  style={{ width: 400 }}\n/>`;
  return <>
    <header className="site-header">
      <a className="brand" href="#" aria-label="Platekit home"><span className="brand-mark">PK</span>platekit<span className="brand-tag">/ react</span></a>
      <nav aria-label="Main"><a href="#get-started">Documentation</a><a href="#states">{designCount} designs</a><a href="https://github.com/jonnii/platekit">GitHub <span aria-hidden="true">↗</span></a></nav>
    </header>

    <div className="docs-layout">
      <aside className="sidebar">
        <p className="eyebrow">Documentation</p>
        <nav aria-label="Documentation">{links.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        <div className="sidebar-note"><span className="status-dot" />React 19<span>ESM · TypeScript · SVG</span></div>
      </aside>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <p className="eyebrow">React component library</p>
          <h1 id="hero-title">License plate components for React</h1>
          <p className="hero-description">SVG components for all 50 US states and Washington, DC. Each component accepts registration text and scales to its container.</p>
          <div className="hero-actions"><a href="#get-started">Installation</a><a href="#props">API reference</a></div>
          <div className="hero-plates" aria-label="Example license plates">
            <figure><LicensePlate state="CA" plate="1ABC234" /><figcaption>California</figcaption></figure>
            <figure><LicensePlate state="NY" plate="ABC1234" /><figcaption>New York</figcaption></figure>
            <figure><LicensePlate state="CO" plate="ABC123" /><figcaption>Colorado</figcaption></figure>
          </div>
          <div className="feature-strip"><span>React 19</span><span>TypeScript declarations</span><span>{designCount} designs</span></div>
        </section>

        <section id="get-started" className="doc-section">
          <p className="eyebrow">01 / Get started</p><h2>Installation</h2>
          <p>Platekit is a React 19 component library. No CSS import, framework, or image request is required to render a plate.</p>
          <CodeBlock label="terminal">{`npm install platekit`}</CodeBlock>
          <CodeBlock>{`import { LicensePlate } from "platekit";\nimport "platekit/fonts.css";\n\nexport function Example() {\n  return (\n    <LicensePlate\n      state="NY"\n      plate="ABC1234"\n      style={{ width: 400 }}\n    />\n  );\n}`}</CodeBlock>
        </section>

        <section id="playground" className="doc-section">
          <p className="eyebrow">02 / Playground</p><h2>Interactive example</h2>
          <p>Choose a state and type a registration. The code sample updates with your selection.</p>
          <div className="playground">
            <div className="playground-controls">
              <label>State<select value={state} onChange={(event) => { setState(event.target.value as PlateState); setVariant(undefined); }}>{states.map((code) => <option key={code} value={code}>{PLATES[code].name}</option>)}</select></label>
              <label>Registration<input value={plate} onChange={(event) => setPlate(event.target.value)} maxLength={20} spellCheck={false} /></label>
              <DesignPicker state={state} variant={variant} onChange={setVariant} />
              <label>Mounting holes<select value={mountingHoles || "none"} onChange={(event) => setMountingHoles(event.target.value === "none" ? false : event.target.value as "slots" | "round")}><option value="none">None</option><option value="slots">Slots</option><option value="round">Round</option></select></label>
              <label>Registration sticker areas<select value={String(registrationStickerAreas)} onChange={(event) => setRegistrationStickerAreas(event.target.value === "true")}><option value="false">Hidden</option><option value="true">Show where supported</option></select></label>
            </div>
            <div className="playground-preview"><LicensePlate state={state} variant={variant} plate={plate} mountingHoles={mountingHoles} registrationStickerAreas={registrationStickerAreas} /></div>
            <CodeBlock>{example}</CodeBlock>
          </div>
          <p className="small">Import <code>platekit/fonts.css</code> to use the same lettering as these examples. See <a href="#fonts">Fonts</a> for customization.</p>
        </section>

        <section id="usage" className="doc-section">
          <p className="eyebrow">03 / Usage</p><h2>Usage</h2>
          <h3>Choose a state at runtime</h3>
          <p><code>LicensePlate</code> accepts a state code or full name, ignoring case and surrounding whitespace. Unknown states render a generic plate. The dispatcher imports all {designCount} designs.</p>
          <CodeBlock>{`<LicensePlate state="California" plate="1ABC234" />\n<LicensePlate state="ny" plate="ABC1234" />`}</CodeBlock>
          <h3>Choose a New York design</h3>
          <p>New York defaults to Excelsior. Use <code>getPlateVariants("NY")</code> for all three designs, with the default first.</p>
          <CodeBlock>{`<LicensePlate state="NY" variant="empire-gold" plate="FAA4563" />
<LicensePlate state="NY" variant="empire-blue-and-white" plate="ATA3659" />`}</CodeBlock>
          <h3>Import just the plate you need</h3>
          <p>Individual imports avoid the full registry. A state component already knows its state, so only the registration is required.</p>
          <CodeBlock>{`import NewYorkPlate from "platekit/plates/NewYorkPlate";\n\n<NewYorkPlate plate="ABC1234" />`}</CodeBlock>
          <h3>Load plates on demand</h3>
          <p><code>PLATE_LOADERS</code> maps each state code to a dynamic import of its component for <code>React.lazy</code>. Importing the map loads no artwork, so bundlers emit one chunk per plate.</p>
          <CodeBlock>{`import { lazy, Suspense } from "react";\nimport { PLATE_LOADERS } from "platekit";\n\nconst Plate = lazy(PLATE_LOADERS[state]);\n\n<Suspense fallback={null}><Plate plate="ABC1234" /></Suspense>`}</CodeBlock>
          <p>Use <code>PLATE_VARIANT_LOADERS.NY["empire-gold"]</code> to load just Empire Gold.</p>
          <h3>Fit it into your layout</h3>
          <p>Plates fill their container width and retain their aspect ratio. Standard div props—including styles, accessible labels, event handlers, and refs—apply to the wrapping div.</p>
          <CodeBlock>{`<LicensePlate\n  state="GA"\n  plate="PEACH123"\n  className="profile-plate"\n  style={{ width: "100%", maxWidth: 460 }}\n  aria-label="Your Georgia license plate"\n/>`}</CodeBlock>
        </section>

        <section id="props" className="doc-section">
          <p className="eyebrow">04 / API reference</p><h2>Props and exports</h2>
          <div className="table-scroll"><table><thead><tr><th>Prop</th><th>Type</th><th>Behavior</th></tr></thead><tbody>
            <tr><th><code>plate</code></th><td><code>string</code></td><td>Required. Registration text; formatting varies by state.</td></tr>
            <tr><th><code>state</code></th><td><code>string</code></td><td>Required for the dispatcher. Optional label override for an individual plate.</td></tr>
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
          <p className="eyebrow">05 / Typography</p><h2>Fonts</h2>
          <p>Import the optional font stylesheet once in your app to match these previews. The fonts ship with Platekit and are served by your app.</p>
          <CodeBlock label="tsx">{`import "platekit/fonts.css";`}</CodeBlock>
          <p>Registrations, and state names whose measured lettering differs from the defaults, are drawn as outlines and need no font. The defaults are Bebas Neue for condensed headings, Yellowtail for script lettering, Georgia for serif headings, and Geist for sans-serif lettering. The fonts retain their own open-source licenses; <a href="https://github.com/jonnii/platekit/blob/main/src/fonts/NOTICE.md">attribution and full license texts</a> are included in the package.</p>
          <p>Without the stylesheet, plates use the platform fallbacks below. You can also supply your own fonts through these variables.</p>
          <div className="table-scroll"><table><thead><tr><th>CSS variable</th><th>Used for</th><th>Fallback</th></tr></thead><tbody>{variables.map(([variable, use, fallback]) => <tr key={variable}><th><code>{variable}</code></th><td>{use}</td><td>{fallback}</td></tr>)}</tbody></table></div>
          <p>Load your chosen font with your app’s normal font setup, then set the variables on a parent element:</p>
          <CodeBlock label="css">{`.profile-plate {\n  --font-plate-ny: "Your Condensed Font", sans-serif;\n  --font-plate-script: "Your Script Font", cursive;\n}`}</CodeBlock>
        </section>

        <section id="states" className="doc-section">
          <div className="section-heading"><div><p className="eyebrow">06 / States</p><h2>Supported states</h2></div><span className="count">{shown.length} / {states.length}</span></div>
          <label className="search-label">Search plates<input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="State name or code…" /></label>
          <div className="state-grid">{shown.map(code => <GalleryPlate key={code} code={code} />)}</div>
          {!shown.length && <p role="status">No states match “{search}”. Try a state name or two-letter code.</p>}
        </section>

        <footer className="site-footer"><span className="brand">platekit</span><p>React components · ESM · TypeScript</p><a href="https://github.com/jonnii/platekit/blob/main/LICENSE">MIT license ↗</a></footer>
      </main>
    </div>
  </>;
}
