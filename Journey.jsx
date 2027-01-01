import React, { useEffect, useRef, useState } from 'react'
import { routes, connections, mapUrl, stops, searchRoutes } from './routes'
import { Badge, Icon } from './Icons'

function StopLink({ stop }) {
  const href = mapUrl(stop)
  if (!href) return <span>{stop.name}</span>
  return <a className="stop-link" href={href} target="_blank" rel="noreferrer"
    aria-label={'Buka ' + stop.name + ' di Google Maps'}>
    {stop.name} <Icon name="external" size={16} />
  </a>
}

function serviceInfo(route) {
  if (route.id === 'L1') return 'Cek ketersediaan di aplikasi'
  return route.minutes ? 'Setiap ±' + route.minutes + ' menit' : route.fleet.length + ' bus · Rute 2027'
}

function RouteDetail({ selection, select, onClose }) {
  const { route, stopId, from } = selection
  const focusIndex = route.path.findIndex(stop => stop.id === stopId)
  const article = useRef(null)
  const target = useRef(null)

  useEffect(() => {
    const el = target.current || article.current
    el.focus({ preventScroll: true })
    el.scrollIntoView({ block: target.current ? 'center' : 'start' })
  }, [selection])

  return <article id="detail" ref={article} tabIndex={-1} style={{ '--route': route.color }}>
    <div className="detail-heading">
      <Badge route={route} />
      <div>
        <h3>{route.origin} – {route.destination}</h3>
        <p>{serviceInfo(route)}</p>
      </div>
      <button className="icon-btn" onClick={onClose} aria-label="Tutup detail jalur"><Icon name="close" /></button>
    </div>
    <div className="detail-grid">
      <aside>
        <h4>Urutan perjalanan</h4>
        <strong>{route.direction}</strong>
        {route.fleet.length > 0 && <div className="fleet">
          <h5><Icon name="bus" size={16} /> Nomor lambung</h5>
          <ul>{route.fleet.map(n => <li key={n}>{n}</li>)}</ul>
        </div>}
        <p>Pilih halte bertanda panah untuk membuka Maps. Pilih nomor jalur lain untuk berpindah di titik yang sama.</p>
        <p>Beberapa halte dilewati lebih dari sekali. Cek arah bus sebelum naik.</p>
        <a className="inline" href="/peta-jaringan.pdf" target="_blank" rel="noreferrer">Cek peta jaringan <Icon name="external" size={16} /></a>
      </aside>
      <ol className="timeline">
        {route.path.map((stop, index) => {
          const active = index === focusIndex
          const other = connections(stop.id, route.id)
          return <li key={stop.id + '-' + index} className={other.length ? 'interchange' : ''}
            ref={active ? target : null} id={active ? 'transfer' : undefined} tabIndex={-1}>
            <div>
              {active && <small>{from ? 'Pindah dari jalur ' + from : 'Halte pilihan'}</small>}
              <StopLink stop={stop} />
              {index === 0 && <em>Awal putaran</em>}
              {index === route.path.length - 1 && <em>Akhir putaran</em>}
              {index > 0 && index < route.path.length - 1 && other.length > 0 && <em>Halte transit</em>}
            </div>
            {other.length > 0 && <div className="options">{other.map(next =>
              <button key={next.id} aria-label={'Pindah ke ' + next.id + ' di ' + stop.name}
                onClick={() => select({ route: next, stopId: stop.id, from: route.id })}>
                <Badge route={next} />
              </button>
            )}</div>}
          </li>
        })}
      </ol>
    </div>
    <button className="inline" onClick={onClose}><Icon name="up" size={16} /> Kembali ke daftar</button>
  </article>
}

function RouteCard({ route, onClick, active, match, via }) {
  return <button className="route-card" aria-pressed={active} onClick={onClick} style={{ '--route': route.color }}>
    <Badge route={route} />
    <span>
      <strong>{route.origin} – {route.destination}</strong>
      <em>{match ? 'Via ' + match.name : via ? 'Melalui ' + via : serviceInfo(route)}</em>
    </span>
    <Icon name="down" size={16} />
  </button>
}

function resultLabel({ term, results, legacy, inactive, bus }) {
  if (inactive) return 'Jalur 11 tidak beroperasi. Cari nama halte untuk melihat jalur lain.'
  if (legacy) return 'Jalur 4A dan 4B kini menjadi jalur 4. Periksa kembali urutan halte.'
  if (bus) return results.length ? 'Nomor lambung ' + bus + ' terdaftar di jalur berikut.'
    : 'Nomor lambung tidak ditemukan dalam daftar bus yang bertugas.'
  if (!term) return routes.length + ' jalur · ' + stops.size + ' titik pemberhentian'
  return results.length ? results.length + ' jalur ditemukan' : 'Jalur tidak ditemukan. Coba nama halte atau nomor lain.'
}

export function Journey({ selection, select, query, setQuery, children }) {
  const [expanded, setExpanded] = useState(false)
  const input = useRef(null)
  const searchResult = searchRoutes(query)
  const { term, results } = searchResult
  const visible = expanded || term ? results : results.slice(0, 6)

  function search(value) {
    setQuery(value)
    setExpanded(false)
    select(null)
  }

  function closeDetail() {
    select(null)
    input.current.focus({ preventScroll: true })
    document.getElementById('jalur').scrollIntoView()
  }

  return <section id="jalur" className="wrap">
    <div className="finder">
      <h2>Rute dan halte</h2>
      <label className="search">
        <Icon name="search" size={20} />
        <input id="cari" ref={input} type="search" aria-label="Cari jalur atau halte" aria-description="Ketik bus diikuti nomor lambung, misalnya bus 72."
          placeholder="Cari jalur, halte, atau bus 72" value={query}
          onChange={event => search(event.target.value)} />
      </label>
    </div>
    <a className="service-change" href="/berita/perubahan-rute-2027">
      <Icon name="transfer" />
      <span><strong>Perubahan rute 2027</strong> Jalur 1B, 4 dan 12 berubah. Jalur 11 tidak beroperasi.</span>
      <Icon name="arrow" />
    </a>
    <div className="popular">
      {['Malioboro 1', 'Stasiun Lempuyangan', 'GSP UGM'].map(name =>
        <button key={name} aria-pressed={query === name} onClick={() => search(query === name ? '' : name)}>{name}</button>)}
    </div>
    <p className="result" role="status">{resultLabel(searchResult)}</p>
    <div className="cards">{visible.map(({ route, match, via }) =>
      <RouteCard key={route.id} route={route} active={selection?.route === route}
        match={match} via={via} onClick={() => select({ route, stopId: match?.id })} />
    )}</div>
    {!term && <button className="more" aria-expanded={expanded} onClick={() => {
      setExpanded(!expanded)
      if (expanded) document.getElementById('jalur').scrollIntoView()
    }}>
      {expanded ? 'Tampilkan lebih sedikit' : 'Lihat semua ' + routes.length + ' jalur'} <Icon name="expand" size={16} />
    </button>}
    {selection && <RouteDetail selection={selection} select={select} onClose={closeDetail} />}
    {children}
  </section>
}
