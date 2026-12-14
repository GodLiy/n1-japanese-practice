import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Hanko } from './Hanko.tsx'
import { sceneOrder } from '../content/scenes.ts'
import { domainLabel, domainOrder, levelLabel } from '../lib/labels.ts'
import { useStore } from '../lib/useStore.ts'
import { isThisWeek } from '../lib/week.ts'
import type { ArticleLevel, Domain, Mode } from '../types.ts'

export type CatalogEntry = {
  id: string
  title: string
  titleJa?: string
  domain: Domain
  meta: string
  to: string
  blurb: string
  sourceZh?: string
  newsDate?: string
  sceneZh?: string
  level?: ArticleLevel
}

function byDate(items: CatalogEntry[]): CatalogEntry[] {
  const dated = items.filter((item) => item.newsDate).sort((a, b) => (b.newsDate ?? '').localeCompare(a.newsDate ?? ''))
  return [...dated, ...items.filter((item) => !item.newsDate)]
}

export function Catalog({
  mode,
  items,
  label,
  showLevel = false,
}: {
  mode: Mode
  items: CatalogEntry[]
  label: string
  showLevel?: boolean
}) {
  const { getRecord } = useStore()
  const [params] = useSearchParams()
  const present = domainOrder.filter((domain) => items.some((item) => item.domain === domain))
  const [domain, setDomain] = useState<Domain | 'all'>('all')
  const [query, setQuery] = useState('')
  const [week, setWeek] = useState(() => params.get('week') === '1')
  const [level, setLevel] = useState<ArticleLevel | 'all'>('all')
  const needle = query.trim().toLowerCase()
  const visible = useMemo(
    () =>
      items.filter((item) => {
        if (week && !isThisWeek(item.id)) return false
        if (domain !== 'all' && item.domain !== domain) return false
        if (showLevel && level !== 'all' && item.level !== level) return false
        if (!needle) return true
        const hay = `${item.title} ${item.titleJa ?? ''} ${item.blurb} ${item.meta} ${item.sourceZh ?? ''} ${item.sceneZh ?? ''} ${item.newsDate ?? ''}`.toLowerCase()
        return hay.includes(needle)
      }),
    [items, domain, needle, week, level, showLevel],
  )
  const groups = useMemo(() => {
    const topics = new Map<Domain, CatalogEntry[]>()
    const scenes = new Map<string, CatalogEntry[]>()
    const loose: CatalogEntry[] = []
    for (const item of visible) {
      if (item.sceneZh) {
        const list = scenes.get(item.sceneZh) ?? []
        list.push(item)
        scenes.set(item.sceneZh, list)
        continue
      }
      if (item.domain === 'daily') {
        loose.push(item)
        continue
      }
      const list = topics.get(item.domain) ?? []
      list.push(item)
      topics.set(item.domain, list)
    }
    const out: { key: string; heading: string; items: CatalogEntry[] }[] = []
    for (const topic of domainOrder) {
      const rows = topics.get(topic)
      if (!rows?.length) continue
      out.push({ key: topic, heading: `${label} › ${domainLabel[topic]}`, items: byDate(rows) })
    }
    for (const scene of sceneOrder) {
      const rows = scenes.get(scene)
      if (!rows?.length) continue
      out.push({ key: scene, heading: `${label} › ${scene}`, items: rows })
    }
    for (const [scene, rows] of scenes) {
      if ((sceneOrder as readonly string[]).includes(scene)) continue
      out.push({ key: scene, heading: `${label} › ${scene}`, items: rows })
    }
    if (loose.length) out.push({ key: 'daily', heading: `${label} › 生活`, items: loose })
    return out
  }, [visible, label])

  return (
    <div className="catalog">
      <label className="search">
        <span>搜索</span>
        <input
          type="search"
          value={query}
          placeholder="标题、场景或出处"
          aria-label={`搜索${label}`}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <div className="chips" role="tablist" aria-label="按主题筛选">
        <button type="button" className={!week && domain === 'all' ? 'chip is-on' : 'chip'} onClick={() => { setWeek(false); setDomain('all') }}>
          全部
        </button>
        <button type="button" className={week ? 'chip is-on' : 'chip'} aria-pressed={week} onClick={() => setWeek((value) => !value)}>
          本周新增
        </button>
        {present.map((item) => (
          <button key={item} type="button" className={domain === item ? 'chip is-on' : 'chip'} onClick={() => setDomain(item)}>
            {domainLabel[item]}
          </button>
        ))}
      </div>
      {showLevel ? (
        <div className="chips" aria-label="按难度筛选">
          <button type="button" className={level === 'all' ? 'chip is-on' : 'chip'} onClick={() => setLevel('all')}>全部难度</button>
          <button type="button" className={level === 'n1' ? 'chip is-on' : 'chip'} onClick={() => setLevel('n1')}>N1</button>
          <button type="button" className={level === 'n1plus' ? 'chip is-on' : 'chip'} onClick={() => setLevel('n1plus')}>N1 以后</button>
        </div>
      ) : null}
      {groups.map((group) => (
        <section key={group.key} className="catalog-group">
          <h2>{group.heading}</h2>
          <ul className="item-list">
            {group.items.map((item) => {
              const record = getRecord(mode, item.id)
              const done = (record?.attempts ?? 0) > 0
              const rowClass = ['item-row', item.sceneZh ? 'is-life' : '', done ? 'is-done' : ''].filter(Boolean).join(' ')
              return (
                <li key={item.id}>
                  <Link to={item.to} className={rowClass}>
                    {done ? <Hanko /> : null}
                    <span className="item-kicker">
                      {item.sceneZh ?? domainLabel[item.domain]}
                      {item.level ? ` · ${levelLabel[item.level]}` : ''} · {item.meta}
                      {item.newsDate ? ` · ${item.newsDate}` : ''}
                    </span>
                    <span className="item-title">{item.title}</span>
                    {item.titleJa ? <span className="item-ja jp-ui">{item.titleJa}</span> : null}
                    <span className="item-blurb">{item.blurb}</span>
                    <span className="item-score num">{record ? `最好 ${record.best}` : '未练习'}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
      {visible.length === 0 ? <p className="muted">没有符合的篇目。换一个主题，或改一下搜索。</p> : null}
    </div>
  )
}
