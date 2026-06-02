/**
 * Источник данных для промо-блока.
 *
 * Чтобы добавить нового автора — просто добавьте объект в массив AUTHORS.
 * Ничего в логике анимации менять не нужно: движок сам подстроится
 * под количество обложек и под формат (`horizontal` / `vertical`).
 *
 * Поля автора:
 *   id          — уникальный ключ (для React-подобной переотрисовки / отладки)
 *   handle      — текст ссылки в адресной строке
 *   avatar      — { palette: [c1, c2], scene } — описывает «фон» аватарки
 *   type        — 'horizontal' (16:9) | 'vertical' (9:16, Shorts)
 *   thumbnails  — массив обложек:
 *                   title   — крупный кликбейт-текст
 *                   accent  — основной цвет фона
 *                   accent2 — второй цвет градиента
 *                   tag     — необязательная подпись-плашка
 *
 * Аватарки и обложки рисуются кодом (SVG/CSS) — никаких внешних картинок,
 * поэтому index.html открывается напрямую и ничего не «битое».
 */

window.AUTHORS = [
  {
    id: 'rick',
    handle: 'youtu.be/gO0bvT_smdM',
    avatar: { src: 'assets/avatar1.png' },
    type: 'horizontal',
    thumbnails: [
      { bgSrc: 'assets/horiz1.png', title: '$1,000,000', tag: 'IN THE VAULT', accent: '#1d2b3a', accent2: '#0b1622' },
      { bgSrc: 'assets/horiz2.png', title: 'MY ROUTINE', tag: 'DAY IN A LIFE', accent: '#caa15a', accent2: '#7a5a1e' },
      { bgSrc: 'assets/horiz3.png', title: 'TOTAL RESET', tag: 'NIGHT SHIFT', accent: '#10131a', accent2: '#000000' },
    ],
  },
  {
    id: 'leo',
    handle: 'youtu.be/gO0bvT_smdM',
    avatar: { src: 'assets/avatar1.png' },
    type: 'vertical',
    thumbnails: [
      { bgSrc: 'assets/vert1.png', title: 'TIME', tag: 'WAKE UP', accent: '#b13838', accent2: '#5e1414' },
      { bgSrc: 'assets/vert2.png', title: 'CHANGE', tag: 'NOW', accent: '#d8b400', accent2: '#7a6500' },
      { bgSrc: 'assets/vert3.png', title: 'MORNING', tag: '5AM', accent: '#2f6f5e', accent2: '#143229' },
    ],
  },
  {
    id: 'max',
    handle: 'youtu.be/gO0bvT_smdM',
    avatar: { src: 'assets/avatar1.png' },
    type: 'horizontal',
    thumbnails: [
      { bgSrc: 'assets/horiz3.png', title: 'I QUIT', tag: 'THE 9–5', accent: '#173a5e', accent2: '#0a1c2e' },
      { bgSrc: 'assets/horiz2.png', title: 'RICH KID', tag: 'EXPOSED', accent: '#5e2750', accent2: '#2b1024' },
      { bgSrc: 'assets/horiz1.png', title: 'GO BROKE?', tag: 'TRUTH', accent: '#1f5e3a', accent2: '#0c2a19' },
    ],
  },
  {
    id: 'sam',
    handle: 'youtu.be/gO0bvT_smdM',
    avatar: { src: 'assets/avatar1.png' },
    type: 'vertical',
    thumbnails: [
      { bgSrc: 'assets/vert3.png', title: 'FOCUS', tag: 'DEEP WORK', accent: '#2b3a67', accent2: '#121a30' },
      { bgSrc: 'assets/vert2.png', title: 'NO PHONE', tag: '30 DAYS', accent: '#7a2f2f', accent2: '#341212' },
      { bgSrc: 'assets/vert1.png', title: 'LOCKED IN', tag: 'GRIND', accent: '#1c1c24', accent2: '#000000' },
    ],
  },
];
