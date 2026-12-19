import { memo } from "react";
import { LicensePlate, PLATES, type PlateState, type PlateVariant } from "../../src/index.ts";
import { allDesigns, categories, filterCatalog, samplePlate, statuses, totalCount, type Filters } from "./designCatalog.ts";

type Props = {
  filters: Filters;
  setFilters: (filters: Filters) => void;
  preview: (state: PlateState, variant?: PlateVariant) => void;
};

function Catalog({ filters, setFilters, preview }: Props) {
  const rows = filterCatalog(filters);
  const count = rows.reduce((total, row) => total + row.matches.length, 0);
  return <section id="states" className="doc-section catalog" aria-labelledby="catalog-heading">
    <div className="section-heading">
      <h2 id="catalog-heading">All plates</h2>
      <span role="status" className="count">{count} / {totalCount} designs</span>
    </div>
    <p>Select an available plate to try it in the preview. Planned designs still need artwork.</p>
    <div className="catalog-controls">
      <label>Search the catalog
        <input type="search" value={filters.query} placeholder="State, code or design"
          onChange={event => setFilters({ ...filters, query: event.target.value })} />
      </label>
      <label>Category
        <select value={filters.category} onChange={event => setFilters({ ...filters, category: event.target.value as Filters["category"] })}>
          <option value="">All categories</option>
          {categories.map(category => <option key={category}>{category}</option>)}
        </select>
      </label>
      <div className="switch" role="group" aria-label="Design availability">
        {statuses.map(status => <button key={status} aria-pressed={filters.status === status}
          onClick={() => setFilters({ ...filters, status })}>{status}</button>)}
      </div>
      <button className="reset" disabled={count === totalCount && !filters.query} onClick={() => setFilters(allDesigns)}>Reset</button>
    </div>
    {!count && <p>No designs match these filters.</p>}
    {rows.map(({ state, available, designs, matches }) => {
      const ready = matches.filter(design => design.available);
      const planned = matches.filter(design => !design.available);
      return <article key={state} className="catalog-state">
        <header>
          <span className="state-code">{state}</span>
          <h3>{PLATES[state].name}</h3>
          <span className="state-total">{available} of {designs.length} available</span>
        </header>
        {ready.length > 0 && <div className="available">
          <h4 className="eyebrow">Available</h4>
          <ul>{ready.map(({ id, name }) => <li key={id ?? state}>
            <a href="#playground" onClick={() => preview(state, id)} aria-label={`Preview ${PLATES[state].name} · ${name}`}>
              <div aria-hidden="true"><LicensePlate state={state} variant={id} plate={samplePlate(state, id)} /></div>
              <span>{name}</span>
            </a>
          </li>)}</ul>
        </div>}
        {planned.length > 0 && <div className="planned">
          <h4 className="eyebrow">Planned</h4>
          <ul>{planned.map(({ id, name }) => <li key={id}>{name}</li>)}</ul>
        </div>}
      </article>;
    })}
    <details className="future">
      <summary>Other categories to explore</summary>
      <p>Future additions include disability plates, commercial and pickup truck plates, electric vehicle plates, antique and historic plates, and plates issued by tribal nations. We also plan to expand coverage of veterans, military branches, colleges and sports teams. Only named designs count toward coverage.</p>
    </details>
  </section>;
}

export default memo(Catalog);
