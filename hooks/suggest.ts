import type { Skill } from '../types'
import { plain } from './words'

const MOST = 8
// Words any request holds, with their accents off.
const COMMON = new Set(
  ('lam cho toi minh ban mot cai nay do voi va cua la co duoc de trong ngoai tren duoi theo tu den ' +
    'hay giup muon can nhe nha a mau dep hon moi tao sua dung su viec the nao gi ra vao len xuong ' +
    'the and for with make create new a an to of my me').split(' '),
)
const HELP: Readonly<Record<string, string>> = {
  website: 'web trang', landing: 'web trang', app: 'giao dien', anh: 'hinh', poster: 'banner to roi',
  excel: 'xlsx', word: 'docx', powerpoint: 'pptx', reel: 'video', clip: 'video', seo: 'google',
  menu: 'giao dien', nut: 'giao dien', giat: 'chuyen dong bi giat', hop: 'chi tiet 3d', facebook: 'mang xa hoi', tiktok: 'mang xa hoi video',
}

const split = (text: string): string[] => plain(text).split(/[^a-z0-9]+/).filter(Boolean)

// Vietnamese words come in pairs ("thiết kế", "tờ rơi"): a pair says far more
// than either half.
const terms = (text: string): string[] => {
  const words = split(text)
  const pairs = words.slice(1).map((word, i) => `${words[i]} ${word}`)

  return [...words.filter(word => word.length > 1 && !COMMON.has(word)), ...pairs]
}

/** The skills whose own words the request uses, pairs and rare words first. */
export const suggest = (all: readonly Skill[], request: string): Skill[] => {
  const helped = split(request).flatMap(word => terms(HELP[word] ?? ''))
  const asked = [...new Set([...terms(request), ...helped])]
  const texts = all.map(skill => new Set(terms(`${skill.id} ${skill.about}`)))
  const weight = new Map(
    asked.map(term => {
      const holders = texts.filter(text => text.has(term)).length
      const rarity = holders === 0 ? 0 : Math.log(1 + all.length / holders)

      return [term, term.includes(' ') ? rarity * 2 : rarity]
    }),
  )
  const scored = all.map((skill, i) => ({
    skill,
    score: asked.reduce(
      (sum, term) => sum + (texts[i]?.has(term) ? (weight.get(term) ?? 0) : 0),
      0,
    ),
  }))
  const best = Math.max(0, ...scored.map(one => one.score))

  return scored
    .filter(one => one.score > 0 && one.score >= best * 0.4)
    .sort((a, b) => b.score - a.score)
    .slice(0, MOST)
    .map(one => one.skill)
}
