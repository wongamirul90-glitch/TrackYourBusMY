const STORAGE_KEY = "kdbm.malaysian-bus-tracker.savedRoutes.v1"

export { STORAGE_KEY }

export function loadSavedRouteIds(validIds) {
  if (typeof window === "undefined") return { ids: [], storageAvailable: true }

  let raw
  try {
    raw = window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return { ids: [], storageAvailable: false }
  }

  if (!raw) return { ids: [], storageAvailable: true }

  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return { ids: [], storageAvailable: true }

    const ids = parsed.filter(
      (id) => typeof id === "string" && validIds.has(id),
    )
    return { ids, storageAvailable: true }
  } catch {
    return { ids: [], storageAvailable: true }
  }
}

export function saveSavedRouteIds(ids) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
    return true
  } catch {
    return false
  }
}
