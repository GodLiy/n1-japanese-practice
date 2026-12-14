import type { Domain } from '../types.ts'

export const sceneOrder = ['年末年始', '窗口・手续', '医疗', '住房・搬家', '通信・快递', '日常购物・服务', '职场'] as const

const sceneById: Record<string, string> = {
  L23: '窗口・手续',
  L24: '窗口・手续',
  L25: '窗口・手续',
  L30: '窗口・手续',
  L46: '窗口・手续',
  L57: '窗口・手续',
  L65: '窗口・手续',
  L66: '窗口・手续',
  L67: '窗口・手续',
  R11: '窗口・手续',
  R12: '窗口・手续',
  R13: '窗口・手续',
  R20: '窗口・手续',
  R25: '窗口・手续',
  R28: '窗口・手续',
  R29: '窗口・手续',
  R30: '窗口・手续',
  R31: '窗口・手续',
  S13: '窗口・手续',
  S14: '窗口・手续',
  S15: '窗口・手续',
  S21: '窗口・手续',
  S27: '窗口・手续',
  P09: '窗口・手续',
  P15: '窗口・手续',
  P21: '窗口・手续',
  A09: '窗口・手续',
  A28: '窗口・手续',
  L26: '医疗',
  L47: '医疗',
  L56: '医疗',
  L76: '医疗',
  R14: '医疗',
  R21: '医疗',
  R24: '医疗',
  R32: '医疗',
  S24: '医疗',
  S30: '医疗',
  P18: '医疗',
  A23: '医疗',
  L27: '住房・搬家',
  L28: '住房・搬家',
  L33: '住房・搬家',
  L38: '住房・搬家',
  L48: '住房・搬家',
  R03: '住房・搬家',
  R15: '住房・搬家',
  R16: '住房・搬家',
  R17: '住房・搬家',
  R19: '住房・搬家',
  R22: '住房・搬家',
  R27: '住房・搬家',
  R36: '住房・搬家',
  S16: '住房・搬家',
  P11: '住房・搬家',
  A10: '住房・搬家',
  A11: '住房・搬家',
  A13: '住房・搬家',
  L35: '通信・快递',
  L36: '通信・快递',
  L77: '通信・快递',
  R18: '通信・快递',
  R33: '通信・快递',
  S17: '通信・快递',
  S18: '通信・快递',
  P12: '通信・快递',
  A12: '通信・快递',
  A18: '通信・快递',
  L31: '职场',
  L37: '职场',
  L58: '职场',
  L78: '职场',
  R23: '职场',
  R26: '职场',
  R34: '职场',
  R35: '职场',
  P22: '职场',
  A32: '职场',
}

export function sceneFor(id: string, domain: Domain | undefined, existing?: string): string | undefined {
  if (existing) return existing
  return sceneById[id] ?? (domain === 'workplace' ? '职场' : undefined)
}

export function applyScene<T extends { id: string; sceneZh?: string; domain?: Domain; topic?: Domain }>(items: T[]): T[] {
  return items.map((item) => {
    const sceneZh = sceneFor(item.id, item.domain ?? item.topic, item.sceneZh)
    if (!sceneZh || item.sceneZh === sceneZh) return item
    return { ...item, sceneZh }
  })
}
