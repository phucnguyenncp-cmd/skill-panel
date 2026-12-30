import { atom, read, update } from 'claude-code'
import type { CommandInfo, EngineInterface, Register } from 'claude-code'

import type { Skill } from '../types'
import { picture, sceneOf } from './art'
import { BUILTIN_SKILLS, DEFAULT_PINS, describe, GROUPS } from './catalog'
import { shelfIcon } from './icons'
import { suggest } from './suggest'
import { plain } from './words'

const PANE = 'skill-panel'
const TITLE = 'Bảng skill'
const COMMAND = 'bang-skill'
const AUTHOR_LINE = 'By Phúc Nguyễn (N C P)'
const NAME_MAX = 40
const NEW_FOR_MS = 3 * 24 * 60 * 60 * 1000
const REFRESH_MS = 30_000
// The desktop asks for the whole pane again at every notch of the wheel, so a
// long shelf drawn whole makes scrolling stick: cards come a page at a time.
const PAGE = 12
const ICON = 56
// What Claude reads when a skill is picked with no task typed: it answers with
// the skill's card and a question, and runs nothing yet.
const askAbout = (skill: Skill): string =>
  [
    `Tôi vừa chọn skill "${skill.id}" trong Bảng Skill (${skill.about}).`,
    'Khoan chạy skill. Hãy giới thiệu ngắn gọn, dễ hiểu theo mẫu:',
    '- **Tên skill**',
    '- **Mô tả:** skill này làm được gì',
    '- **Gợi ý:** 3 việc skill này làm được ngay trong đoạn chat này, dựa trên việc chúng ta đang làm. ' +
      'Nếu đoạn chat còn mới, hãy gợi ý những việc thường dùng nhất.',
    'Cuối cùng, hỏi tôi muốn làm gì với skill này. Khi tôi trả lời, hãy dùng đúng skill đó để làm. ' +
      `Nếu bạn không tự gọi được skill, hãy đưa tôi lệnh /${skill.id} để tôi gõ.`,
  ].join('\n')

const skills = atom({ plugin: 'skill-panel', key: 'skills' } as const, [], { shape: 's1' })
const pins = atom({ plugin: 'skill-panel', key: 'pins' } as const, [], { shape: 's1' })
const tab = atom({ plugin: 'skill-panel', key: 'tab' } as const, 'pin', { shape: 's1' })
const query = atom({ plugin: 'skill-panel', key: 'query' } as const, '', { shape: 's1' })
const request = atom({ plugin: 'skill-panel', key: 'request' } as const, '', { shape: 's1' })
const round = atom({ plugin: 'skill-panel', key: 'round' } as const, 0, { shape: 's1' })
const searchRound = atom({ plugin: 'skill-panel', key: 'searchRound' } as const, 0, { shape: 's1' })
const hint = atom({ plugin: 'skill-panel', key: 'hint' } as const, '', { shape: 's1' })
const pages = atom({ plugin: 'skill-panel', key: 'pages' } as const, 1, { shape: 's1' })
const name = atom({ plugin: 'skill-panel', key: 'name' } as const, '', { shape: 's1' })
const isNaming = atom({ plugin: 'skill-panel', key: 'isNaming' } as const, false, { shape: 's1' })
const last = atom({ plugin: 'skill-panel', key: 'last' } as const, '', { shape: 's1' })

const bareName = (id: string): string => id.slice(id.lastIndexOf(':') + 1)

const strings = (value: unknown): string[] | undefined =>
  Array.isArray(value) ? value.filter(one => typeof one === 'string') : undefined

const isSkill = (command: CommandInfo): boolean =>
  command.name !== COMMAND &&
  command.plugin !== PANE &&
  (command.source !== 'builtin' || BUILTIN_SKILLS.has(command.name))

