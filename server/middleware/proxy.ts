import { proxyRequest } from 'h3'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const apiHost = config.apiHost.replace(/\/$/, '') // Remove trailing slash if any

  const path = event.path

  // Proxy /api requests
  if (path.startsWith('/api/captcha')) {
    const target = `${apiHost}${path}`
    return proxyRequest(event, target)
  }

  if (path.startsWith('/api')) {
    // Rewrite /api to /v1/
    const target = `${apiHost}${path.replace(/^\/api/, '/v1')}`
    return proxyRequest(event, target)
  }

  // Proxy /files requests
  if (path.startsWith('/files')) {
    const target = `${apiHost}${path}`
    return proxyRequest(event, target)
  }
})
