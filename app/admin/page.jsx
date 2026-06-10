'use client'
import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'

const PASSWORD = 'webahrain2025'
const SESSION_KEY = 'wb_admin_auth'

const SUPABASE_URL = 'https://csjvnbwgwcdfwirofxtz.supabase.co'
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNzanZuYndnd2NkZndpcm9meHR6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5MTQ1MzMsImV4cCI6MjA5NjQ5MDUzM30.Oz2C5inoPP0KvSf15bMJq4WncxYvfMld1Ug23NOhaDA'

const db = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

function esc(str) {
  return String(str ?? '—')
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [pw, setPw] = useState('')
  const [pwError, setPwError] = useState('')
  const [shake, setShake] = useState(false)
  const [preorders, setPreorders] = useState(null)
  const [loading, setLoading] = useState(false)
  const [fetchError, setFetchError] = useState('')

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY) === '1') {
      setAuthed(true)
    }
  }, [])

  useEffect(() => {
    if (authed) loadPreorders()
  }, [authed])

  function handleUnlock(e) {
    e.preventDefault()
    if (pw === PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, '1')
      setAuthed(true)
    } else {
      setPwError('Incorrect password.')
      setPw('')
      setShake(true)
      setTimeout(() => setShake(false), 400)
    }
  }

  async function loadPreorders() {
    setLoading(true)
    setFetchError('')
    const { data, error } = await db
      .from('preorders')
      .select('*')
      .order('created_at', { ascending: true })
    setLoading(false)
    if (error) { setFetchError(error.message); return }
    setPreorders(data || [])
  }

  function formatDate(ts) {
    if (!ts) return '—'
    return new Date(ts).toLocaleString('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    })
  }

  if (!authed) {
    return (
      <div className="min-h-dvh bg-[#0a0a0f] flex items-center justify-center p-6">
        <div className="w-full max-w-sm bg-[#111117] border border-white/[0.08] rounded-2xl p-10 text-center">
          <h1 className="font-syne text-2xl font-bold text-white mb-1">
            WEBahrain <span className="text-[#C8102E]">Admin</span>
          </h1>
          <p className="text-sm text-white/40 mb-7">Enter the admin password to continue.</p>
          <form onSubmit={handleUnlock}>
            <input
              type="password"
              value={pw}
              onChange={e => { setPw(e.target.value); setPwError('') }}
              placeholder="Password"
              autoComplete="current-password"
              className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white text-base outline-none transition-all mb-3 font-sans placeholder:text-white/25
                ${shake ? 'border-[#C8102E] animate-[shake_0.35s_ease]' : 'border-white/10 focus:border-white/30'}`}
              style={{ WebkitAppearance: 'none' }}
            />
            <button
              type="submit"
              className="w-full bg-[#C8102E] hover:opacity-85 text-white font-semibold rounded-xl py-3 transition-opacity font-sans"
            >
              Unlock
            </button>
            <p className="text-sm text-red-400 mt-3 min-h-[1.2em]">{pwError}</p>
          </form>
        </div>
        <style>{`
          @keyframes shake {
            0%,100% { transform: translateX(0); }
            25%      { transform: translateX(-6px); }
            75%      { transform: translateX(6px); }
          }
        `}</style>
      </div>
    )
  }

  return (
    <div className="min-h-dvh bg-[#0a0a0f] text-white font-sans px-4 md:px-8 py-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4 mb-8 pb-5 border-b border-white/[0.08]">
        <h1 className="font-syne text-2xl font-bold tracking-tight">
          Pre-orders <span className="text-[#C8102E]">Dashboard</span>
        </h1>
        <div className="flex items-center gap-3 flex-wrap">
          <span className="bg-[#111117] border border-white/[0.08] rounded-full px-4 py-1.5 text-sm text-white/40">
            <strong className="text-white">
              {preorders === null ? '—' : preorders.length}
            </strong>{' '}
            {preorders?.length === 1 ? 'preorder' : 'preorders'} total
          </span>
          <button
            onClick={loadPreorders}
            className="border border-white/[0.08] hover:border-white/30 hover:text-white text-white/60 rounded-lg px-3.5 py-1.5 text-sm transition-colors font-sans"
          >
            ↻ Refresh
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-white/[0.08] rounded-2xl">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-white/[0.04] border-b border-white/[0.08]">
              {['#', 'Business Name', 'Contact Name', 'Phone', 'Package / Type', 'Message / Notes', 'Date Submitted'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-[0.7rem] font-semibold uppercase tracking-widest text-white/38 whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={7} className="text-center py-12 text-white/40">
                  <div className="inline-block w-5 h-5 border-2 border-white/15 border-t-white rounded-full animate-spin mb-2" />
                  <br />Loading…
                </td>
              </tr>
            )}
            {fetchError && (
              <tr>
                <td colSpan={7} className="text-center py-12 text-red-400">{fetchError}</td>
              </tr>
            )}
            {!loading && !fetchError && preorders?.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center py-12 text-white/40">No preorders yet.</td>
              </tr>
            )}
            {!loading && preorders?.map((row, i) => (
              <tr key={row.id} className="border-b border-white/[0.04] hover:bg-white/[0.025] transition-colors">
                <td className="px-4 py-3 text-white/38 text-xs">{i + 1}</td>
                <td className="px-4 py-3 text-white/88">{esc(row.business_name)}</td>
                <td className="px-4 py-3 text-white/88">{esc(row.full_name)}</td>
                <td className="px-4 py-3 text-white/88">{esc(row.phone)}</td>
                <td className="px-4 py-3 text-white/88">{esc(row.website_type || row.package || row.plan)}</td>
                <td className="px-4 py-3 text-white/60 max-w-[260px] break-words">{esc(row.message || row.notes)}</td>
                <td className="px-4 py-3 text-white/38 text-xs whitespace-nowrap">{formatDate(row.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
