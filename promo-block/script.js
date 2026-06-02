/**
 * script.js — режиссёр анимации на GSAP.
 *
 * Один «цикл» = один автор:
 *   1. аватар + ссылка появляются, зона результатов пуста;
 *   2. курсор-рука едет к кнопке «Get thumbnails» и кликает (кнопка нажимается);
 *   3. обложки по очереди (stagger) вылетают снизу вверх с неоновым свечением;
 *   4. обложки плавно исчезают, аватар меняется на следующего — и цикл повторяется.
 *
 * Анимируются только transform / opacity / filter → стабильные 60 FPS.
 * Высота зоны результатов фиксирована в CSS → при смене 16:9 ↔ 9:16
 * верстка не «прыгает».
 */
(function () {
  'use strict';

  const { renderAvatar, renderThumbnail } = window.PromoRender;
  const AUTHORS = window.AUTHORS;

  // --- DOM ---
  const stage = document.querySelector('.stage');
  const avatarEl = document.getElementById('avatar');
  const urlText = document.getElementById('urlText');
  const urlThumb = document.getElementById('urlThumb');
  const resultsEl = document.getElementById('results');
  const ctaEl = document.getElementById('cta');
  const ctaGlow = ctaEl.querySelector('.cta__glow');
  const cursorEl = document.getElementById('cursor');
  const flameEl = document.getElementById('flame');
  const flameLottieEl = document.getElementById('flameLottie');
  const beamsEl = document.querySelector('.beams');
  const beamLines = document.querySelector('.beam-lines');

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Тех. хук: ?nolag отключает сглаживание лага GSAP (нужно только для
  // снятия скриншотов в headless-браузере, на обычную работу не влияет).
  if (location.search.includes('nolag')) gsap.ticker.lagSmoothing(0);

  // Огонь: пытаемся подключить Lottie из assets/fire.json.
  // Если файла нет (data_failed) — тихо остаётся SVG-запаска.
  let flameAnim = null;
  if (window.lottie) {
    const opts = { container: flameLottieEl, renderer: 'svg', loop: false, autoplay: false };
    if (window.FIRE_DATA) {
      // Встроенные данные (работают даже через file://). Готовы синхронно —
      // переключаемся сразу, не дожидаясь события (оно успеет выстрелить
      // внутри loadAnimation, до навешивания слушателя).
      opts.animationData = window.FIRE_DATA;
      flameAnim = lottie.loadAnimation(opts);
      flameEl.classList.add('has-lottie'); // CSS прячет SVG-запаску
    } else {
      // Внешний файл грузится асинхронно (нужен сервер) — ждём событие.
      opts.path = 'assets/fire.json';
      const anim = lottie.loadAnimation(opts);
      anim.addEventListener('data_ready', () => {
        flameAnim = anim;
        flameEl.classList.add('has-lottie');
      });
    }
  }

  /* ------------------------------------------------------------------ */
  /*  Монтирование автора в DOM (без анимации)                          */
  /* ------------------------------------------------------------------ */

  function mountAuthor(author) {
    const vertical = author.type === 'vertical';

    // Аватар
    avatarEl.replaceChildren(renderAvatar(author.avatar));

    // Ссылка
    urlText.textContent = author.handle;
    urlThumb.style.background = `url(${author.thumbnails[0].bgSrc}) center/cover no-repeat`;

    // Обложки. data-type переключает пропорции карточек через CSS.
    resultsEl.dataset.type = author.type;
    resultsEl.replaceChildren();
    const cards = author.thumbnails.map((t) => {
      const card = document.createElement('div');
      card.className = 'thumb';
      const halo = document.createElement('span');
      halo.className = 'thumb__halo';
      card.append(renderThumbnail(t, vertical), halo);
      resultsEl.append(card);
      return card;
    });

    return { cards, halos: cards.map((c) => c.querySelector('.thumb__halo')) };
  }

  /* ------------------------------------------------------------------ */
  /*  Вспомогательное: позиция кнопки относительно сцены               */
  /* ------------------------------------------------------------------ */

  function ctaCenter() {
    const s = stage.getBoundingClientRect();
    const b = ctaEl.getBoundingClientRect();
    return {
      x: b.left - s.left + b.width * 0.5,
      y: b.top - s.top + b.height * 0.62,
    };
  }

  // Строит неоновые лучи ОТ аватара (верхняя «обложка») к каждой карточке.
  // viewBox SVG приравниваем к реальному размеру сцены в пикселях
  // (1 unit = 1px) → координаты точные, без неравномерного масштаба.
  // Каждый путь готовится к прорисовке: dasharray = длина,
  // dashoffset = длина (изначально «не нарисован»). Возвращает массив path'ов.
  function buildBeams(cards) {
    const NS = 'http://www.w3.org/2000/svg';
    const s = stage.getBoundingClientRect();
    beamsEl.setAttribute('viewBox', `0 0 ${s.width} ${s.height}`);

    // У аватара может остаться transform от прошлого цикла — снимаем его
    // перед замером, чтобы origin брался из «спокойной» позиции.
    // (старт-состояние всё равно заново задаётся в таймлайне на t=0.)
    gsap.set(avatarEl, { clearProps: 'transform' });
    const a = avatarEl.getBoundingClientRect();
    const origin = { x: a.left - s.left + a.width / 2, y: a.bottom - s.top - 2 };

    beamLines.replaceChildren();
    return cards.map((card) => {
      const r = card.getBoundingClientRect();
      const tgt = { x: r.left - s.left + r.width / 2, y: r.top - s.top + 6 };
      const dx = tgt.x - origin.x;
      const dy = tgt.y - origin.y;
      const path = document.createElementNS(NS, 'path');
      path.setAttribute(
        'd',
        `M ${origin.x} ${origin.y} C ${origin.x + dx * 0.08} ${origin.y + dy * 0.5}, ` +
          `${tgt.x - dx * 0.08} ${origin.y + dy * 0.55}, ${tgt.x} ${tgt.y}`
      );
      beamLines.append(path);

      const len = path.getTotalLength();
      path.style.strokeDasharray = len;
      path.style.strokeDashoffset = len; // спрятан → будем «рисовать»
      path.dataset.len = len;
      return path;
    });
  }

  /* ------------------------------------------------------------------ */
  /*  Таймлайн одного цикла                                             */
  /* ------------------------------------------------------------------ */

  function buildCycle(author) {
    const { cards, halos } = mountAuthor(author);
    // Лучи строим сразу: позиции аватара и карточек уже известны из лейаута,
    // а transform.y мы компенсируем внутри buildBeams.
    const beams = buildBeams(cards);
    const tip = ctaCenter();
    // Lottie сам анимирует рост огня — squash-масштаб не нужен;
    // у SVG-запаски, наоборот, делаем «выстрел» масштабом.
    const useLottie = flameEl.classList.contains('has-lottie');

    const tl = gsap.timeline();

    // --- стартовые состояния ---
    tl.set(avatarEl, { opacity: 0, scale: 0.8, y: 8, transformOrigin: '50% 50%' })
      .set(cards, { opacity: 0, y: 64, scale: 0.92 })
      .set(beams, { strokeDashoffset: (i, t) => +t.dataset.len }) // лучи спрятаны
      .set(ctaEl, { scale: 1 })
      .set(ctaGlow, { opacity: 0 })
      .set(flameEl, {
        opacity: 0, transformOrigin: '50% 0%',
        scaleX: useLottie ? 1 : 0.5,
        scaleY: useLottie ? 1 : 0.25,
      })
      .set(cursorEl, { opacity: 0, x: tip.x + 70, y: tip.y + 96, scale: 1 });

    // 1) Аватар появляется
    tl.to(avatarEl, {
      opacity: 1, scale: 1, y: 0,
      duration: reduce ? 0.3 : 0.55,
      ease: 'back.out(1.6)',
    });

    // 2) Курсор приезжает к кнопке
    tl.to(cursorEl, { opacity: 1, duration: 0.2 }, '-=0.2')
      .to(cursorEl, {
        x: tip.x, y: tip.y,
        duration: reduce ? 0.3 : 0.7,
        ease: 'power3.inOut',
      });

    // 3) Клик: рука придавливает, кнопка нажимается, вспышка
    tl.add(() => cursorEl.classList.add('is-clicking'))
      .to(cursorEl, { scale: 0.86, duration: 0.09, ease: 'power2.in' })
      .addLabel('press') // момент нажатия — к нему привязываем огонь
      .to(ctaEl, { scale: 0.94, duration: 0.09, ease: 'power2.in' }, 'press')
      .to(ctaGlow, { opacity: 1, duration: 0.12 }, 'press')
      .to(cursorEl, { scale: 1, duration: 0.16, ease: 'power2.out' })
      .to(ctaEl, { scale: 1, duration: 0.28, ease: 'elastic.out(1, 0.5)' }, '<')
      .to(ctaGlow, { opacity: 0, duration: 0.4 }, '<')
      .add(() => cursorEl.classList.remove('is-clicking'));

    // 4) Обложки вылетают снизу вверх (STAGGER) с неоновой вспышкой
    tl.to(
      cards,
      {
        opacity: 1, y: 0, scale: 1,
        duration: reduce ? 0.3 : 0.62,
        ease: 'back.out(1.5)',
        stagger: reduce ? 0.05 : 0.13,
      },
      '-=0.1'
    );
    // Неоновые лучи ПРОРИСОВЫВАЮТСЯ от аватара к обложкам — одна за другой,
    // синхронно с вылетом карточек.
    tl.to(
      beams,
      {
        strokeDashoffset: 0,
        duration: reduce ? 0.3 : 0.55,
        ease: 'power2.out',
        stagger: reduce ? 0.05 : 0.14,
      },
      '<'
    );
    // halo: яркая вспышка → спокойное свечение
    tl.to(
      halos,
      {
        keyframes: [
          { boxShadow: '0 0 30px 8px rgba(255,45,79,.65)', duration: 0.28 },
          { boxShadow: '0 0 16px 2px rgba(255,45,79,.20)', duration: 0.5 },
        ],
        stagger: reduce ? 0.05 : 0.13,
      },
      '<'
    );

    // Лёгкое «дыхание» курсора уезжает
    tl.to(cursorEl, { opacity: 0, y: tip.y + 60, duration: 0.4 }, '-=0.3');

    // 5) Пауза, чтобы рассмотреть результат
    tl.to({}, { duration: reduce ? 0.8 : 1.9 });

    // 6) Уход: лучи СТИРАЮТСЯ обратно (по очереди), обложки гаснут вверх,
    //    аватар исчезает.
    tl.to(
      beams,
      {
        strokeDashoffset: (i, t) => +t.dataset.len, // «отматываем» прорисовку
        duration: reduce ? 0.25 : 0.35,
        ease: 'power2.in',
        stagger: reduce ? 0.05 : 0.07,
      }
    )
      .to(halos, { boxShadow: '0 0 0 0 rgba(255,45,79,0)', duration: 0.3 }, '<')
      .to(
        cards,
        {
          opacity: 0, y: -26, scale: 0.97,
          duration: 0.45,
          ease: 'power2.in',
          stagger: 0.06,
        },
        '<+=0.05'
      )
      .to(avatarEl, { opacity: 0, scale: 0.9, duration: 0.4, ease: 'power2.in' }, '-=0.2');

    // Огонь привязан к метке `press` (абсолютная позиция), чтобы не сдвигать
    // тайминги вылета обложек и ухода.
    if (useLottie) {
      // Lottie проигрывает свой огонь сам: показываем и запускаем с кадра 0.
      tl.add(() => {
        gsap.set(flameEl, { opacity: 1 });
        if (flameAnim) flameAnim.goToAndPlay(0, true);
      }, 'press')
        .to(flameEl, { opacity: 0, duration: reduce ? 0.4 : 0.6, ease: 'power2.in' }, 'press+=1.8');
    } else {
      // SVG-запаска: «выстрел» масштабом + плавное угасание вверх.
      tl.to(flameEl, {
        opacity: 1, scaleX: 1, scaleY: 1,
        duration: reduce ? 0.2 : 0.3, ease: 'power3.out',
      }, 'press')
        .to(flameEl, {
          opacity: 0, scaleY: 1.35, scaleX: 1.12,
          duration: reduce ? 0.5 : 1.1, ease: 'power2.in',
        }, 'press+=0.45');
    }

    return tl;
  }

  /* ------------------------------------------------------------------ */
  /*  Бесконечный цикл по авторам                                       */
  /* ------------------------------------------------------------------ */

  let index = 0;
  function loop() {
    const author = AUTHORS[index % AUTHORS.length];
    index += 1;
    const tl = buildCycle(author);

    // Тех. хук для скриншотов: ?seek=2.8&author=1 строит один цикл,
    // ставит на паузу и перематывает на нужную секунду (на прод не влияет).
    const seek = new URLSearchParams(location.search).get('seek');
    if (seek != null) { tl.pause().seek(parseFloat(seek)); return; }

    tl.eventCallback('onComplete', loop);
  }

  // Прячем аватар до старта первого цикла, чтобы он не мелькал на загрузке.
  gsap.set(avatarEl, { opacity: 0 });

  const params = new URLSearchParams(location.search);
  if (params.get('seek') != null) {
    // Тех. режим для скриншотов: строим нужного автора и сразу перематываем.
    index = parseInt(params.get('author') || '0', 10) || 0;
    loop();
  } else {
    // Появление адресной строки один раз на старте, затем — цикл
    gsap.from('.urlbar', {
      opacity: 0, y: 14, duration: 0.6, ease: 'power3.out',
      onComplete: loop,
    });
  }

  // Лучи заданы во viewBox-координатах (preserveAspectRatio="none"),
  // поэтому при ресайзе они масштабируются вместе со сценой автоматически,
  // а на следующем цикле геометрия всё равно пересчитывается заново.
})();
