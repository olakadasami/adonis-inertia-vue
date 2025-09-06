import type { AdonisRoutes, AdonisRoute } from '../types/route'

/**
 * Generate a URL from a named route.
 *
 * @param name The route name (e.g. "todos.toggle")
 * @param routes The Adonis routes object (from inertia.share)
 * @param params Path and query params
 */
export function route(
  name: string,
  routes: AdonisRoutes,
  params: Record<string, string | number> = {}
): string {
  // flatten all routes across domains
  const allRoutes: AdonisRoute[] = Object.values(routes).flat()

  const found = allRoutes.find((r) => r.name === name)
  if (!found) throw new Error(`Route ${name} not found`)

  let url = found.pattern

  // replace path params (/todos/:id → /todos/123)
  for (const [key, value] of Object.entries(params)) {
    url = url.replace(`:${key}`, encodeURIComponent(String(value)))
  }

  // add query params (only those not already in path)
  const pathKeys = (found.pattern.match(/:([a-zA-Z0-9_]+)/g) || []).map((k) => k.slice(1))
  const queryParams = Object.entries(params)
    .filter(([key]) => !pathKeys.includes(key))
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)

  if (queryParams.length > 0) {
    url += `?${queryParams.join('&')}`
  }

  return url
}
