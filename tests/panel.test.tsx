import { expect, mock, test } from 'claude-code/testing'

const PANE = {
  plugin: 'skill-panel',
  component: 'Pane',
  requestId: 'skill-panel',
  props: {
    title: 'Bảng skill',
    isFocused: false,
    bodyColumns: 48,
    placement: 'dock',
    scroll: { offset: 0, bodyRows: 40 },
    view: {},
  },
} as const

const apple = { name: 'apple-design', description: 'Apple.', source: 'user' }
const LIST = [
  { name: 'compact', description: 'Compact.', source: 'builtin' },
  { name: 'code-review', description: 'Review.', source: 'builtin' },
  apple,
  { ...apple, name: 'design-skills:apple-design', source: 'plugin', plugin: 'design-skills' },
  { name: 'canva:canva-create-flyer', description: 'Flyer.', source: 'plugin', plugin: 'canva' },
]

const start = async ($: any, on: any, box = '', store: Record<string, unknown> = {}) => {
  const seen = { list: [...LIST] as any[], ran: [] as any[], filled: [] as any[], asked: [] as any[], opened: 0 }
  const clock = mock.clock(on, { now: 1_800_000_000_000 })
  mock.store(on, store)
  on('command.register', () => ({ value: { command: 'bang-skill' } }))
  on('command.list', () => ({ value: seen.list }))
  on('command.run', (_: any, e: any) => {
    seen.ran.push({ command: e.command, args: e.args })
    return { text: '' }
  })
  on('prompt.read', () => ({ value: { text: box, cursor: box.length } }))
  on('prompt.fill', (_: any, e: any) => {
    seen.filled.push({ text: e.text, mode: e.mode })
    return { isFilled: true }
  })
  on('prompt.submit', (_: any, e: any) => {
    seen.asked.push(e.text)
    return { text: e.text }
  })
  on('ui.open', () => {
    seen.opened += 1
    return { value: { isPlaced: true } }
  })
  on('ui.close', () => ({}))
  on('session.start', (_: any, e: any) => ({ cwd: e.cwd }))
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  return { seen, clock }
}

test('lists skills once, leaves plain commands out', async ($, on) => {
  await start($, on)
  for (const surface of ['terminal', 'desktop', 'vscode', 'mobile'] as const) {
    const ui = await $.ui.mount({ ...PANE, surface })
    expect(await ui.find({ key: 'run:apple-design' })).toBeDefined()
    expect(await ui.find({ type: 'Text', text: /Tổng 3 skill/ })).toBeDefined()
    expect(await ui.find({ type: 'Text', text: /By Phúc Nguyễn \(N C P\)/ })).toBeDefined()
    expect(await ui.find({ key: 'tab:canva' })).toBeDefined()
    await ui.unmount()
  }
})

test('a press runs the skill with the typed request', async ($, on) => {
  const { seen } = await start($, on)
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await ui.input({ key: 'request-0', text: 'làm trang giỏ hàng', kind: 'change' })
  await ui.press({ key: 'run:apple-design' })
  expect(seen.ran).toEqual([{ command: 'apple-design', args: 'làm trang giỏ hàng' }])
  expect(await ui.find({ key: 'request-1' })).toBeDefined()
  await ui.unmount()
})

test('with nothing typed Claude is asked about the skill, and nothing runs', async ($, on) => {
  const { seen } = await start($, on, 'bản nháp của tôi')
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await ui.press({ key: 'run:apple-design' })
  expect(seen.ran).toEqual([])
  expect(seen.asked.length).toBe(1)
  expect(seen.asked[0]).toMatch(/"apple-design"[^]*Mô tả[^]*Gợi ý[^]*muốn làm gì/)
  expect(seen.filled).toEqual([])
  await ui.unmount()
})

test('the command goes in at the caret, a space apart, and nothing runs', async ($, on) => {
  const { seen } = await start($, on, 'sửa menu')
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await ui.press({ key: 'insert:apple-design' })
  expect(seen.filled).toEqual([{ text: ' /apple-design ', mode: 'insert' }])
  expect(seen.ran).toEqual([])
  expect(seen.asked).toEqual([])
  await ui.unmount()
})

test('in an empty chat box the command starts the line', async ($, on) => {
  const { seen } = await start($, on)
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await ui.press({ key: 'insert:apple-design' })
  expect(seen.filled[0]?.text).toBe('/apple-design ')
  await ui.unmount()
})

test('a skill installed later shows by itself, as new', async ($, on) => {
  const { seen, clock } = await start($, on)
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await ui.find({ key: 'run:my-skill' })).toBeUndefined()
  seen.list.push({ name: 'my-skill', description: 'Does it.', source: 'user' })
  await clock.advance(31_000)
  await ui.press({ key: 'tab:new' })
  expect(await ui.find({ key: 'run:my-skill' })).toBeDefined()
  await ui.unmount()
})