/** One row a skill: the copy on this computer stands for the account's. */
const withoutCopies = (list: CommandInfo[]): CommandInfo[] => {
  const own = new Map(
    list.filter(one => one.source === 'user').map(one => [one.name, one.description]),
  )
  const seen = new Set<string>()

  return list.filter(one => {
    const bare = bareName(one.name)
    const isCopy =
      one.source === 'plugin' &&
      own.has(bare) &&
      (own.get(bare) === one.description || one.name === `${bare}:${bare}`)
    if (isCopy || seen.has(one.name)) {
      return false
    }
    seen.add(one.name)

    return true
  })
}

const refresh = async ($: EngineInterface): Promise<void> => {
  const found = withoutCopies((await $.command.list()).filter(isSkill))
  if (found.length === 0) {
    return
  }

  const now = await $.clock.now()
  const stored = await $.store.get('firstSeen')
  const before = (stored ?? {}) as Record<string, number>
  // The first look at a computer's skills makes none of them new.
  const stamp = stored === undefined ? 0 : now
  const fresh = found.filter(one => before[one.name] === undefined)
  const firstSeen = { ...before }
  for (const one of fresh) {
    firstSeen[one.name] = stamp
  }
  if (fresh.length > 0) {
    await $.store.set('firstSeen', firstSeen)
  }

  const names = found.map(one => bareName(one.name))
  const next: Skill[] = found
    .map(one => {
      const bare = bareName(one.name)
      const isShared = names.filter(name => name === bare).length > 1

      return {
        id: one.name,
        title: isShared ? one.name : bare,
        ...describe(one.name, one.description),
        isNew: now - (firstSeen[one.name] ?? 0) < NEW_FOR_MS,
      }
    })
    .sort((a, b) => a.title.localeCompare(b.title))

  if (JSON.stringify(next) !== JSON.stringify(await read($, skills))) {
    await update($, skills, () => next)
  }
}

const loadPins = async ($: EngineInterface): Promise<void> => {
  const saved = strings(await $.store.get('pins')) ?? [...DEFAULT_PINS]
  await update($, pins, () => saved)
}

/** The name is asked once: an empty one kept says the person passed. */
const loadName = async ($: EngineInterface): Promise<void> => {
  const saved = await $.store.get('name')
  await update($, name, () => (typeof saved === 'string' ? saved : ''))
  await update($, isNaming, () => typeof saved !== 'string')
}

const saveName = async ($: EngineInterface, typed: string): Promise<void> => {
  const next = typed.trim().replace(/\s+/g, ' ').slice(0, NAME_MAX)
  await $.store.set('name', next)
  await update($, name, () => next)
  await update($, isNaming, () => false)
}

const togglePin = async ($: EngineInterface, id: string): Promise<void> => {
  // Another chat's panel may have changed them since this one loaded.
  const now = strings(await $.store.get('pins')) ?? [...DEFAULT_PINS]
  const next = now.includes(id) ? now.filter(one => one !== id) : [...now, id]
  await $.store.set('pins', next)
  await update($, pins, () => next)
}

/** "Dùng": the task typed in the panel runs at once; with none, Claude asks. */
const runSkill = async ($: EngineInterface, skill: Skill): Promise<void> => {
  const typed = (await read($, request)).trim()
  await update($, hint, () => '')
  await update($, last, () => (typed === '' ? `Claude sẽ hỏi bạn về ${skill.title}…` : `Đang dùng ${skill.title}…`))

  const failed = async (error: unknown): Promise<void> => {
    await update($, last, () => '')
    $.ui.toast(`Không dùng được ${skill.title}: ${String(error)}`)
  }
  // Both settle long after the press, so neither is waited for.
  if (typed === '') {
    void $.prompt.submit({ text: askAbout(skill), asUser: true }).catch(failed)

    return
  }
  await update($, request, () => '')
  await update($, round, n => n + 1)
  void $.command.run({ command: skill.id, args: typed }).catch(failed)
}

