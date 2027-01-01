import React, { useEffect, useState } from 'react'
import { useCmsRows } from './cms'
import { publishedNews } from './articles'
import { links, news, serviceUpdate } from './service'
import { routes } from './routes'
import { Badge, Icon } from './Icons'
import './news.css'

function useNews() {
  const rows = useCmsRows('news')
  if (!rows) return null
  const published = publishedNews(rows)
  return published.length ? published : news
}

function Photo({ story, full = false }) {
  const [failed, setFailed] = useState(false)
  const fallback = failed || !story.image
  return <div className={full ? 'article-photo' : 'story-thumb'}>
    <img src={fallback ? '/galeri/06.webp' : '/media/' + story.image + '.webp'}
      alt={full && !fallback ? story.alt : ''} loading={full ? 'eager' : 'lazy'}
      onError={fallback ? undefined : () => setFailed(true)} />
  </div>
}

function Meta({ story }) {
  return <div className="story-meta">
    <span>{story.category || 'Berita'}</span>
    {story.date && <time dateTime={story.date}>
      {new Date(story.date).toLocaleDateString('id-ID', { dateStyle: 'long', timeZone: 'Asia/Jakarta' })}
    </time>}
  </div>
}

function Headline({ story, lead = false }) {
  return <a className={lead ? 'lead-story' : 'headline'} href={'/berita/' + story.slug}>
    <Photo story={story} />
    <div>
      <Meta story={story} />
      <h3>{story.title}</h3>
      {lead && <>
        <p>{story.summary || story.body.split('\n')[0]}</p>
        <span className="read-story">Baca selengkapnya <Icon name="arrow" size={16} /></span>
      </>}
    </div>
  </a>
}

export function News() {
  const [lead, ...others] = useNews() ?? news
  const [expanded, setExpanded] = useState(false)
  return <section id="berita" aria-labelledby="news-title">
    <div className="wrap bulletin">
      <div className="news-heading">
        <h2 id="news-title">Berita</h2>
        <a className="inline" href={links.instagram.href} target="_blank" rel="noreferrer">
          Instagram Trans Jogja <Icon name="external" size={16} />
        </a>
      </div>
      <div className="stories">
        <Headline story={lead} key={lead.slug} lead />
        {others.length > 0 && <div className="headlines">
          {(expanded ? others : others.slice(0, 3)).map(story =>
            <Headline key={story.slug} story={story} />)}
          {others.length > 3 && <button className="more" aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Tampilkan lebih sedikit' : 'Semua berita'} <Icon name="expand" />
          </button>}
        </div>}
      </div>
    </div>
  </section>
}

function CopyLink() {
  const [message, setMessage] = useState('')
  useEffect(() => {
    if (!message) return
    const timeout = setTimeout(() => setMessage(''), 3500)
    return () => clearTimeout(timeout)
  }, [message])

  async function copy() {
    try {
      await navigator.clipboard.writeText(location.href)
      setMessage('Tautan disalin')
    } catch {
      setMessage('Salin dari bilah alamat')
    }
  }
  return <button type="button" className="inline" onClick={copy}>
    <Icon name="link" size={16} /><span aria-live="polite">{message || 'Salin tautan'}</span>
  </button>
}

function RouteChanges({ changes }) {
  return <div className="changes">
    {changes.map(({ id, title, body }) => {
      const route = routes.find(item => item.id === id)
      return <section key={id}>
        {route ? <Badge route={route} /> : <b className="badge inactive">{id}</b>}
        <div>
          <h2>{title}</h2>
          <p>{body}</p>
          <a className="inline" href={route ? '/?jalur=' + id + '#detail' : '/#jalur'}>
            {route ? 'Lihat halte jalur ' + id : 'Cari halte'} <Icon name="arrow" size={16} />
          </a>
        </div>
      </section>
    })}
  </div>
}

export function Article({ slug }) {
  const stories = useNews()
  const story = stories?.find(item => item.slug === slug) ||
    (slug === serviceUpdate.slug ? serviceUpdate : null)
  const related = stories?.filter(item => item.slug !== slug).slice(0, 3)

  useEffect(() => {
    const title = story?.title ?? (stories ? 'Berita tidak ditemukan' : 'Berita')
    document.title = title + ' — Trans Jogja'
    if (story) {
      document.querySelector('meta[name="description"]').content = (story.summary || story.body).slice(0, 160)
    }
  }, [story, stories])

  return <main className="wrap article-page">
    <div className="article-tools">
      <a className="inline" href="/#berita"><Icon name="arrow" size={16} /> Semua berita</a>
      {story && <CopyLink />}
    </div>
    {!story ? <div role="status">
      <h1>{stories ? 'Berita tidak ditemukan' : 'Memuat berita…'}</h1>
      {stories && <p>Berita ini belum tersedia. Kembali ke daftar berita untuk melihat informasi lainnya.</p>}
    </div> : <div className="article-layout">
      <article>
        <Meta story={story} />
        <h1>{story.title}</h1>
        <Photo story={story} full />
        <div className="article-text">
          {story.body.split(/\n\s*\n/).map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          {story.changes && <RouteChanges changes={story.changes} />}
        </div>
      </article>
      {related?.length > 0 && <section className="related">
        <h2>Berita lainnya</h2>
        {related.map(item => <Headline key={item.slug} story={item} />)}
      </section>}
    </div>}
  </main>
}
