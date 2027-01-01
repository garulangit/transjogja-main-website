// Slug terbit dari FIMO didahulukan agar tautan tetap saat judul disunting.
function slugify(text) {
  return String(text).normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export function publishedNews(rows) {
  const slugs = new Set()
  const stories = []
  for (const row of rows) {
    const { title, body, image, date, alt, category, summary, slug } = row.body
    if (typeof title !== 'string' || !title.trim() || typeof body !== 'string' || !body.trim()) continue
    const base = slugify(slug || row.slug || row.id || title) || 'berita'
    let unique = base
    for (let i = 2; slugs.has(unique); i++) unique = base + '-' + i
    slugs.add(unique)
    stories.push({
      slug: unique, title: title.trim(), body: body.trim(),
      image: typeof image === 'string' && /^[\w-]+$/.test(image) ? image : null,
      date: typeof date === 'string' && Number.isFinite(Date.parse(date)) ? date : null,
      alt: typeof alt === 'string' ? alt : '',
      category: typeof category === 'string' ? category : '',
      summary: typeof summary === 'string' ? summary : '',
    })
  }
  return stories
}
