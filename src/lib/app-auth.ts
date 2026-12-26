import { cookies } from 'next/headers'
import { getPayload } from 'payload'
import config from '@payload-config'

const name = 'app-session'

export function createAppAuth(collection: 'users') {
  async function current() {
    const token = (await cookies()).get(name)?.value
    if (!token) return null
    const payload = await getPayload({ config })
    const { user } = await payload.auth({ headers: new Headers({ Authorization: `JWT ${token}` }) })
    return user?.collection === collection ? { user, payload } : null
  }

  async function login(email: string, password: string) {
    const payload = await getPayload({ config })
    const { token, exp, user } = await payload.login({ collection, data: { email, password }, overrideAccess: false })
    if (!token || !exp || !user) return null
    const secure = process.env.NODE_ENV === 'production' || process.env.FIGMA_PUBLIC_URL?.startsWith('https:') === true
    ;(await cookies()).set(name, token, { httpOnly: true, secure, sameSite: secure ? 'none' : 'lax', partitioned: secure, path: '/', expires: new Date(exp * 1000) })
    return user
  }

  async function logout() {
    const secure = process.env.NODE_ENV === 'production' || process.env.FIGMA_PUBLIC_URL?.startsWith('https:') === true
    ;(await cookies()).set(name, '', { httpOnly: true, secure, sameSite: secure ? 'none' : 'lax', partitioned: secure, path: '/', maxAge: 0 })
  }

  return { current, login, logout }
}

export const appAuth = createAppAuth('users')