test('search ignores accents; a shelf opens; a star pins', async ($, on) => {
  await start($, on)
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await ui.press({ key: 'tab:canva' })
  await ui.press({ key: 'pin:canva:canva-create-flyer' })
  await ui.press({ key: 'tab:pin' })
  expect(await ui.find({ key: 'run:canva:canva-create-flyer' })).toBeDefined()
  await ui.input({ key: 'search-0', text: 'to roi', kind: 'change' })
  expect(await ui.find({ key: 'run:canva:canva-create-flyer' })).toBeDefined()
  expect(await ui.find({ key: 'run:apple-design' })).toBeUndefined()
  await ui.unmount()
})

test('closed by hand, it stays closed in the next chat', async ($, on) => {
  const { seen } = await start($, on, '', { isClosed: true })
  expect(seen.opened).toBe(0)
})

test('the desktop draws a picture card, and the card itself asks about the skill', async ($, on) => {
  const { seen } = await start($, on)
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await ui.find({ type: 'Svg' })).toBeDefined()
  await ui.press({ key: 'open:apple-design' })
  expect(seen.asked[0]).toMatch(/apple-design/)
  await ui.unmount()
})

test('every shelf draws with a long list, narrow and wide', async ($, on) => {
  const { seen, clock } = await start($, on)
  for (const id of ['cad', 'print3d', 'vercel:queues', 'figma-use', 'pdf', 'seo', 'zzz', 'caveman', 'run', 'logo-design', 'gsap', 'skill-creator']) {
    for (let i = 0; i < 6; i += 1) {
      seen.list.push({ name: i === 0 ? id : `${id}-${i}`, description: 'Một mô tả khá dài. Rồi câu hai.', source: 'user' })
    }
  }
  await clock.advance(31_000)
  for (const bodyColumns of [18, 30, 48, 110]) {
    const ui = await $.ui.mount({ ...PANE, props: { ...PANE.props, bodyColumns }, surface: 'desktop' })
    for (const tab of ['new', 'web', 'brand', 'motion', '3d', 'idea', 'docs', 'canva', 'seo', 'code', 'claude', 'other']) {
      await ui.press({ key: `tab:${tab}` })
      expect(await ui.find({ type: 'Svg' })).toBeDefined()
    }
    await ui.unmount()
  }
})

test('the request itself suggests skills, and a shelf leaves the suggestion', async ($, on) => {
  const { seen, clock } = await start($, on)
  seen.list.push({ name: 'logo-design', description: 'Logos.', source: 'user' })
  await clock.advance(31_000)
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await ui.press({ key: 'tab:canva' })
  await ui.input({ key: 'request-0', text: 'làm logo cho tiệm nail', kind: 'submit' })
  expect(await ui.find({ key: 'run:logo-design' })).toBeDefined()
  expect(await ui.find({ key: 'run:canva:canva-create-flyer' })).toBeUndefined()
  await ui.press({ key: 'tab:canva' })
  expect(await ui.find({ key: 'run:logo-design' })).toBeUndefined()
  await ui.press({ key: 'run:canva:canva-create-flyer' })
  expect(seen.ran[0]?.args).toBe('làm logo cho tiệm nail')
  await ui.unmount()
})

test('a long shelf comes a page at a time, and another shelf starts over', async ($, on) => {
  const { seen, clock } = await start($, on)
  for (let i = 10; i < 40; i += 1) {
    seen.list.push({ name: `canva:thing-${i}`, description: 'Does it.', source: 'plugin', plugin: 'canva' })
  }
  await clock.advance(31_000)
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await ui.press({ key: 'tab:canva' })
  expect(await ui.find({ key: 'run:canva:thing-39' })).toBeUndefined()
  await ui.press({ key: 'more' })
  await ui.press({ key: 'more' })
  expect(await ui.find({ key: 'run:canva:thing-39' })).toBeDefined()
  expect(await ui.find({ key: 'more' })).toBeUndefined()
  await ui.press({ key: 'tab:pin' })
  await ui.press({ key: 'tab:canva' })
  expect(await ui.find({ key: 'run:canva:thing-39' })).toBeUndefined()
  await ui.unmount()
})

test('the first opening asks for a name, keeps it, and lets it change', async ($, on) => {
  await start($, on)
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await ui.find({ type: 'Text', text: /Bạn tên gì/ })).toBeDefined()
  await ui.input({ key: 'name', text: '  Chị  Lan ', kind: 'submit' })
  expect(await ui.find({ type: 'Text', text: /^Chị Lan muốn em "hầu hạ" gì!$/ })).toBeDefined()
  expect(await ui.find({ key: 'name' })).toBeUndefined()
  await ui.press({ key: 'name:edit' })
  await ui.press({ key: 'name:skip' })
  expect(await ui.find({ type: 'Text', text: /^Chị Lan muốn/ })).toBeDefined()
  await ui.unmount()
})

test('a kept name is used at once; a passed one is not asked again', async ($, on) => {
  await start($, on, '', { name: '' })
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await ui.find({ key: 'name' })).toBeUndefined()
  expect(await ui.find({ type: 'Text', text: /Bạn muốn làm gì/ })).toBeDefined()
  await ui.unmount()
})
