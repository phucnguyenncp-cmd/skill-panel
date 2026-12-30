/** Lower case without accents: "Tờ rơi" and "to roi" read the same. */
export const plain = (text: string): string =>
  text.normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/gi, 'd').toLowerCase()
