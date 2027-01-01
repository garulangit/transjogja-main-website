import test from 'node:test'
import assert from 'node:assert/strict'
import { routes, stops, connections, mapUrl, searchRoutes } from './routes.js'
import { sequences } from './sequences.js'
import { publishedNews } from './articles.js'

const route = id => routes.find(r => r.id === id)
const results = term => searchRoutes(term).results.map(item => item.route.id)
const ids = id => route(id).path.map(stop => stop.id)

test('Jaringan 2027 memuat putaran lengkap dan hanya titik terlayani', () => {
  assert.deepEqual(routes.map(r => r.id), [
    '1A', '1B', '2A', '2B', '3A', '3B', '4', '5A', '5B', '6', '8', '9', '10', '12', '13', '14', '15', 'L1',
  ])
  assert.deepEqual(new Set(Object.keys(sequences)), new Set(routes.map(r => r.id)))
  const used = new Set()
  for (const r of routes) {
    assert.ok(r.path.length > 1)
    assert.equal(r.path[0].id, r.path.at(-1).id)
    for (const stop of r.path) {
      assert.ok(stop.name)
      used.add(stop.id)
    }
  }
  assert.deepEqual(used, new Set(stops.keys()))
  assert.equal(used.size, 502)
  assert.equal([...stops.values()].filter(mapUrl).length, 495)
  assert.ok(!stops.has('p2-150')) // Pasar Telo hanya dilayani jalur 11 sebelumnya
})

test('Setiap pilihan transit memakai titik fisik yang sama dan dapat dipilih balik', () => {
  for (const stop of stops.values()) {
    const serving = routes.filter(r => r.path.some(s => s.id === stop.id))
    for (const source of serving) {
      const actual = connections(stop.id, source.id)
      assert.deepEqual(actual.map(r => r.id), serving.filter(r => r !== source).map(r => r.id))
      for (const target of actual) assert.ok(connections(stop.id, target.id).includes(source))
    }
  }
  assert.equal(connections('p2-473', '1A').length, 8)
  assert.ok(connections('p2-473', '1A').includes(route('8')))
  assert.ok(connections('p2-143', '4').includes(route('10')))
  assert.ok(connections('p2-462', '12').includes(route('1A')))
  assert.deepEqual(connections('p2-381', '1B').map(r => r.id), ['2A'])
  assert.deepEqual(connections('p2-383', '1B').map(r => r.id), ['2B'])
  for (const stop of stops.values()) {
    if (stop.id.startsWith('p2-')) continue
    assert.equal(mapUrl(stop), null)
    assert.equal(connections(stop.id).length, 1)
  }
})

test('Koreksi arah 1B, 4 dan 12 sesuai peta operasional', () => {
  assert.deepEqual(ids('1B').slice(13,17), ['p2-528', 'dprd-ke-ngabean', 'p2-383', 'p2-523'])
  assert.deepEqual(ids('1B').slice(34,38), ['p2-522', 'p2-382', 'p2-381', 'dprd-ke-adisutjipto'])
  assert.deepEqual(ids('4').slice(13,20), [143,144,145,148,496,494,454].map(n => 'p2-' + n))
  assert.deepEqual(ids('4').slice(39,44), [146,388,387,460,520].map(n => 'p2-' + n))
  assert.ok(!ids('4').includes('p2-462'))
  assert.equal(ids('12')[0], 'p2-344')
  assert.deepEqual(ids('12').slice(26,32), ['panti-rapih-ke-kridosono', 'korem-ke-kridosono',
    'p2-466', 'p2-462', 'p2-465', 'p2-204'])
  assert.ok(!ids('12').includes('p2-451'))
  for (const id of ['1B', '4', '12']) assert.equal(route(id).minutes, null)
})

test('Penugasan armada 2027 unik dan sesuai ralat', () => {
  const buses = routes.flatMap(r => r.fleet)
  assert.equal(buses.length, 107)
  assert.equal(new Set(buses).size, 107)
  assert.deepEqual(route('2A').fleet, [70, 71, 72, 73, 127, 128])
  assert.deepEqual(route('2B').fleet, [33, 34, 35, 36, 37, 38, 39, 41])
  assert.deepEqual(route('4').fleet, [65, 66, 67, 68])
  assert.deepEqual(route('12').fleet, [117, 118, 119, 120, 124, 125, 126])
  assert.deepEqual(route('L1').fleet, [])
})

test('Nomor jalur, nomor lambung, kode lama dan nama halte dibedakan', () => {
  for (const r of routes) {
    assert.deepEqual(results(r.id), [r.id])
    for (const n of r.fleet) assert.deepEqual(results('bus ' + n), [r.id])
  }
  assert.ok(searchRoutes('jalur 11').inactive)
  assert.deepEqual(results('11'), [])
  assert.deepEqual(results('bus 11'), ['1A'])
  assert.deepEqual(results('4A'), ['4'])
  assert.deepEqual(results('4B'), ['4'])
  assert.ok(results('SMPN 11').includes('2B'))
  const via = searchRoutes('Cik Di Tiro').results.find(item => item.route.id === '12')
  assert.equal(via.via, 'Jl. Cik Di Tiro')
  assert.equal(via.match, undefined)
  assert.ok(results('GBI Nyutran').includes('4'))
  assert.ok(results('Hotel Akur').includes('1B'))
  assert.ok(results('Jl. Mataram').includes('1B'))
  assert.ok(!results('Terminal Condongcatur').includes('12'))
})

test('Setiap berita FIMO punya slug unik, termasuk konten lama tanpa ID', () => {
  const body = { title: 'Info rute #4', body: 'Informasi perjalanan', date: 'tanggal salah' }
  const news = publishedNews([{body}, {body}, {body: {...body, slug:'jadwal'}}, {body: {}}])
  assert.deepEqual(news.map(n => n.slug), ['info-rute-4', 'info-rute-4-2', 'jadwal'])
  assert.equal(news[0].date, null)
})
