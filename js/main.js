{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const icon = n => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const tags = t => t?.length ? `<div class="tags">${t.map(x => `<span>${x}</span>`).join('')}</div>` : '';

  /* Line drawings for the project cards */
  const draw = inner => `<svg viewBox="0 0 420 200" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const ART = {
    query: draw(`<path d="M50 170Q210-30 370 170" stroke-dasharray="4 9"/><circle cx="50" cy="170" r="6" fill="currentColor"/><circle cx="370" cy="170" r="6" fill="currentColor"/><g transform="translate(210 70) rotate(90) scale(2.4)"><path fill="currentColor" stroke="none" d="M0-18c2 0 3 3 3 6v7l15 9v4L3 4v8l5 4v3l-8-2-8 2v-3l5-4V4l-15 4V4l15-9v-7c0-3 1-6 3-6Z"/></g><path d="M150 150h120M170 168h80" opacity=".5"/>`),
    fit: draw(`<path d="M198 55c0-6 5-11 12-11s13 5 13 13-13 9-13 17l88 50c9 6 5 18-6 18H128c-11 0-15-12-6-18l88-50"/><path d="M150 142v58M270 142v58" opacity=".5"/><path d="M322 38l5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" fill="currentColor"/><path d="M84 66l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" fill="currentColor"/>`),
    church: draw(`<path d="M210 24v38M198 36h24M150 200v-78l60-60 60 60v78M194 200v-36a16 16 0 0 1 32 0v36M150 144H78v56M270 144h72v56"/><circle cx="210" cy="116" r="12"/><path d="M100 200v-26h18v26M302 200v-26h18v26" opacity=".6"/>`),
    staff: draw(`<circle cx="128" cy="100" r="50" stroke-width="22" opacity=".3"/><path d="M128 50a50 50 0 0 1 43 76" stroke-width="22" stroke-linecap="butt"/><circle cx="242" cy="58" r="11"/><path d="M270 58h92"/><circle cx="242" cy="100" r="11" fill="currentColor"/><path d="M270 100h66"/><circle cx="242" cy="142" r="11"/><path d="M270 142h80"/>`),
  };

  /* Fill the page from content.js */
  $('#jobs').innerHTML = JOBS.map(j => {
    const top = `<span class="mark" aria-hidden="true">${j.mark}</span><h3>${j.org}</h3><span class="date">${j.dates}</span><span class="role">${j.role}</span><span class="sum">${j.summary}</span>`;
    return `<article class="job" style="--c:${j.color}">${j.points.length
      ? `<details><summary>${top}<span class="plus" aria-hidden="true">+</span></summary><ul>${j.points.map(p => `<li>${p}</li>`).join('')}</ul></details>`
      : `<div class="flat">${top}</div>`}</article>`;
  }).join('');

  $('#rail').innerHTML = PROJECTS.map(p => `<article class="proj" id="p-${slug(p.name)}" style="--c:${p.color}"><div class="art">${ART[p.art] || ''}</div><div class="body"><h3>${p.name}</h3><p>${p.text}</p><p class="fact">${p.fact}</p>${tags(p.tags)}<div class="go"><a href="${GH + p.repo}">View code ${icon('out')}</a>${p.demo ? `<a href="${p.demo}">Live demo ${icon('out')}</a>` : '<span class="soon">Demo coming soon</span>'}</div></div></article>`).join('');

  const uses = s => PROJECTS.filter(p => p.tags?.includes(s));
  $('#skill-rows').innerHTML = Object.entries(SKILLS).map(([k, v]) => `<div class="skill"><h3>${k}</h3><div>${v.map(s => uses(s).length ? `<button aria-pressed="false" data-skill="${s}">${s}</button>` : `<span>${s}</span>`).join('')}</div></div>`).join('');

  $('#study-list').innerHTML = STUDY.map(s => `<article style="--c:${s.color}"><span>${s.kind}</span><h3>${s.title}</h3><p>${s.text}</p></article>`).join('');

  $('#certs').innerHTML = STUDY.filter(s => s.kind === 'Certification').map(s => `<a href="#study"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 2.500 20 5.500v6c0 5-3.400 8.300-8 10-4.600-1.700-8-5-8-10v-6Zm-3.500 9.300 2.500 2.500 4.700-4.900"/></svg>${s.title}</a>`).join('');

  /* Contact: add the address once EMAIL is set in content.js */
  if (EMAIL) {
    const link = 'mailto:' + EMAIL;
    $('#main-contact').href = link; $('#main-contact').textContent = EMAIL;
    $('.social').insertAdjacentHTML('beforeend', `<a href="${link}" aria-label="Email">${icon('mail')}</a>`);
    $('#ways').insertAdjacentHTML('afterbegin', `<button id="copy">${icon('mail')}<b>Copy my email</b><span id="copied" role="status">Paste it anywhere</span></button>`);
    $('#copy').onclick = async () => {
      try { await navigator.clipboard.writeText(EMAIL); $('#copied').textContent = 'Copied'; }
      catch { $('#copied').textContent = EMAIL; }
    };
  }
  const ways = $('#ways').children.length;
  $('#branches').setAttribute('viewBox', '0 0 600 70');
  $('#branches').innerHTML = Array.from({ length: ways }, (_, i) => { const x = (i + .5) * 600 / ways; return `<path d="M300 0C300 45 ${x} 20 ${x} 70"/>`; }).join('');

  /* Project carousel */
  const rail = $('#rail'), cards = $$('.proj');
  const step = () => cards[1].offsetLeft - cards[0].offsetLeft;
  const move = d => {
    const max = rail.scrollWidth - rail.clientWidth, stops = cards.map((_, i) => Math.min(i * step(), max)), x = rail.scrollLeft;
    const to = d > 0 ? stops.find(s => s > x + 5) : stops.filter(s => s < x - 5).pop();
    if (to !== undefined) rail.scrollTo({ left: to, behavior: still ? 'auto' : 'smooth' });
  };
  const showCard = c => rail.scrollTo({ left: c.offsetLeft - cards[0].offsetLeft, behavior: still ? 'auto' : 'smooth' });
  const bar = $('#bar'), thumb = $('#thumb'), room = () => rail.scrollWidth - rail.clientWidth;
  const railState = () => {
    const at = room() > 0 ? rail.scrollLeft / room() : 0, w = rail.clientWidth / rail.scrollWidth;
    bar.hidden = room() <= 0;
    thumb.style.width = w * 100 + '%';
    thumb.style.left = at * (1 - w) * 100 + '%';
    bar.setAttribute('aria-valuenow', Math.round(at * 100));
  };
  rail.addEventListener('scroll', railState, { passive: true });
  [rail, bar].forEach(el => el.addEventListener('keydown', e => {
    if (e.target !== el || !/^Arrow(Left|Right)$/.test(e.key)) return;
    e.preventDefault(); move(e.key === 'ArrowRight' ? 1 : -1);
  }));
  /* Drag the bar, or press anywhere on it */
  let grip = null;
  const drag = e => {
    const b = bar.getBoundingClientRect(), t = thumb.offsetWidth;
    rail.scrollLeft = (e.clientX - b.left - grip) / (b.width - t) * room();
  };
  bar.addEventListener('pointerdown', e => {
    const t = thumb.getBoundingClientRect(), on = e.clientX >= t.left && e.clientX <= t.right;
    grip = on ? e.clientX - t.left : t.width / 2;
    bar.setPointerCapture(e.pointerId); rail.style.scrollSnapType = 'none'; bar.classList.add('held');
    if (!on) drag(e);
  });
  bar.addEventListener('pointermove', e => { if (grip !== null) drag(e); });
  bar.addEventListener('lostpointercapture', () => { grip = null; rail.style.scrollSnapType = ''; bar.classList.remove('held'); });
  new ResizeObserver(railState).observe(rail);

  /* Go to a project from the skills list or search */
  const openProject = name => {
    const card = cards.find(c => c.id === 'p-' + slug(name));
    if (!card) return;
    $('#projects').scrollIntoView();
    showCard(card);
    cards.forEach(c => c.classList.toggle('hit', c === card));
  };

  /* Skills show the projects that use them */
  const pickSkill = s => {
    let on = false;
    $$('[data-skill]').forEach(b => {
      const hit = b.dataset.skill === s && b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', hit); on ||= hit;
    });
    $('#used').innerHTML = on ? `${s} is used in ` + uses(s).map(p => `<a href="#projects" data-project="${p.name}">${p.name}</a>`).join(', ') : '';
  };
  $('#skill-rows').onclick = e => { const b = e.target.closest('[data-skill]'); if (b) pickSkill(b.dataset.skill); };
  $('#used').onclick = e => { const a = e.target.closest('[data-project]'); if (a) { e.preventDefault(); openProject(a.dataset.project); } };

  /* Header, scroll progress and the current section */
  const spots = $$('.links a').map(a => [a, $(a.getAttribute('href'))]);
  const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    $('#progress').style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    $('header').classList.toggle('solid', y > 40);
    $('#home-btn').classList.toggle('show', y > innerHeight * .7);
    let now = spots.filter(([, s]) => s.getBoundingClientRect().top < innerHeight * .4).pop();
    if (max > 0 && y > max - 4) now = spots[spots.length - 1];
    spots.forEach(p => {
      p[0].classList.toggle('on', p === now);
      p === now ? p[0].setAttribute('aria-current', 'true') : p[0].removeAttribute('aria-current');
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  const menu = open => { $('#nav-links').classList.toggle('open', open); $('#menu').setAttribute('aria-expanded', open); };
  $('#menu').onclick = () => menu(!$('#nav-links').classList.contains('open'));
  $('#nav-links').onclick = () => menu(false);

  /* Light that follows the cursor */
  if (matchMedia('(hover: hover)').matches) addEventListener('pointermove', e => {
    const s = $('#spotlight').style;
    s.setProperty('--x', e.clientX + 'px'); s.setProperty('--y', e.clientY + 'px'); s.opacity = 1;
  }, { passive: true });

  /* Typed line */
  if (!still) {
    let n = 0, len = TYPED[0].length, back = true;
    const type = () => {
      const t = TYPED[n];
      len += back ? -1 : 1;
      $('#typed').textContent = t.slice(0, len);
      let wait = back ? 24 : 55;
      if (!back && len === t.length) { back = true; wait = 2200; }
      else if (back && len === 0) { back = false; n = (n + 1) % TYPED.length; wait = 350; }
      setTimeout(type, wait);
    };
    setTimeout(type, 2200);
  }

  /* Network of points behind the name */
  const cv = $('#net'), cx = cv.getContext('2d');
  let pts = [], W = 0, H = 0, seen = true, raf = 0;
  const mouse = { x: -999, y: -999 }, REACH = 150;
  const paint = () => {
    cx.clearRect(0, 0, W, H);
    pts.forEach((a, i) => {
      for (const b of [...pts.slice(i + 1), mouse]) {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < REACH) { cx.strokeStyle = `rgba(255,255,255,${(1 - d / REACH) * .34})`; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
      }
      cx.fillStyle = 'rgba(255,255,255,.62)'; cx.beginPath(); cx.arc(a.x, a.y, a.r, 0, 7); cx.fill();
    });
  };
  const tick = () => {
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx = -p.vx;
      if (p.y < 0 || p.y > H) p.vy = -p.vy;
    }
    paint();
    raf = seen ? requestAnimationFrame(tick) : 0;
  };
  const size = () => {
    const r = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight; cv.width = W * r; cv.height = H * r; cx.setTransform(r, 0, 0, r, 0, 0);
    const count = Math.min(90, Math.round(W * H / 14000));
    pts = Array.from({ length: count }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .45, vy: (Math.random() - .5) * .45, r: 1 + Math.random() * 2 }));
    paint();
  };
  new ResizeObserver(() => { if (cv.clientWidth !== W || Math.abs(cv.clientHeight - H) > 120) size(); }).observe(cv);
  size();
  if (!still) {
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) raf = requestAnimationFrame(tick); }).observe(cv);
    $('#home').addEventListener('pointermove', e => { const b = cv.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; });
    $('#home').addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
  }

  /* Search */
  const box = $('#search'), q = $('#q');
  const INDEX = [
    ...spots.map(([a]) => ({ t: a.textContent, k: 'Section', href: a.getAttribute('href') })),
    ...PROJECTS.map(p => ({ t: p.name, k: 'Project', more: p.text + ' ' + p.tags.join(' '), href: '#projects', go: () => openProject(p.name) })),
    ...JOBS.map(j => ({ t: j.org, k: 'Experience', more: j.role, href: '#experience' })),
    ...STUDY.map(s => ({ t: s.title, k: s.kind, more: s.text, href: '#study' })),
    ...Object.values(SKILLS).flat().map(s => ({ t: s, k: 'Skill', href: '#skills' })),
  ];
  let hits = [], cur = 0;
  const mark = () => {
    [...$('#hits').children].forEach((a, i) => a.setAttribute('aria-selected', i === cur));
    if (hits.length) { q.setAttribute('aria-activedescendant', 'h' + cur); $('#h' + cur).scrollIntoView({ block: 'nearest' }); }
    else q.removeAttribute('aria-activedescendant');
  };
  const find = () => {
    const s = q.value.trim().toLowerCase();
    hits = s ? INDEX.filter(x => (x.t + ' ' + (x.more || '')).toLowerCase().includes(s)).sort((a, b) => b.t.toLowerCase().includes(s) - a.t.toLowerCase().includes(s)) : INDEX.slice(0, 12);
    cur = 0;
    $('#hits').innerHTML = hits.map((x, i) => `<a id="h${i}" role="option" tabindex="-1" href="${x.href}">${x.t}<span>${x.k}</span></a>`).join('') || '<p>Nothing matches. Try a language or a project name.</p>';
    mark();
  };
  const openSearch = () => { if (box.open) return; q.value = ''; box.showModal(); find(); q.focus(); };
  $$('[data-search]').forEach(b => b.onclick = openSearch);
  $('#close').onclick = () => box.close();
  q.oninput = find;
  q.onkeydown = e => {
    const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (d && hits.length) { e.preventDefault(); cur = (cur + d + hits.length) % hits.length; mark(); }
    if (e.key === 'Enter' && hits.length) { e.preventDefault(); $('#h' + cur).click(); }
  };
  box.onclick = e => {
    if (e.target === box) return box.close();
    const a = e.target.closest('#hits a'); if (!a) return;
    const x = hits[+a.id.slice(1)];
    box.close();
    if (x.go) { e.preventDefault(); x.go(); }
  };
  addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); } });
  if (!/Mac|iP(hone|ad)/.test(navigator.platform)) $('kbd').textContent = 'Ctrl K';
}
