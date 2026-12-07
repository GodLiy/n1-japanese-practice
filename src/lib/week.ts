/** Items added in the week of 2026-12-07. Update these floors on the next content week. */
const weekFloor: Record<string, number> = { L: 69, S: 28, R: 32, P: 22, A: 29 }

export function isThisWeek(id: string): boolean {
  const match = /^(L|S|R|P|A)(\d+)$/.exec(id)
  if (!match) return false
  const floor = weekFloor[match[1] ?? '']
  return floor != null && Number(match[2]) >= floor
}

/** December and January use 南天. From February, the mark returns to 寒椿. */
export function isNantenSeason(date = new Date()): boolean {
  const month = date.getMonth() + 1
  return month === 12 || month === 1
}

/** Shown beside「本周新增」from 12/20 through 1/7. */
export function yearEndGreeting(date = new Date()): string | null {
  const month = date.getMonth() + 1
  const day = date.getDate()
  if (month === 12 && day >= 20) return 'よいお年を'
  if (month === 1 && day <= 7) return 'あけましておめでとうございます'
  return null
}
