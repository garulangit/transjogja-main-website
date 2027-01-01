import { network } from './network.js'
import { sequences } from './sequences.js'

// Peta Transport for Yogyakarta (2026) dan perubahan trayek 2027.
// Sumber baru untuk 1B, 4 dan 12 tidak mencantumkan selang waktu.
// Nomor, asal, tujuan, estimasi selang waktu (menit), warna.
const services = [
  ['1A', 'Prambanan', 'Malioboro', 11, '#e93d46'],
  ['1B', 'Adisutjipto', 'Ngabean', null, '#f4a2a6'],
  ['2A', 'Condongcatur', 'XT Square', 21, '#1a94da'],
  ['2B', 'Condongcatur', 'XT Square', 16, '#a0cfeb'],
  ['3A', 'Giwangan', 'Condongcatur', 12, '#e46c00'],
  ['3B', 'Giwangan', 'Condongcatur', 12, '#ffae66'],
  ['4', 'Giwangan', 'Condongcatur', null, '#67ac08'],
  ['5A', 'Jombor', 'Janti', 25, '#723c9b'],
  ['5B', 'Jombor', 'Adisutjipto', 25, '#c3a0dd'],
  ['6', 'Gamping', 'Malioboro', 20, '#5c4238'],
  ['8', 'Jombor', 'Malioboro', 15, '#27458a'],
  ['9', 'Giwangan', 'Jombor', 20, '#40b7b6'],
  ['10', 'Gamping', 'Kusumanegara', 20, '#f8c530'],
  ['12', 'Pakem', 'Kridosono', null, '#a14d02'],
  ['13', 'Godean', 'Malioboro', 30, '#bd9e3e'],
  ['14', 'Adisutjipto', 'Pakem', 60, '#467800'],
  ['15', 'Palbapang', 'Malioboro', 10, '#99667b'],
  ['L1', 'Jombor', 'Malioboro', 45, '#b13583'],
]

// Penugasan menurut ralat AMI dan JTT. Bus cadangan dan OFF tidak ditampilkan.
const fleet = {
  '1A': [11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
  '1B': [21, 22, 23, 24, 25, 26, 27],
  '2A': [70, 71, 72, 73, 127, 128],
  '2B': [33, 34, 35, 36, 37, 38, 39, 41],
  '3A': [42, 43, 44, 46, 47, 48, 49, 50, 51, 53],
  '3B': [54, 56, 58, 59, 60, 61, 62, 63, 64],
  '4': [65, 66, 67, 68],
  '5A': [69, 74, 75, 76],
  '5B': [77, 78, 79, 80],
  '6': [86, 87, 88, 89],
  '8': [92, 93, 94, 108, 109, 112],
  '9': [97, 98, 99, 100, 110, 111],
  '10': [90, 95, 96, 105, 106, 107],
  '12': [117, 118, 119, 120, 124, 125, 126],
  '13': [101, 102, 103, 104],
  '14': [114, 115],
  '15': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
}

// Label per arah pada peta baru. Simpan nama lama agar pencarian lama tetap
// menemukan titik yang sama tanpa menyatukan dua sisi jalan.
const labels = {
  '1B': { 18: 'Transmart', 424: 'Hotel Akur', 534: 'RS Harjolukito' },
  '4': { 506: 'GBI Nyutran' },
  '12': {
    279: 'Superindo Kaliurang', 280: 'Superindo Kaliurang',
    312: 'Gardu PLN Kentungan', 313: 'Gardu PLN Kentungan',
    316: 'Kapanewon Ngaglik', 317: 'Kapanewon Ngaglik',
    341: 'RS Panti Nugroho', 342: 'SMPN 4 Pakem', 349: 'Biologi UGM', 354: 'Vokasi UGM',
  },
}
const directory = new Map(network.map(stop => [stop.id, stop]))
export const routes = services.map(([id, origin, destination, minutes, color]) => {
  const [loop] = sequences[id]
  const path = loop.stops.map(key => {
    const stop = directory.get(key)
    const label = labels[id]?.[key.slice(3)]
    return label ? { ...stop, name: label, previousName: stop.name } : stop
  })
  return {
    id, origin, destination, minutes, color, path,
    fleet: fleet[id] ?? [],
    direction: loop.direction,
    darkLabel: !['5A', '6', '8', '12', '14', '15', 'L1'].includes(id)
  }
})

// Hanya hitung titik yang dilayani. ID lama tetap tersimpan di direktori.
export const stops = new Map(routes.flatMap(route => route.path.map(stop => [stop.id, directory.get(stop.id)])))

// Gunakan ID titik, bukan nama halte. Dua sisi jalan bisa memiliki nama yang sama.
export function connections(stopId, currentId) {
  return routes.filter(route => route.id !== currentId &&
    route.path.some(stop => stop.id === stopId))
}

export function mapUrl({ lat, lon }) {
  return lat != null && lon != null
    ? 'https://www.google.com/maps/search/?api=1&query=' + lat + ',' + lon
    : null
}

function normalize(text) {
  return text.toLowerCase().replace(/[^a-z0-9]/g, '')
}

// Ruas yang dilalui bukan otomatis halte, jadi tidak diberi pin atau transit.
const corridors = {
  '1B': ['Park & Ride Adisutjipto', 'Jl. Ipda Tut Harsono', 'Jl. Kenari', 'Jl. Cendana', 'Balai Kota'],
  '4': ['Jl. Taman Siswa', 'Jl. Gejayan', 'Jl. Timoho', 'Jl. Doktor Sutomo'],
  '12': ['Jl. Kaliurang', 'Jl. Cik Di Tiro', 'Jl. Persatuan', 'Jl. Terban', 'Jl. Yos Sudarso'],
}

export function searchRoutes(query) {
  const term = normalize(query).replace(/^jalur(?=\d|l1)/, '')
  const bus = term.match(/^(?:bus|lambung)(\d+)$/)?.[1]
  const legacy = term === '4a' || term === '4b'
  const exact = routes.find(route => normalize(route.id) === (legacy ? '4' : term))
  if (term === '11') return { term, results: [], inactive: true }
  if (exact) return { term, results: [{ route: exact }], legacy }
  if (bus) {
    const assigned = routes.filter(route => route.fleet.includes(Number(bus)))
    return { term, results: assigned.map(route => ({ route })), bus }
  }

  const results = []
  for (const route of routes) {
    const match = term && route.path.find(stop =>
      normalize(stop.name).includes(term) ||
      (stop.previousName && normalize(stop.previousName).includes(term)))
    const via = term && !match && corridors[route.id]?.find(name => normalize(name).includes(term))
    if (!term || normalize(route.id).startsWith(term) || match || via ||
        normalize(route.origin + route.destination).includes(term)) {
      results.push({ route, match, via })
    }
  }
  return { results, term }
}
