// The paints every picture shares: glossy gradients and the shadows that lift
// a shape off its ground. A picture carries only the ones it names.

const fade = (id: string, from: string, to: string): string =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>`

const PAINTS: Readonly<Record<string, string>> = {
  rd: fade('rd', '#ff7a70', '#dc2a3c'), bl: fade('bl', '#63a9ff', '#2456e0'), gr: fade('gr', '#56dca0', '#11925c'),
  ye: fade('ye', '#ffdc6e', '#ff9f14'), pu: fade('pu', '#b195ff', '#6438ea'), pk: fade('pk', '#ffa3c6', '#ea4686'),
  te: fade('te', '#5fe0e0', '#0c94a8'), or: fade('or', '#ffb074', '#ee5f22'), dk: fade('dk', '#454f6e', '#171c2e'),
  wh: fade('wh', '#ffffff', '#e6eaf3'), gy: fade('gy', '#c9d0de', '#8d97ad'), cr: fade('cr', '#fbf5ea', '#efe3d0'),
  gl: '<linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>',
  s: '<filter id="s" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="6" stdDeviation="7" flood-color="#0b1030" flood-opacity=".32"/></filter>',
  t: '<filter id="t" x="-40%" y="-40%" width="180%" height="190%"><feDropShadow dx="0" dy="1.6" stdDeviation="1.5" flood-color="#1a1330" flood-opacity=".3"/></filter>',
}

/** An SVG document of `body`, with the paints `body` names. */
export const paint = (width: number, height: number, body: string): string => {
  const used = Object.keys(PAINTS).filter(id => body.includes(`url(#${id})`))

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">` +
    `<defs>${used.map(id => PAINTS[id]).join('')}</defs>${body}</svg>`
  )
}
