import { getPayload } from 'payload'
import config from '@payload-config'
import { appAuth } from '@/lib/app-auth'
import { parseWorkspace } from '@/lib/approvals'

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'private, no-store' } })
}

function profile(user: { name: string; workspace?: unknown }) {
  return { name: user.name, workspace: parseWorkspace(user.workspace) }
}

export async function GET() {
  try {
    const session = await appAuth.current()
    return json({ account: session ? profile(session.user) : null })
  } catch {
    return json({ error: 'Could not check your session. Try again shortly.' }, 503)
  }
}

export async function POST(request: Request) {
  if (!request.headers.get('content-type')?.startsWith('application/json') ||
      ['cross-site', 'same-site'].includes(request.headers.get('sec-fetch-site') ?? '')) {
    return json({ error: 'Invalid request.' }, 403)
  }
  try {
    const data = await request.json()
    if (!data || typeof data !== 'object') return json({ error: 'Invalid request.' }, 400)
    if (data.action === 'logout') {
      await appAuth.logout()
      return json({ account: null })
    }
    if (data.action === 'save') {
      const session = await appAuth.current()
      if (!session) return json({ error: 'Please sign in again to save your checklist.' }, 401)
      const workspace = parseWorkspace(data.workspace)
      if (!workspace) return json({ error: 'Check the business answers and deadline dates.' }, 400)
      const user = await session.payload.update({ collection: 'users', id: session.user.id, user: session.user, overrideAccess: false, data: { workspace } })
      return json({ account: profile(user) })
    }
    if (data.action !== 'login' && data.action !== 'signup') return json({ error: 'Unknown action.' }, 400)
    const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : ''
    const password = typeof data.password === 'string' ? data.password : ''
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password || password.length > 128) {
      return json({ error: 'Enter a valid email and password.' }, 400)
    }
    if (data.action === 'signup') {
      const name = typeof data.name === 'string' ? data.name.trim() : ''
      if (!name || name.length > 70 || password.length < 8) return json({ error: 'Enter your name and a password with at least 8 characters.' }, 400)
      const payload = await getPayload({ config })
      try {
        await payload.create({ collection: 'users', overrideAccess: false, data: { name, email, password } })
      } catch {
        return json({ error: 'Could not create an account. If you already signed up, try logging in.' }, 400)
      }
    }
    try {
      const user = await appAuth.login(email, password)
      if (user) return json({ account: profile(user) })
    } catch {
      return json({ error: 'Could not sign in. Check your credentials or try again shortly.' }, 401)
    }
    return json({ error: 'Could not sign in. Please try again.' }, 401)
  } catch {
    return json({ error: 'Could not complete the request. Please try again.' }, 503)
  }
}
