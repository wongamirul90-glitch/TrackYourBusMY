import { formatRM } from "../routes.js"

function mapsUrl(route) {
  const params = new URLSearchParams({
    api: "1",
    origin: route.origin,
    destination: route.destination,
    travelmode: "transit",
  })
  return `https://www.google.com/maps/dir/?${params.toString()}`
}

export default function RouteDetail({ ref, route, isSaved, onToggleSave }) {
  if (!route) {
    return (
      <section className="panel" aria-labelledby="detail-heading" ref={ref}>
        <h2 id="detail-heading" tabIndex={-1}>
          Route details
        </h2>
        <p className="muted-text">
          Select a route to see its stops, sample times and price.
        </p>
      </section>
    )
  }

  return (
    <section
      className="panel route-detail"
      aria-labelledby="detail-heading"
      ref={ref}
    >
      <h2 id="detail-heading" tabIndex={-1}>
        {route.name}
      </h2>

      <p className="detail-meta muted-text">
        {route.area} · {route.origin} → {route.destination}
        {!route.verified && " · Sample route"}
      </p>

      <dl className="endpoints">
        <div>
          <dt>Starts at</dt>
          <dd>{route.stops[0]}</dd>
        </div>
        <div>
          <dt>Ends at</dt>
          <dd>{route.stops[route.stops.length - 1]}</dd>
        </div>
      </dl>

      <p className="detail-price">
        <span className="muted-text">Fare</span> {formatRM(route.priceRM)}
      </p>

      <h3 className="detail-subheading">Stops</h3>
      <ol className="stop-list">
        {route.stops.map((stop) => (
          <li key={stop}>{stop}</li>
        ))}
      </ol>
      <p className="detail-note">
        {route.verified
          ? "Route details supplied and checked by the site owner. Google Maps shows its own path and stops between the start and end points."
          : "These stops are our sample route. Google Maps shows its own path and stops between the start and end points."}
      </p>

      <div className="timetable">
        <p className="timetable__label">
          {route.verified ? "Timetable" : "Sample timetable"}
        </p>
        <p className="timetable__values">
          First bus {route.schedule.firstBus} · Last bus{" "}
          {route.schedule.lastBus} · About every{" "}
          {route.schedule.frequencyMinutes} minutes
        </p>
      </div>

      <div className="detail-actions">
        <a
          className="maps-link"
          href={mapsUrl(route)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Start and end in Google Maps
          <span aria-hidden="true"> ↗</span>
          <span className="visually-hidden">
            {` (${route.origin} to ${route.destination}, opens Google Maps in a new tab with its own route)`}
          </span>
        </a>

        {isSaved ? (
          <button
            type="button"
            className="button-saved"
            onClick={() => onToggleSave(route.id)}
          >
            Saved · Remove
          </button>
        ) : (
          <button
            type="button"
            className="button-primary"
            onClick={() => onToggleSave(route.id)}
          >
            Save route
          </button>
        )}
      </div>
    </section>
  )
}
