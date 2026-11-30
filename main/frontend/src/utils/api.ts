import { useEffect, useState } from "react"


export type CurrentUser = { id: number; username: string; email: string; avatar_url: string | null }

let accessToken: string | null = null
let refershPromise: Promise<boolean> | null = null
let currentUser:CurrentUser | null = null
const listeners = new Set<(u: CurrentUser | null) => void>()


export function setAccessToken(t: string | null)
{accessToken = t}

export function getAccessToken()
{return accessToken}

export function setCurrentUser(u: CurrentUser | null)
{
	currentUser = u
	listeners.forEach((listeners) => listeners(u))
}

export function useAuth()
{
	const [user, setUser] = useState<CurrentUser | null>(currentUser)
	useEffect(() => {listeners.add(setUser);setUser(currentUser); return () => {listeners.delete(setUser)}},[])
	return user
}
async function tryRefresh(): Promise<boolean>
{
	if (refershPromise)
		return refershPromise
	refershPromise = (async () => {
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
			refershPromise = null
		}
	})()
	return refershPromise
}

const PUBLIC = ['/login', '/register', '/reset_pass']

export async function api(path: string, opts: RequestInit = {}): Promise<Response>
{
	const headers = new Headers(opts.headers)
	if (accessToken)
		headers.set('Authorization', `Bearer ${accessToken}`)
	let res = await fetch(path, { ...opts, headers, credentials: 'include'})

	if (res.status === 401 && accessToken)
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
			if (!PUBLIC.includes(window.location.pathname))
			{
				window.location.href = '/login'
			}
		}
	}
	return res
}

export async function bootsrapAuth()
{
	if (!(await tryRefresh()))
		return false
	const res = await api('/auth/me')
	if (!res.ok)
		return false
	setCurrentUser(await res.json())
	return true
}

