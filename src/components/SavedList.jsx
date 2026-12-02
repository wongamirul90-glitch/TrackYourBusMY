import { formatRM } from "../routes.js"

export default function SavedList({ savedRoutes, onRemove, onOpen }) {
  return (
    <ul className="saved-list">
      {savedRoutes.map((route) => (
        <li key={route.id} className="saved-row">
          <button
            type="button"
            className="saved-row__open"
            aria-label={`Open ${route.name}, ${formatRM(route.priceRM)}`}
            onClick={() => onOpen(route.id)}
          >
            <span className="saved-row__name">{route.name}</span>
            <span className="saved-row__price">{formatRM(route.priceRM)}</span>
          </button>
          <button
            type="button"
            className="button-secondary saved-row__remove"
            onClick={() => onRemove(route.id)}
          >
            Remove
            <span className="visually-hidden">{` ${route.name}`}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}
