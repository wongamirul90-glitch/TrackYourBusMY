import { formatRM } from "../routes.js"

export default function RouteCard({ route, isActive, isSaved, onSelect }) {
  return (
    <button
      type="button"
      className={isActive ? "route-card route-card--active" : "route-card"}
      aria-pressed={isActive}
      aria-label={`${route.name}, ${route.area}, ${formatRM(route.priceRM)}${
        route.verified ? "" : ", sample data"
      }`}
      onClick={() => onSelect(route.id)}
    >
      <span className="route-card__top">
        <span className="route-card__name">{route.name}</span>
        <span className="route-card__tags">
          {isSaved && <span className="saved-chip">Saved</span>}
          {!route.verified && <span className="sample-chip">Sample</span>}
          <span className="area-tag">{route.area}</span>
        </span>
      </span>
      <span className="route-card__path">
        {route.origin} → {route.destination}
      </span>
      <span className="route-card__price">{formatRM(route.priceRM)}</span>
    </button>
  )
}
