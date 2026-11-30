// ── NEW FILE: frontend/src/utils/api.ts
// ── CHANGED: ported from abrami's src/utils/api.ts.
//    * token store + refresh-on-401 kept identical
//    * redirects now use the HASH router (#/login) instead of a full page load
//    * exports `refreshSession` so the existing api/client.ts can share the token
import { useSyncExternalStore } from 'react'

let accessToken: string | null = null
let refreshPromise: Promise<boolean> | null = null

export type AuthUser = { id: number; username: string; email: string; avatar_url: string | null }

// The session lives in a module variable, so React needs a store to re-render
// when it appears/disappears (otherwise pages never learn a user is logged in).
let currentUser: AuthUser | null = null
const authListeners = new Set<() => void>()

function subscribeAuth(listener: () => void) {
	authListeners.add(listener)
	return () => { authListeners.delete(listener) }
}

export function setCurrentUser(u: AuthUser | null) {
	currentUser = u
	authListeners.forEach((l) => l())
}

export function getCurrentUser(): AuthUser | null {
	return currentUser
}

export function useAuth(): AuthUser | null {
	return useSyncExternalStore(subscribeAuth, getCurrentUser, getCurrentUser)
}

export function setAccessToken(t: string | null) {
	accessToken = t
}

export function getAccessToken(): string | null {
	return accessToken
}

// ── CHANGED: exported so api/client.ts can reuse the same refresh dance.
export async function refreshSession(): Promise<boolean> {
	if (refreshPromise)
		return refreshPromise
	refreshPromise = (async () => {
		try {
			const res = await fetch('/auth/refresh', { method: 'POST', credentials: 'include' })
			if (!res.ok)
				return false
			const data = await res.json()
			accessToken = data.access_token
			return true
		}
		catch {
			return false
		}
		finally {
			refreshPromise = null
		}
	})()
	return refreshPromise
}

const AUTH_ROUTES = ['login', 'register', 'reset_pass']

function currentRouteKey(): string {
	return (window.location.hash.replace(/^#/, '') || '/').replace(/^\//, '')
}

function goLogin() {
	if (!AUTH_ROUTES.includes(currentRouteKey()))
		window.location.hash = '#/login'
}

export async function api(path: string, opts: RequestInit = {}): Promise<Response> {
	const headers = new Headers(opts.headers)
	if (accessToken)
		headers.set('Authorization', `Bearer ${accessToken}`)
	let res = await fetch(path, { ...opts, headers, credentials: 'include' })

	const skipRefresh = path.startsWith('/auth/login') || path.startsWith('/auth/register') || path.startsWith('/auth/refresh')

	// Also refresh when no token is in memory yet: on a fresh page load the
	// bootstrap refresh may still be in flight, and before this check the
	// request just failed as a 401 and looked like a logout.
	if (res.status === 401 && !skipRefresh) {
		const ok = await refreshSession()
		if (ok) {
			headers.set('Authorization', `Bearer ${accessToken}`)
			res = await fetch(path, { ...opts, headers, credentials: 'include' })
		}
		else {
			accessToken = null
			setCurrentUser(null)
			goLogin()
		}
	}
	return res
}

// Loads the signed-in user into the store. Assumes a valid access token.
export async function loadCurrentUser(): Promise<AuthUser | null> {
	try {
		const res = await api('/auth/me')
		if (!res.ok)
			return null
		const user: AuthUser = await res.json()
		setCurrentUser(user)
		return user
	}
	catch {
		return null
	}
}

export async function bootstrapAuth(): Promise<AuthUser | null> {
	const ok = await refreshSession()
	if (!ok) {
		setCurrentUser(null)
		return null
	}
	return loadCurrentUser()
}
