/**
 * render.js — чистые функции отрисовки (без анимации).
 *
 * Аватарки и обложки рисуются как inline-SVG: благодаря этому
 * блок самодостаточен (нет внешних картинок) и одинаково выглядит
 * при открытии через file:// и с сервера.
 */
(function () {
  'use strict';

  const svgNS = 'http://www.w3.org/2000/svg';

  /** Простой genератор узлов: tag('rect', {x, y, ...}) */
  function el(tag, attrs, children) {
    const node = document.createElementNS(svgNS, tag);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    if (children) for (const c of children) node.appendChild(c);
    return node;
  }

  /** Уникальный id для <defs> внутри одного SVG (градиенты не должны конфликтовать). */
  let uid = 0;
  const nextId = (p) => `${p}-${uid++}`;

  /* ----------------------------- Аватар ----------------------------- */

  /**
   * Рисует «сцену» (город / поле / пляж / студия) как стилизованный фон
   * + силуэт человека. Достаточно абстрактно, чтобы читаться, но без
   * попытки изобразить реальное лицо.
   */
  function renderAvatar(avatar) {
    if (avatar.src) {
      const img = document.createElement('img');
      img.src = avatar.src;
      img.style.width = '100%';
      img.style.height = '100%';
      img.style.objectFit = 'cover';
      return img;
    }
    const [c1, c2] = avatar.palette;
    const gId = nextId('av');
    const skyId = nextId('sky');

    const defs = el('defs', {}, [
      el('linearGradient', { id: gId, x1: '0', y1: '0', x2: '0', y2: '1' }, [
        el('stop', { offset: '0%', 'stop-color': c1 }),
        el('stop', { offset: '100%', 'stop-color': c2 }),
      ]),
      el('radialGradient', { id: skyId, cx: '50%', cy: '30%', r: '80%' }, [
        el('stop', { offset: '0%', 'stop-color': 'rgba(255,255,255,.35)' }),
        el('stop', { offset: '100%', 'stop-color': 'rgba(255,255,255,0)' }),
      ]),
    ]);

    const kids = [
      defs,
      el('rect', { x: 0, y: 0, width: 132, height: 132, fill: `url(#${gId})` }),
      el('rect', { x: 0, y: 0, width: 132, height: 132, fill: `url(#${skyId})` }),
    ];

    // Лёгкие «декорации» сцены
    kids.push(...sceneDecor(avatar.scene));

    // Силуэт человека (плечи + голова)
    kids.push(
      el('circle', { cx: 66, cy: 64, r: 22, fill: 'rgba(20,20,25,.82)' }),
      el('path', {
        d: 'M30 132 C30 104 46 92 66 92 C86 92 102 104 102 132 Z',
        fill: 'rgba(20,20,25,.82)',
      }),
      el('circle', { cx: 66, cy: 60, r: 19, fill: 'rgba(245,228,214,.95)' }), // лицо-блик
    );

    const svg = el('svg', { viewBox: '0 0 132 132' }, kids);
    return svg;
  }

  function sceneDecor(scene) {
    switch (scene) {
      case 'city':
        return [0, 1, 2, 3, 4].map((i) =>
          el('rect', {
            x: 8 + i * 26, y: 30 + (i % 2) * 14, width: 16, height: 80,
            fill: 'rgba(255,255,255,.08)',
          })
        );
      case 'field':
        return [el('rect', { x: 0, y: 96, width: 132, height: 36, fill: 'rgba(120,200,120,.25)' })];
      case 'beach':
        return [
          el('rect', { x: 0, y: 98, width: 132, height: 34, fill: 'rgba(255,235,180,.4)' }),
          el('circle', { cx: 104, cy: 30, r: 14, fill: 'rgba(255,245,200,.7)' }),
        ];
      case 'studio':
        return [el('rect', { x: 92, y: 20, width: 30, height: 92, fill: 'rgba(255,255,255,.07)' })];
      default:
        return [];
    }
  }

  /* ---------------------------- Обложка ----------------------------- */

  /**
   * Рисует кликбейт-обложку. `vertical` влияет на пропорции холста
   * и размер шрифта, чтобы текст красиво ложился в Shorts-формат.
   */
  function renderThumbnail(t, vertical) {
    const w = vertical ? 180 : 320;
    const h = vertical ? 320 : 180;
    const gId = nextId('th');
    const vId = nextId('vig');

    const defs = el('defs', {}, [
      el('linearGradient', { id: gId, x1: '0', y1: '0', x2: '1', y2: '1' }, [
        el('stop', { offset: '0%', 'stop-color': t.accent }),
        el('stop', { offset: '100%', 'stop-color': t.accent2 }),
      ]),
      el('radialGradient', { id: vId, cx: '50%', cy: '40%', r: '75%' }, [
        el('stop', { offset: '55%', 'stop-color': 'rgba(0,0,0,0)' }),
        el('stop', { offset: '100%', 'stop-color': 'rgba(0,0,0,.55)' }),
      ]),
    ]);

    const kids = [
      defs,
      t.bgSrc
        ? el('image', { href: t.bgSrc, x: 0, y: 0, width: w, height: h, preserveAspectRatio: 'xMidYMid slice' })
        : el('rect', { x: 0, y: 0, width: w, height: h, fill: `url(#${gId})` }),
    ];

    // Силуэт «ведущего» в углу — добавляет узнаваемости YT-обложке
    if (!t.bgSrc) {
      const cx = vertical ? w * 0.5 : w * 0.74;
      const cy = vertical ? h * 0.34 : h * 0.42;
      const r = vertical ? 34 : 40;
      kids.push(
        el('circle', { cx, cy, r, fill: 'rgba(255,255,255,.12)' }),
        el('circle', { cx, cy: cy - 2, r: r * 0.62, fill: 'rgba(245,228,214,.9)' }),
        el('path', {
          d: `M${cx - r} ${cy + r} C${cx - r} ${cy + r * 0.3} ${cx - r * 0.5} ${cy + r * 0.2} ${cx} ${cy + r * 0.2} C${cx + r * 0.5} ${cy + r * 0.2} ${cx + r} ${cy + r * 0.3} ${cx + r} ${cy + r} Z`,
          fill: 'rgba(20,20,25,.55)',
        })
      );
    }

    // Виньетка
    kids.push(el('rect', { x: 0, y: 0, width: w, height: h, fill: `url(#${vId})` }));

    // Плашка-tag
    if (t.tag) {
      const tagY = vertical ? h - 92 : h - 66;
      kids.push(
        el('rect', { x: 14, y: tagY, width: t.tag.length * (vertical ? 9 : 10) + 16, height: 22, rx: 5, fill: 'var(--red, #ff2d4f)' }),
        text(t.tag, 22, tagY + 16, vertical ? 13 : 14, 'Inter', '700', '#fff')
      );
    }

    // Главный заголовок
    const titleSize = vertical ? 30 : 40;
    const titleY = vertical ? h - 48 : h - 30;
    kids.push(
      text(t.title, 14, titleY, titleSize, 'Anton', '400', '#fff', 'shadow')
    );

    const svg = el('svg', { viewBox: `0 0 ${w} ${h}` }, kids);
    return svg;
  }

  function text(str, x, y, size, family, weight, fill, shadow) {
    const node = el('text', {
      x, y,
      'font-family': `'${family}', sans-serif`,
      'font-size': size,
      'font-weight': weight,
      fill,
      'letter-spacing': family === 'Anton' ? '0.5' : '0.3',
    });
    node.textContent = str;
    if (shadow) node.setAttribute('style', 'paint-order:stroke;stroke:#000;stroke-width:3px;stroke-linejoin:round;');
    return node;
  }

  /* ------------------------------ Экспорт --------------------------- */
  window.PromoRender = { renderAvatar, renderThumbnail };
})();
