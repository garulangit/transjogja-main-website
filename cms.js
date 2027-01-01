import { useEffect, useState } from 'react'

// CMS FIMO: snapshot terbit + statistik agregat. Gagal = konten bawaan tetap tampil.
const API = import.meta.env.VITE_CMS_API_URL || 'https://staging-fimo.garulangit.my.id/api/public/cms'
let snapshotPromise = null
export function loadSnapshot() {
  snapshotPromise ??= fetch(API + '/snapshot', { signal: AbortSignal.timeout?.(8000) })
    .then(r => (r.ok ? r.json() : null)).then(snap => (snap && Array.isArray(snap.data) && snap.data.every(x => x && typeof x.kind === 'string' && x.body && typeof x.body === 'object') ? snap : null))
    .catch(() => null)
  return snapshotPromise
}
// undefined selama menunggu, [] bila tidak ada konten dari FIMO.
export function useCmsRows(kind) {
  const [rows, setRows] = useState()
  useEffect(() => {
    let alive = true
    loadSnapshot().then(snap => {
      if (!alive) return
      setRows((snap?.data ?? []).filter(x => x.kind === kind)
        .sort((a, b) => a.position - b.position))
    })
    return () => { alive = false }
  }, [kind])
  return rows
}

export function useCmsItems(kind, fallback, map) {
  const rows = useCmsRows(kind)
  return rows?.length ? rows.map(map) : fallback
}
export function track(event, feature) {
  try {
    fetch(API + '/events', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event, feature }), keepalive: true,
    }).catch(() => {})
  } catch { /* statistik tidak boleh mengganggu pengunjung */ }
}
const featureOf = hash => ({
  '#jalur': 'routes', '#tarif': 'fares', '#kartu': 'cards', '#berita': 'news',
  '#aplikasi': 'app', '#bantuan': 'help', '#komersial': 'commercial',
}[hash] || 'home')
export function startTracking() {
  track('visit', location.pathname.startsWith('/berita/') ? 'news' : featureOf(location.hash))
  addEventListener('hashchange', () => track('feature_click', featureOf(location.hash)))
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a[href]')
    if (!a) return
    if (a.href.includes('peta-jaringan')) track('feature_click', 'map')
    else if (/play\.google|apps\.apple/.test(a.href)) track('feature_click', 'app')
  })
  let searchTimer
  document.addEventListener('input', e => {
    if (!e.target.matches?.('input[type="search"], input[placeholder*="halte" i], input[placeholder*="jalur" i]')) return
    clearTimeout(searchTimer)
    searchTimer = setTimeout(() => { if (e.target.value.trim().length >= 2) track('route_search', 'routes') }, 1200)
  }, true)
}
