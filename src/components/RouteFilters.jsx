export default function RouteFilters({
  query,
  areaFilter,
  areas,
  onQueryChange,
  onAreaChange,
}) {
  return (
    <div className="route-filters">
      <div className="field">
        <label htmlFor="route-search">Search routes</label>
        <input
          id="route-search"
          type="search"
          value={query}
          placeholder="Route name, stop, or area"
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="route-area">Area</label>
        <select
          id="route-area"
          value={areaFilter}
          onChange={(event) => onAreaChange(event.target.value)}
        >
          <option value="all">All areas</option>
          {areas.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