/** "Gắn lệnh": writes the skill's command where the chat box's caret stands. */
const insertCommand = async ($: EngineInterface, skill: Skill): Promise<void> => {
  const { text, cursor } = await $.prompt.read()
  const needsGap = cursor > 0 && !/\s/.test(text[cursor - 1] ?? ' ')
  const { isFilled } = await $.prompt.fill({
    text: `${needsGap ? ' ' : ''}/${skill.id} `,
    mode: 'insert',
  })
  if (!isFilled) {
    $.ui.toast(`Chưa gắn được lệnh. Bạn gõ /${skill.id} vào ô chat nhé.`)
  }
}

const tileWidth = (width: number, across: number): number =>
  Math.floor((width - (across - 1)) / across)

const openShelf = async ($: EngineInterface, id: string): Promise<void> => {
  await update($, tab, () => id)
  await update($, pages, () => 1)
  await update($, hint, () => '')
  if ((await read($, query)) !== '') {
    await update($, query, () => '')
    // A new key: the field forgets what was typed in it.
    await update($, searchRound, n => n + 1)
  }
}

const search = async ($: EngineInterface, value: string): Promise<void> => {
  await update($, query, () => value)
  await update($, pages, () => 1)
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: COMMAND,
      description: 'Mở bảng skill cạnh đoạn chat',
      immediate: true,
    })
    const started = await next(e)

    await loadPins($)
    await loadName($)
    await update($, query, () => '')
    await update($, pages, () => 1)
    await update($, hint, () => '')
    await update($, last, () => '')
    await refresh($)
    $.clock.every(REFRESH_MS, () => void refresh($))
    if ((await $.store.get('isClosed')) !== true) {
      void $.ui.open({ id: PANE, title: TITLE })
    }

    return started
  })

  on('command.run', { command: COMMAND }, async $ => {
    await $.store.set('isClosed', false)
    await loadPins($)
    await loadName($)
    await refresh($)
    await $.ui.open({ id: PANE, title: TITLE })

    return { text: 'Đã mở bảng skill.' }
  })

  on('ui.close', { id: PANE }, async ($, e, next) => {
    if (e.origin.kind === 'person') {
      await $.store.set('isClosed', true)
    }

    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    await update($, last, () => '')

    return next(e)
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const ui = $.ui.resolve(e)
    const { Box, Button, Input, Text } = ui
    // Pictures and cards are the desktop's; elsewhere a Button is its label.
    const Svg = e.surface === 'desktop' && 'Svg' in ui ? ui.Svg : undefined
    const all = await read($, skills)
    const pinned = await read($, pins)
    const picked = await read($, tab)
    const wanted = (await read($, query)).trim()
    const turn = await read($, round)
    const searchTurn = await read($, searchRound)
    const asked = await read($, hint)
    const running = await read($, last)
    const called = await read($, name)
    const asksName = await read($, isNaming)
    const limit = PAGE * (await read($, pages))

    const shelves = [
      { id: 'pin', title: 'Hay dùng', list: all.filter(skill => pinned.includes(skill.id)) },
      { id: 'new', title: 'Mới', list: all.filter(skill => skill.isNew) },
      ...GROUPS.map(([id, title]) => ({ id, title, list: all.filter(one => one.group === id) })),
    ].filter(shelf => shelf.id === 'pin' || shelf.list.length > 0)
    const shelf = shelves.find(one => one.id === picked) ?? shelves[0]

    const words = plain(wanted).split(/\s+/).filter(Boolean)
    const mode = wanted !== '' ? 'search' : asked !== '' ? 'hint' : 'shelf'
    const shown = {
      shelf: () => shelf?.list ?? [],
      hint: () => suggest(all, asked),
      search: () =>
        all.filter(skill => {
          const text = plain(`${skill.id} ${skill.about}`)

          return words.every(word => text.includes(word))
        }),
    }[mode]()
    const heading = {
      shelf: shelf?.title ?? '',
      hint: 'Skill hợp với yêu cầu của bạn',
      search: `Kết quả cho "${wanted}"`,
    }[mode]
    const nothing = {
      shelf: 'Chưa ghim skill nào. Hãy chọn một mục ở trên, rồi bấm ☆ ở skill hay dùng để ghim vào đây.',
      hint: 'Chưa thấy skill nào hợp. Hãy chọn một mục ở trên.',
      search: 'Không có skill nào khớp. Thử một từ khác, ví dụ "web" hoặc "ảnh".',
    }[mode]

    const width = Math.max(20, e.props.bodyColumns)
    const across = Math.min(4, Math.max(width >= 42 ? 2 : 1, Math.floor((width + 1) / 30)))
    const cardWidth = Math.floor((width - (across - 1)) / across)

    const star = (skill: Skill) => (
      <Button
        key={`pin:${skill.id}`}
        label={pinned.includes(skill.id) ? '★' : '☆'}
        plain
        onPress={() => togglePin($, skill.id)}
      />
    )
    const actions = (skill: Skill) => (
      <Box flexDirection="row" flexWrap="wrap" gap="xs">
        <Button key={`run:${skill.id}`} onPress={() => runSkill($, skill)}>
          Dùng
        </Button>
        <Button key={`insert:${skill.id}`} onPress={() => insertCommand($, skill)}>
          Gắn lệnh
        </Button>
      </Box>
    )
    const caption = (skill: Skill) => (
      <Box flexDirection="column">
        <Text weight="semibold" wrap="truncate-end">
          {skill.title}
          {skill.isNew && <Text color="success"> Mới</Text>}
        </Text>
        <Text size="footnote" dimColor maxLines={2}>
          {skill.about}
        </Text>
      </Box>
    )

    const card = (skill: Skill) =>
      Svg !== undefined && (
        <Box
          key={`card:${skill.id}`}
          flexDirection="column"
          justifyContent="space-between"
          width={cardWidth}
          borderStyle="round"
          borderColor="promptBorder"
          hover={{ borderColor: 'suggestion' }}
        >
          <Button
            key={`open:${skill.id}`}
            label={`Dùng ${skill.title}: ${skill.about}`}
            plain
            onPress={() => runSkill($, skill)}
          >
            <Box flexDirection="column" gap="sm">
              <Svg
                source={picture(skill.id, skill.group)}
                alt={`Hình minh họa ${sceneOf(skill.id, skill.group)}`}
              />
              <Box paddingX="sm">{caption(skill)}</Box>
            </Box>
          </Button>
          <Box
            flexDirection="row"
            justifyContent="space-between"
            alignItems="center"
            paddingX="sm"
            paddingBottom="sm"
          >
            {actions(skill)}
            {star(skill)}
          </Box>
        </Box>
      )

    const row = (skill: Skill) => (
      <Box flexDirection="row" justifyContent="space-between" alignItems="center" gap={1}>
        <Box flexDirection="column" flexGrow={1} flexShrink={1}>
          {caption(skill)}
        </Box>
        <Box flexDirection="row" gap={1} flexShrink={0}>
          {star(skill)}
          {actions(skill)}
        </Box>
      </Box>
    )

    // As few rows of tiles as fit, each row full but the last.
    let rows = 1
    while (rows < shelves.length && tileWidth(width, Math.ceil(shelves.length / rows)) < 13) {
      rows += 1
    }
    const tile = tileWidth(width, Math.ceil(shelves.length / rows))

    const tiles = Svg !== undefined && (
      <Box flexDirection="row" flexWrap="wrap" gap={1} rowGap="sm">
        {shelves.map(one => {
          const isLit = mode === 'shelf' && one.id === shelf?.id

          return (
            <Button
              key={`tab:${one.id}`}
              label={`${one.title}, ${one.list.length} skill`}
              plain
              onPress={() => openShelf($, one.id)}
            >
              <Box
                key={`tile:${one.id}`}
                flexDirection="column"
                alignItems="center"
                gap="xs"
                width={tile}
                paddingY="xs"
              >
                <Svg source={shelfIcon(one.id, isLit)} alt={one.title} width={ICON} height={ICON} />
                <Text size="footnote" weight={isLit ? 'semibold' : 'medium'} dimColor={!isLit} wrap="truncate-end">
                  {one.title}
                </Text>
              </Box>
            </Button>
          )
        })}
      </Box>
    )

    const tabs = (
      <Box flexDirection="row" flexWrap="wrap" gap="xs">
        {shelves.map(one => (
          <Button
            key={`tab:${one.id}`}
            label={one.title}
            variant={mode === 'shelf' && one.id === shelf?.id ? 'primary' : 'secondary'}
            onPress={() => openShelf($, one.id)}
          />
        ))}
      </Box>
    )

    return (
      <Box flexDirection="column" gap="lg">
        <Box flexDirection="column" gap="sm">
          {asksName ? (
            <Box flexDirection="column" gap="sm">
              <Text size="title" weight="semibold">
                Chào bạn! Bạn tên gì?
              </Text>
              <Input
                key="name"
                placeholder={called === '' ? 'Ví dụ: Anh Nam đẹp trai' : called}
                submitLabel="Lưu tên"
                onSubmit={value => saveName($, value.trim() === '' ? called : value)}
              />
              <Button key="name:skip" plain onPress={() => saveName($, called)}>
                {called === '' ? 'Bỏ qua' : 'Giữ tên cũ'}
              </Button>
            </Box>
          ) : (
            <Box flexDirection="row" justifyContent="space-between" alignItems="center" gap={1}>
              <Text size="title" weight="semibold">
                {called === '' ? 'Bạn muốn làm gì?' : `${called} muốn em "hầu hạ" gì!`}
              </Text>
              <Button key="name:edit" plain onPress={() => update($, isNaming, () => true)}>
                {called === '' ? 'Thêm tên' : 'Đổi tên'}
              </Button>
            </Box>
          )}
          <Input
            key={`request-${turn}`}
            placeholder="Ví dụ: làm logo cho tiệm nail. Để trống thì Claude sẽ hỏi bạn."
            submitLabel="Gợi ý skill"
            rows={2}
            onInput={value => void update($, request, () => value)}
            onSubmit={async value => {
              await update($, request, () => value)
              await update($, hint, () => value.trim())
              await update($, pages, () => 1)
            }}
          />
          {running !== '' && <Text color="success">{running}</Text>}
        </Box>

        {all.length === 0 && <Text dimColor>Đang tải danh sách skill…</Text>}
        {all.length > 0 && (tiles || tabs)}

        {all.length > 0 && (
          <Box
            flexDirection="row"
            flexWrap="wrap"
            justifyContent="space-between"
            alignItems="center"
            gap="sm"
          >
            <Box flexDirection="row" alignItems="center" gap="sm">
              <Text size="heading" weight="semibold">
                {heading}
              </Text>
              <Text size="footnote" dimColor tabular>
                {shown.length}
              </Text>
            </Box>
            <Input
              key={`search-${searchTurn}`}
              placeholder="Tìm theo tên hoặc việc"
              submitLabel="Tìm"
              onInput={value => search($, value)}
              onSubmit={value => search($, value)}
            />
          </Box>
        )}
        {all.length > 0 && shown.length === 0 && <Text dimColor>{nothing}</Text>}

        {Svg === undefined ? (
          shown.slice(0, limit).map(row)
        ) : (
          <Box flexDirection="row" flexWrap="wrap" alignItems="stretch" gap={1}>
            {shown.slice(0, limit).map(card)}
          </Box>
        )}
        {shown.length > limit && (
          <Button key="more" onPress={() => update($, pages, n => n + 1)}>
            Xem thêm {Math.min(PAGE, shown.length - limit)} skill
          </Button>
        )}
        {all.length > 0 && (
          <Box flexDirection="column" gap="xs">
            <Text size="footnote" dimColor>
              Tổng {all.length} skill, tự cập nhật. Gõ /{COMMAND} để mở lại bảng.
            </Text>
            <Text size="footnote" weight="semibold">
              {AUTHOR_LINE}
            </Text>
          </Box>
        )}
      </Box>
    )
  })
}
