import { useSyncExternalStore } from 'react'

let accessToken: string | null = null
let refreshPromise: Promise<boolean> | null = null

export type AuthUser = { id: number; username: string; email: string; avatar_url: string | null }

// The session lives in a module variable, so React needs a store to re-render
// when it appears/disappears (otherwise pages never learn a user is logged in).
let currentUser: AuthUser | null = null
const authListeners = new Set<() => void>()

function subscribeAuth(listener: () => void)
{
	authListeners.add(listener)
	return () => { authListeners.delete(listener) }
}

export function setCurrentUser(u: AuthUser | null)
{
	currentUser = u
	authListeners.forEach((l) => l())
}

export function getCurrentUser()
{
	return currentUser
}

export function useAuth(): AuthUser | null
{
	return useSyncExternalStore(subscribeAuth, getCurrentUser)
}

export function setAccessToken(t: string | null)
{
	accessToken = t
}

export function getAccessToken()
{
	return accessToken
}

async function tryRefresh(): Promise<boolean>
{
	if (refreshPromise)
		return refreshPromise
	refreshPromise = (async () => {
		try
		{
			const res = await fetch('/auth/refresh', {method: 'POST', credentials: 'include'})
			if (!res.ok)
				return false
			const data = await res.json()
			accessToken = data.access_token
			return true
		}
		catch
		{
			return false
		}
		finally
		{
			refreshPromise = null
		}
	})()
	return refreshPromise
}

export async function api(path: string, opts: RequestInit = {}): Promise<Response>
{
	const headers = new Headers(opts.headers)
	if (accessToken)
		headers.set('Authorization', `Bearer ${accessToken}`)
	let res = await fetch(path, { ...opts, headers, credentials: 'include'})

	const skipRefresh = path.startsWith('/auth/login') || path.startsWith('/auth/register') || path.startsWith('/auth/refresh')

	// Also refresh when no token is in memory yet: on a fresh page load the
	// bootstrap refresh may still be in flight, and before this check the
	// request just failed as a 401 and looked like a logout.
	if (res.status === 401 && !skipRefresh)
	{
		const ok = await tryRefresh()
		if (ok)
		{
			headers.set('Authorization', `Bearer ${accessToken}`)
			res = await fetch(path, { ...opts, headers, credentials: 'include'})
		}
		else
		{
			accessToken = null
			setCurrentUser(null)
			const path = window.location.pathname.toLowerCase()
			if (path !== '/login' && path !== '/register')
			{
				window.location.href = '/login'
			}
		}
	}
	return res
}

export async function bootstrapAuth(): Promise<AuthUser | null>
{
	const ok = await tryRefresh()
	if (!ok)
	{
		setCurrentUser(null)
		return null
	}
	try
	{
		const res = await fetch('/auth/me', {headers: {Authorization: `Bearer ${accessToken}`}, credentials: 'include'})
		if (!res.ok)
			return null
		const user: AuthUser = await res.json()
		setCurrentUser(user)
		return user
	}
	catch
	{
		return null
	}
}

