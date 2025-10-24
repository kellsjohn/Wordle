import { useAuthStore } from './stores/auth'

export function installGuards(router) {
  router.beforeEach(async (to, _from, next) => {
    const auth = useAuthStore()
    if (auth.user === null && !auth.loading) {
      await auth.loadMe()
    }
    next()
  })
}
