// ── NEW FILE: frontend/src/pages/ProfilePage.tsx
// ── CHANGED: abrami's pages/Profile.tsx ported onto our hash router + shell.
//    * react-router <Link>/useNavigate -> navigate()
//    * user comes from the shared auth store (useAuth), not a raw /auth/me fetch
//    * page chrome (its own header/sidebar) removed: it now renders inside our App shell
import { useEffect, useState } from 'react'
import { api, useAuth, setAccessToken, setCurrentUser } from '../utils/api'
import { navigate } from '../router'
import ProfilePosts from '../components/posts/ProfilePosts'

export default function ProfilePage() {
  const user = useAuth()
  const [postCount, setPostCount] = useState(0)

  // Not signed in? Bounce to login.
  useEffect(() => {
    if (!user) navigate('/login')
  }, [user])

  const handleLogout = async () => {
    try {
      await api('/auth/logout', { method: 'POST' })
    } catch (error) {
      console.error('Failed to logout', error)
    } finally {
      setAccessToken(null)
      setCurrentUser(null)
      navigate('/login')
    }
  }

  if (!user)
    return null

  const initials = user.username.substring(0, 2).toUpperCase()
  const handle = `@${user.username.toLowerCase().replace(/\s+/g, '')}`

  return (
    <section className="mx-auto max-w-4xl py-8 space-y-7">

      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pt-1">
        <h1 className="font-serif text-3xl sm:text-4xl tracking-tight text-[#F4F4F7] font-normal">Your profile</h1>
        <span className="text-[11px] font-semibold tracking-[0.16em] text-[#5D5E6B] uppercase">Your public presence</span>
      </div>

      <div className="bg-[#14151C] border border-[#2A2B35] rounded-xl p-5 sm:p-7 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-5 min-w-0">
            <div className="w-[72px] h-[72px] rounded-full bg-[#1A1B22] border border-[#2A2B35] flex items-center justify-center shrink-0 overflow-hidden">
              {user.avatar_url ? (
                <img src={user.avatar_url} alt={user.username} className="w-full h-full object-cover" />
              ) : (
                <span className="text-xl font-semibold tracking-wide text-[#F4F4F7]">{initials}</span>
              )}
            </div>
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="font-serif text-2xl text-[#F4F4F7] tracking-tight">{user.username}</h2>
                <span className="inline-flex items-center justify-center text-amber-500" title="Verified Member">
                  <svg className="w-[19px] h-[19px]" fill="none" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" fill="#D99B26" r="9"></circle>
                    <path d="M8.5 12.2l2.3 2.3 4.7-4.8" stroke="#14151C" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2"></path>
                  </svg>
                </span>
              </div>
              <p className="text-[14px] text-[#C4C9D5] font-normal break-all">{handle} · {user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/settings')}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] font-medium text-[#C4C9D5] bg-[#1A1B22] hover:bg-[#1E212E] border border-[#2A2B35] rounded-md transition-colors"
              type="button"
            >
              Edit profile
            </button>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] font-medium text-red-400 border border-red-500/30 hover:bg-red-500/10 rounded-md transition-colors"
              type="button"
            >
              Log out
            </button>
          </div>
        </div>

        <div className="my-5 border-t border-[#2A2B35]"></div>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[13px]">
          <div><span className="font-bold text-[#F4F4F7]">{postCount}</span><span className="text-[#9E9EA7] font-medium ml-1">posts</span></div>
          <div><span className="font-bold text-[#F4F4F7]">0</span><span className="text-[#9E9EA7] font-medium ml-1">connections</span></div>
          <div><span className="font-bold text-[#F4F4F7]">0</span><span className="text-[#9E9EA7] font-medium ml-1">followers</span></div>
        </div>
      </div>

      <div className="border-b border-[#2A2B35]">
        <nav aria-label="Tabs" className="flex space-x-7">
          <a aria-current="page" className="border-b-2 border-[#6C63FF] pb-3 px-0.5 text-[13px] font-medium text-[#6C63FF]" href="#/profile">Posts</a>
          <a className="border-b-2 border-transparent pb-3 px-0.5 text-[13px] font-medium text-[#9E9EA7] hover:text-[#F4F4F7] transition-colors" href="#/profile">About</a>
        </nav>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-1 items-start">
        <div className="lg:col-span-2">
          <ProfilePosts username={user.username} currentUserId={user.id} onCountChange={setPostCount} />
        </div>

        <div className="lg:col-span-1 space-y-5">
          <div className="bg-[#14151C] border border-[#2A2B35] rounded-xl p-6">
            <h4 className="text-[10.5px] font-semibold tracking-[0.14em] text-[#5D5E6B] uppercase">Verified expertise</h4>
            <p className="mt-3 text-[14px] font-semibold text-[#F4F4F7]">Software Engineering</p>
            <div className="mt-2.5 flex items-center gap-1.5 text-amber-500 text-[12px] font-medium">
              <svg className="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                <path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fillRule="evenodd"></path>
              </svg>
              <span>AI interview passed</span>
            </div>
            <p className="mt-3 text-[12px] text-[#9E9EA7] leading-relaxed">
              Your badge appears beside your name across posts, conversations, and connections.
            </p>
          </div>

          <div className="bg-[#14151C] border border-[#2A2B35] rounded-xl p-6">
            <h4 className="text-[14px] font-semibold text-[#F4F4F7]">More than a résumé.</h4>
            <p className="mt-2 text-[12px] text-[#9E9EA7] leading-relaxed">
              Let your work and your writing tell the story. Your profile grows with every useful contribution.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
