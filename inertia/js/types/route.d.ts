export interface AdonisRoute {
  domain: string
  pattern: string
  name?: string
  methods: string[]
  middleware: string[]
  handler: {
    reference: string[]
    name: string
  }
  matchers: Record<string, any>
  meta: Record<string, any>
}

export interface AdonisRoutes {
  [domain: string]: AdonisRoute[]
}
