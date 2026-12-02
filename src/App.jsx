import { useEffect, useMemo, useRef, useState } from "react"
import Header from "./components/Header.jsx"
import BackgroundMotif from "./components/BackgroundMotif.jsx"
import RouteFilters from "./components/RouteFilters.jsx"
import RouteList from "./components/RouteList.jsx"
import RouteDetail from "./components/RouteDetail.jsx"
import SavedList from "./components/SavedList.jsx"
import Footer from "./components/Footer.jsx"
import { routes, areas } from "./routes.js"
import { loadSavedRouteIds, saveSavedRouteIds } from "./storage.js"

const PAGE_SIZE = 12
const ROUTE_IDS = new Set(routes.map((route) => route.id))

function matchesQuery(route, query) {
  if (!query) return true
  const haystack = [
    route.name,
    route.origin,
    route.destination,
    route.area,
    ...route.stops,
  ]
    .join(" ")
    .toLowerCase()
  return haystack.includes(query)
}

export default function App() {
  const initial = loadSavedRouteIds(ROUTE_IDS)
  const [savedRouteIds, setSavedRouteIds] = useState(initial.ids)
  const [storageAvailable, setStorageAvailable] = useState(
    initial.storageAvailable,
  )
  const [activeRouteId, setActiveRouteId] = useState(null)
  const [query, setQuery] = useState("")
  const [areaFilter, setAreaFilter] = useState("all")
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const detailRef = useRef(null)

  useEffect(() => {
    const ok = saveSavedRouteIds(savedRouteIds)
    if (!ok) setStorageAvailable(false)
  }, [savedRouteIds])

  const filteredRoutes = useMemo(() => {
    const normalised = query.trim().toLowerCase()
    return routes.filter(
      (route) =>
        (areaFilter === "all" || route.area === areaFilter) &&
        matchesQuery(route, normalised),
    )
  }, [query, areaFilter])

  const savedRoutes = useMemo(
    () =>
      savedRouteIds
        .map((id) => routes.find((route) => route.id === id))
        .filter(Boolean),
    [savedRouteIds],
  )

  const visibleRoutes = filteredRoutes.slice(0, visibleCount)
  const activeRoute = routes.find((route) => route.id === activeRouteId) ?? null

  function handleQueryChange(value) {
    setQuery(value)
    setVisibleCount(PAGE_SIZE)
  }

  function handleAreaChange(value) {
    setAreaFilter(value)
    setVisibleCount(PAGE_SIZE)
  }

  function handleClearFilters() {
    setQuery("")
    setAreaFilter("all")
    setVisibleCount(PAGE_SIZE)
  }

  function handleToggleSave(id) {
    setSavedRouteIds((current) =>
      current.includes(id)
        ? current.filter((savedId) => savedId !== id)
        : [...current, id],
    )
  }

  function scrollToDetail() {
    const node = detailRef.current
    if (!node) return
    const reduceMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches
    node.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    })
    node.querySelector("h2")?.focus({ preventScroll: true })
  }

  function handleOpenSaved(id) {
    setActiveRouteId(id)
    requestAnimationFrame(scrollToDetail)
  }

  function handleSelectFromList(id) {
    setActiveRouteId(id)
  }

  return (
    <>
      <BackgroundMotif />
      <main className="page">
      <Header />
      <p className="sample-notice">
        Sample data — stops, prices, and timetables are illustrative, not official
        operator information.
      </p>

      {!storageAvailable && (
        <p className="storage-notice" role="status">
          Saved routes won&apos;t persist in this browser.
        </p>
      )}

      <p className="visually-hidden" role="status" aria-live="polite">
        {`Showing ${visibleRoutes.length} of ${filteredRoutes.length} routes. ${savedRoutes.length} saved.`}
      </p>

      <section className="panel" aria-labelledby="routes-heading">
        <h2 id="routes-heading">Routes</h2>
        <RouteFilters
          query={query}
          areaFilter={areaFilter}
          areas={areas}
          onQueryChange={handleQueryChange}
          onAreaChange={handleAreaChange}
        />
        <RouteList
          routes={visibleRoutes}
          totalCount={filteredRoutes.length}
          hasMore={visibleCount < filteredRoutes.length}
          activeRouteId={activeRouteId}
          savedRouteIds={savedRouteIds}
          onSelect={handleSelectFromList}
          onLoadMore={() => setVisibleCount((count) => count + PAGE_SIZE)}
          onClearFilters={handleClearFilters}
        />
      </section>

      <RouteDetail
        ref={detailRef}
        route={activeRoute}
        isSaved={activeRoute ? savedRouteIds.includes(activeRoute.id) : false}
        onToggleSave={handleToggleSave}
      />

      <section className="panel" aria-labelledby="saved-heading">
        <h2 id="saved-heading">Saved routes ({savedRoutes.length})</h2>
        {savedRoutes.length === 0 ? (
          <div className="empty-state">
            <p>No saved routes yet. Open a route and tap Save route.</p>
            <p className="muted-text">
              Routes you save will stay here after you refresh.
            </p>
          </div>
        ) : (
          <SavedList
            savedRoutes={savedRoutes}
            onRemove={handleToggleSave}
            onOpen={handleOpenSaved}
          />
        )}
      </section>

      <Footer />
      </main>
    </>
  )
}
