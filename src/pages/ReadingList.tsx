import { Catalog } from '../components/Catalog.tsx'
import { articles } from '../content/articles.ts'
import { usePageTitle } from '../lib/usePageTitle.ts'

export function ReadingList() {
  usePageTitle('阅读')
  return (
    <section>
      <p className="eyebrow">阅读</p>
      <h1>阅读</h1>
      <p className="lede">
        一篇一篇读。标题写明主题。读完回答大意、细节、作者意图、推断和词义。带下划线的词可以点开，收入生词本。稿子是改写的，不是媒体原文。
      </p>
      <Catalog
        label="阅读"
        mode="article"
        showLevel
        items={articles.map((item) => ({
          id: item.id,
          title: item.title,
          titleJa: item.titleJa,
          domain: item.topic,
          meta: `${item.minutes}`,
          to: `/reading/${item.id}`,
          blurb: item.leadZh,
          sourceZh: item.sourceZh,
          newsDate: item.newsDate,
          sceneZh: item.sceneZh,
          level: item.level,
        }))}
      />
    </section>
  )
}
