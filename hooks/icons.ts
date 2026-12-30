import { paint } from './paint'

const g = (id: string): string => `url(#${id})`
const lift = (body: string): string => `<g filter="url(#t)">${body}</g>`
const line = (d: string, stroke: string, width: number): string =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`

// A glossy little object a shelf, on a 64 grid; each sits on a cream tile.
const OBJECTS: Readonly<Record<string, string>> = {
  pin:
    lift(`<path d="M32 13l5.9 12 13.2 1.9-9.5 9.3 2.2 13.1L32 43.1l-11.8 6.2 2.2-13.1-9.5-9.3L26.1 25z" fill="${g('ye')}" stroke="${g('ye')}" stroke-width="2.5" stroke-linejoin="round"/>`) +
    `<path d="M32 13l0 30.1-11.8 6.2 2.2-13.1-9.5-9.3L26.1 25z" fill="#fff" opacity=".28"/>`,
  new:
    lift(`<rect x="16" y="29" width="32" height="21" rx="4" fill="${g('rd')}"/><rect x="13" y="21" width="38" height="10" rx="3.5" fill="${g('rd')}"/><path d="M28 21h8v29h-8z" fill="${g('ye')}"/>`) +
    lift(`<path d="M32 21c-3-9-14-9-12-3 1 3 7 3 12 3zM32 21c3-9 14-9 12-3-1 3-7 3-12 3z" fill="${g('ye')}"/>`) +
    `<rect x="15" y="22.5" width="34" height="3" rx="1.5" fill="#fff" opacity=".35"/>`,
  web:
    lift(`<rect x="11" y="15" width="40" height="31" rx="5" fill="${g('wh')}"/><path d="M11 20a5 5 0 0 1 5-5h30a5 5 0 0 1 5 5v3H11z" fill="${g('bl')}"/>`) +
    `<circle cx="16.5" cy="19" r="1.5" fill="#fff"/><circle cx="21" cy="19" r="1.5" fill="#fff" opacity=".7"/>` +
    `<rect x="15.5" y="27.5" width="14" height="14" rx="2.5" fill="${g('ye')}"/><rect x="33" y="28" width="13" height="3" rx="1.5" fill="#9fb0d0"/><rect x="33" y="33.5" width="9" height="3" rx="1.5" fill="#c9d3e6"/>` +
    lift(`<path d="M38 34l15 6.2-6.3 2.5-2.7 6.3z" fill="${g('rd')}" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>`),
  brand:
    lift(`<path d="M32 12l11 17c2 4-1 10-4.5 14h-13C22 39 19 33 21 29z" fill="${g('bl')}"/>`) +
    `<path d="M32 12v17M32 12L21 29c-2 4 1 10 4.5 14H32V34z" fill="#fff" opacity=".25"/>${line('M32 14v16', '#fff', 1.6)}<circle cx="32" cy="32.5" r="3.2" fill="#fff"/>` +
    lift(`<rect x="23" y="43.5" width="18" height="7" rx="2.5" fill="${g('or')}"/>`) + `<rect x="24.5" y="44.7" width="15" height="2" rx="1" fill="#fff" opacity=".4"/>`,
  motion:
    lift(`<rect x="12" y="25" width="40" height="25" rx="5" fill="${g('rd')}"/><path d="M12.5 22.5L49 12.8l2 7.2-36.5 9.7z" fill="${g('dk')}"/>`) +
    `<path d="M20 20.6l5 5.1M29 18.2l5 5.1M38 15.8l5 5.1" stroke="#fff" stroke-width="3.4"/>` +
    lift(`<circle cx="32" cy="38" r="8" fill="${g('wh')}"/>`) + `<path d="M29.8 33.9l6.8 4.1-6.8 4.1z" fill="#dc2a3c"/>`,
  '3d':
    lift(`<path d="M32 12l18 9.5-18 9.5-18-9.5z" fill="${g('ye')}"/><path d="M14 21.5L32 31v21L14 42.5z" fill="${g('or')}"/><path d="M50 21.5L32 31v21l18-9.5z" fill="${g('rd')}"/>`) +
    line('M14.8 22L32 31l17.2-9M32 31v20', '#ffe9c4', 1.3) + `<path d="M32 14l13 7-8 4.2-13-7z" fill="#fff" opacity=".35"/>`,
  idea:
    lift(`<path d="M32 11c9 0 15 6.5 15 14.5 0 7-5.5 9.5-6.5 16h-17C22.5 35 17 32.5 17 25.5 17 17.5 23 11 32 11z" fill="${g('ye')}"/>`) +
    line('M27.5 28l4.5 4 4.5-4M32 32v9', '#fff4cf', 2.2) + `<ellipse cx="25" cy="20.5" rx="3" ry="5" fill="#fff" opacity=".6" transform="rotate(28 25 20.5)"/>` +
    lift(`<rect x="24" y="42.5" width="16" height="5" rx="2.5" fill="${g('bl')}"/><rect x="26.5" y="48" width="11" height="4.5" rx="2.2" fill="${g('bl')}"/>`),
  docs:
    lift(`<rect x="25" y="12" width="25" height="33" rx="4" fill="${g('gr')}" transform="rotate(8 37 28)"/>`) +
    lift(`<path d="M18 15h15l9 9v23a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V19a4 4 0 0 1 4-4z" fill="${g('bl')}"/><path d="M33 15l9 9h-6a3 3 0 0 1-3-3z" fill="#cfe2ff"/>`) +
    line('M20 30h16M20 36h16M20 42h10', '#fff', 2.4),
  canva:
    lift(`<rect x="11" y="15" width="38" height="32" rx="5" fill="${g('wh')}"/>`) + `<rect x="14.5" y="18.5" width="31" height="25" rx="3" fill="${g('te')}"/><circle cx="23" cy="26" r="3.6" fill="${g('ye')}"/><path d="M14.5 40l9-9 7 7 6-5.5 9 8.5v-.5a3 3 0 0 1-3 3h-25a3 3 0 0 1-3-3z" fill="${g('gr')}"/>` +
    lift(`<path d="M52.5 18.5l3 3L42 38l-4.5-4.5z" fill="${g('or')}"/><path d="M37.5 33.5L42 38c-1 6-6 7.5-11 7 3-2 2.5-8 6.5-11.5z" fill="${g('pu')}"/>`),
  figma:
    lift(`<circle cx="22.5" cy="22.5" r="9" fill="${g('rd')}"/><rect x="34" y="14" width="17" height="17" rx="4.5" fill="${g('bl')}"/><rect x="14" y="34" width="17" height="17" rx="4.5" fill="${g('ye')}"/><path d="M42.5 34l9.5 16.5H33z" fill="${g('gr')}" stroke="${g('gr')}" stroke-width="2" stroke-linejoin="round"/>`) +
    `<ellipse cx="20" cy="18.5" rx="4" ry="2.5" fill="#fff" opacity=".45"/><rect x="36" y="16" width="13" height="4" rx="2" fill="#fff" opacity=".35"/><rect x="16" y="36" width="13" height="4" rx="2" fill="#fff" opacity=".4"/>`,
  seo:
    lift(`<rect x="12" y="35" width="7.5" height="15" rx="2.5" fill="${g('ye')}"/><rect x="22" y="29" width="7.5" height="21" rx="2.5" fill="${g('or')}"/><rect x="42" y="33" width="7.5" height="17" rx="2.5" fill="${g('gr')}"/>`) +
    lift(`<path d="M41.5 34.5l9.5 10" stroke="${g('rd')}" stroke-width="6.5" stroke-linecap="round"/><circle cx="34" cy="25" r="12.5" fill="${g('bl')}"/>`) +
    `<circle cx="34" cy="25" r="8.6" fill="#dff0ff"/><path d="M28 24a6.5 6.5 0 0 1 6-5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>${line('M29.5 28.5l3.2-3.5 2.6 2 3.6-4.500', '#2456e0', 2)}`,
  code:
    lift(`<rect x="11" y="14" width="42" height="35" rx="6" fill="${g('dk')}"/>`) + `<circle cx="17.5" cy="20" r="1.7" fill="#ff6b60"/><circle cx="23" cy="20" r="1.7" fill="#ffc94a"/><circle cx="28.5" cy="20" r="1.7" fill="#4fd68d"/>` +
    line('M19 29l6 5.5-6 5.500', '#5fe08e', 3.2) + line('M30 41h12', '#ffcf5c', 3.2) + `<path d="M11 20a6 6 0 0 1 6-6h30a6 6 0 0 1 6 6v4H11z" fill="#fff" opacity=".07"/>`,
  vercel:
    lift(`<path d="M20 45a10 10 0 0 1-1-19.9A14 14 0 0 1 45.5 24 10.6 10.6 0 0 1 45 45z" fill="${g('wh')}"/>`) +
    `<path d="M19 26.5A14 14 0 0 1 44 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>` +
    lift(`<path d="M32 25l10 11h-6v14.5h-8V36h-6z" fill="${g('rd')}" stroke="${g('rd')}" stroke-width="1.5" stroke-linejoin="round"/>`),
  claude:
    lift(`<path d="M19 14h26a7 7 0 0 1 7 7v15a7 7 0 0 1-7 7H32l-10 8.5V43h-3a7 7 0 0 1-7-7V21a7 7 0 0 1 7-7z" fill="${g('or')}"/>`) +
    `<rect x="15" y="16" width="34" height="8" rx="4" fill="#fff" opacity=".25"/><circle cx="23" cy="29" r="2.8" fill="#fff"/><circle cx="32" cy="29" r="2.8" fill="#fff"/><circle cx="41" cy="29" r="2.8" fill="#fff"/>`,
  other:
    lift(`<rect x="13" y="13" width="17" height="17" rx="5" fill="${g('bl')}"/><rect x="34" y="13" width="17" height="17" rx="5" fill="${g('gr')}"/><rect x="13" y="34" width="17" height="17" rx="5" fill="${g('ye')}"/>`) +
    lift(`<circle cx="42.5" cy="42.5" r="9.5" fill="${g('rd')}"/>`) + line('M42.5 38v9M38 42.5h9', '#fff', 2.8),
}

/** The shelf's object on its cream tile; the open shelf's tile has a gold rim. */
export const shelfIcon = (id: string, isOpen: boolean): string =>
  paint(
    64,
    64,
    `<rect x="3" y="3" width="58" height="58" rx="16" fill="${g('cr')}"${isOpen ? ' stroke="#ff9f14" stroke-width="3.5"' : ''}/>` +
      (OBJECTS[id] ?? OBJECTS.other ?? ''),
  )

export const SHELF_IDS = Object.keys(OBJECTS)
