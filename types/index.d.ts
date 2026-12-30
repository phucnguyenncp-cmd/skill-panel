export type Skill = {
  /** What runs it, without the slash. */
  id: string
  /** What the row shows. */
  title: string
  about: string
  group: string
  isNew: boolean
}

declare module 'claude-code' {
  interface PluginState {
    'skill-panel': {
      skills: Shaped<Skill[]>
      pins: Shaped<string[]>
      tab: Shaped<string>
      query: Shaped<string>
      request: Shaped<string>
      round: Shaped<number>
      searchRound: Shaped<number>
      hint: Shaped<string>
      pages: Shaped<number>
      name: Shaped<string>
      isNaming: Shaped<boolean>
      last: Shaped<string>
    }
  }
}
