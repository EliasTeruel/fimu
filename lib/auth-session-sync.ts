import type { SupabaseClient, User } from '@supabase/supabase-js'

export type AuthState = { user: User | null; isAdmin: boolean; loading: boolean }

// UI state only. Every protected operation must still authorize on the server.
export function startAuthSync(client: Pick<SupabaseClient, 'auth'>, publish: (state: AuthState) => void) {
  let active = true
  let events = 0
  let currentUser: User | null = null
  let pending: { id: string; controller: AbortController } | null = null

  function apply(user: User | null) {
    if (!active) return
    currentUser = user
    // Coalesce only overlapping requests. A later auth event revalidates the role.
    if (user && pending?.id === user.id) return
    pending?.controller.abort()
    pending = null
    publish({ user, isAdmin: false, loading: !!user })
    if (!user) return
    const job = { id: user.id, controller: new AbortController() }
    pending = job
    void fetch(`/api/usuarios?supabaseId=${encodeURIComponent(user.id)}`, {
      cache: 'no-store', signal: job.controller.signal,
    }).then(async response => {
      if (!response.ok) throw new Error('Role request failed')
      const body = await response.json()
      return body.isAdmin === true
    }).catch(() => false).then(isAdmin => {
      // The transport may finish even after abort. Identity of the job is decisive.
      if (!active || pending !== job) return
      pending = null
      publish({ user: currentUser, isAdmin, loading: false })
    })
  }

  // Once an auth event arrives it takes precedence over the initial async lookup.
  const initialVersion = events
  void client.auth.getUser().then(({ data: { user }, error }) => {
    if (active && events === initialVersion) apply(error ? null : user)
  }).catch(() => {
    if (active && events === initialVersion) apply(null)
  })
  const { data: { subscription } } = client.auth.onAuthStateChange((_event, session) => {
    events++
    apply(session?.user ?? null)
  })

  return {
    clear() { events++; apply(null) },
    stop() {
      active = false
      pending?.controller.abort()
      pending = null
      subscription.unsubscribe()
    },
  }
}
