import RouteCard from "./RouteCard.jsx"

export default function RouteList({
  routes,
  totalCount,
  hasMore,
  activeRouteId,
  savedRouteIds,
  onSelect,
  onLoadMore,
  onClearFilters,
}) {
  if (totalCount === 0) {
    return (
      <div className="no-match">
        <p>No routes match your search.</p>
        <button type="button" className="button-secondary" onClick={onClearFilters}>
          Clear filters
        </button>
      </div>
    )
  }

  return (
    <>
      <p className="match-count">
        Showing {routes.length} of {totalCount} routes
      </p>
      <div className="route-list">
        {routes.map((route) => (
          <RouteCard
            key={route.id}
            route={route}
            isActive={route.id === activeRouteId}
            isSaved={savedRouteIds.includes(route.id)}
            onSelect={onSelect}
          />
        ))}
      </div>
      {hasMore && (
        <button type="button" className="button-secondary load-more" onClick={onLoadMore}>
          Load more
        </button>
      )}
    </>
  )
}
