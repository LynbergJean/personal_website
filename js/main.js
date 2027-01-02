{
  const $ = (s, el = document) => el.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const icon = n => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const tags = t => t?.length ? `<div class="tags">${t.map(x => `<span>${x}</span>`).join('')}</div>` : '';

  /* Line drawings for the project cards */
  const draw = inner => `<svg viewBox="0 0 420 200" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const ART = {
    fit: draw(`<path d="M198 55c0-6 5-11 12-11s13 5 13 13-13 9-13 17l88 50c9 6 5 18-6 18H128c-11 0-15-12-6-18l88-50"/><path d="M150 142v58M270 142v58" opacity=".5"/><path d="M322 38l5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" fill="currentColor"/><path d="M84 66l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" fill="currentColor"/>`),
    church: draw(`<path d="M210 24v38M198 36h24M150 200v-78l60-60 60 60v78M194 200v-36a16 16 0 0 1 32 0v36M150 144H78v56M270 144h72v56"/><circle cx="210" cy="116" r="12"/><path d="M100 200v-26h18v26M302 200v-26h18v26" opacity=".6"/>`),
    staff: draw(`<circle cx="128" cy="100" r="50" stroke-width="22" opacity=".3"/><path d="M128 50a50 50 0 0 1 43 76" stroke-width="22" stroke-linecap="butt"/><circle cx="242" cy="58" r="11"/><path d="M270 58h92"/><circle cx="242" cy="100" r="11" fill="currentColor"/><path d="M270 100h66"/><circle cx="242" cy="142" r="11"/><path d="M270 142h80"/>`),
  };

  /* Fill the page from content.js */
  const jobs = JOBS.filter(j => !j.hidden);
  $('#jobs').innerHTML = jobs.map(j => `<article class="job" style="--c:${j.color}"><span class="mark" aria-hidden="true">${j.mark}</span><div><div class="line"><h3>${j.org}</h3>${j.dates ? `<span class="date">${j.dates}</span>` : ''}</div><p class="role">${j.role}</p><p class="sum">${j.summary}</p>${j.points.length ? `<ul>${j.points.map(p => `<li>${p}</li>`).join('')}</ul>` : ''}${tags(j.tags)}</div></article>`).join('');

  $('#project-list').innerHTML = PROJECTS.map(p => `<article class="proj lead-proj" id="p-${slug(p.name)}" style="--c:${p.color}">${p.image ? `<a class="shot" href="${p.page || GH + p.repo}"><img src="${p.image}" alt="${p.alt}" width="${(p.size || [1320, 1140])[0]}" height="${(p.size || [1320, 1140])[1]}"></a>` : `<div class="art">${ART[p.art] || ''}</div>`}<div class="body"><h3>${p.name}</h3><p>${p.text}</p>${p.stats ? `<dl class="stats">${p.stats.map(([n, t]) => `<div><dt>${n}</dt><dd>${t}</dd></div>`).join('')}</dl>` : ''}<ul>${p.points.map(x => `<li>${x}</li>`).join('')}</ul>${tags(p.tags)}<div class="go">${p.page ? `<a href="${p.page}">Read the case study ${icon('out')}</a>` : ''}<a href="${GH + p.repo}">View code ${icon('out')}</a>${p.demo ? `<a href="${p.demo}">Live demo ${icon('out')}</a>` : ''}</div></div></article>`).join('');

  $('#ai-list').innerHTML = AI_WORK.map(w => `<li><b>${w.title}</b>${w.text}<br><a href="${w.page}">${w.project} ${icon('out')}</a></li>`).join('');

  const uses = s => [
    ...jobs.filter(j => j.tags?.includes(s)).map(j => ({ text: 'my work at ' + j.org, href: '#experience' })),
    ...PROJECTS.filter(p => p.tags?.includes(s)).map(p => ({ text: p.name, href: '#projects', project: p.name })),
    ...(SKILL_NOTES[s] ? [SKILL_NOTES[s]] : []),
  ];
  $('#skill-rows').innerHTML = Object.entries(SKILLS).map(([k, v]) => `<div class="skill"><h3>${k}</h3><div>${v.map(s => uses(s).length ? `<button aria-pressed="false" data-skill="${s}">${s}</button>` : `<span>${s}</span>`).join('')}</div></div>`).join('');

  const study = kind => STUDY.filter(s => s.kind === kind).map(s => `<article style="--c:${s.color}"><h3>${s.title}</h3><p>${s.text}</p></article>`).join('');
  $('#study-list').innerHTML = study('Education');
  $('#cert-list').innerHTML = study('Certification');

  const certs = STUDY.filter(s => s.kind === 'Certification').map(s => `<a class="cert" href="#certs">${icon('shield')}${s.title}</a>`).join('');
  $('#facts').innerHTML = FACTS.map(f => `<div><dt>${f.label}</dt><dd><a href="${f.href}">${f.text}</a></dd></div>`).join('') + (certs ? `<div><dt>Certified</dt><dd class="certs">${certs}</dd></div>` : '');
  if (RESUME) {
    $('#cta .pill').insertAdjacentHTML('afterend', `<a class="pill plain" href="${RESUME}" download>${icon('down')} Resume</a>`);
    $('#ways').insertAdjacentHTML('afterbegin', `<a href="${RESUME}" download>${icon('down')}<b>Resume</b><span>Download the PDF</span></a>`);
  }

  /* Contact: add the address once EMAIL is set in content.js */
  if (EMAIL) {
    const link = 'mailto:' + EMAIL;
    $('#cta a[href*="linkedin"]').remove(); // keeps the buttons on one line; LinkedIn stays in the header
    $('#cta').insertAdjacentHTML('beforeend', `<a class="pill plain" href="${link}">${icon('mail')} Email</a>`);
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

  const cards = $$('.proj');

  /* Go to a project from the skills list or search */
  const openProject = name => {
    const card = cards.find(c => c.id === 'p-' + slug(name));
    if (!card) return;
    card.scrollIntoView();
    cards.forEach(c => c.classList.toggle('hit', c === card));
  };

  /* Skills show where they were used */
  const pickSkill = s => {
    let on = false;
    $$('[data-skill]').forEach(b => {
      const hit = b.dataset.skill === s && b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', hit); on ||= hit;
    });
    $('#used').innerHTML = on ? `I used ${s} in ` + uses(s).map(u => `<a href="${u.href}"${u.project ? ` data-project="${u.project}"` : ''}>${u.text}</a>`).join(', ') : '';
  };
  const showSkill = s => {
    const b = $$('#skill-rows button, #skill-rows span').find(x => x.textContent === s);
    if (b.dataset.skill && b.getAttribute('aria-pressed') !== 'true') pickSkill(s);
    b.scrollIntoView({ block: 'center' });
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
  const split = s => s.toLowerCase().split(/[^a-z0-9+#.]+/).filter(Boolean);
  const entry = (t, k, href, more = '', go) => ({ t, k, href, go, words: split(t), extra: split(more + ' ' + (SEARCH_WORDS[t] || '')) });
  const INDEX = [
    ...$$('main > section:not(#home)').map(s => entry($('#' + s.id + ' h2').textContent, 'Section', '#' + s.id, SEARCH_WORDS['#' + s.id])),
    ...PROJECTS.map(p => entry(p.name, 'Project', '#projects', p.tags.join(' '), () => openProject(p.name))),
    ...jobs.map(j => entry(j.org, 'Experience', '#experience', j.role + ' ' + (j.tags || []).join(' '))),
    ...STUDY.map(s => entry(s.title, s.kind, s.kind === 'Certification' ? '#certs' : '#study', s.text)),
    ...AI_WORK.map(w => entry(w.title, 'LLM work', '#ai-work', 'llm ai ' + w.project)),
    ...Object.entries(SKILLS).flatMap(([group, list]) => list.map(s => entry(s, 'Skill', '#skills', group, () => showSkill(s)))),
    ...(RESUME ? [entry('Resume', 'Download', RESUME, 'cv pdf')] : []),
    ...$$('#ways a[href^="https"]').map(a => entry($('b', a).textContent, 'Link', a.href, 'profile contact')),
    ...(EMAIL ? [entry('Email', 'Contact', 'mailto:' + EMAIL, 'mail contact hire')] : []),
  ];
  /* Every word typed has to start a word in the result. Titles come before related words. */
  const score = (x, typed) => {
    const starts = (list, w) => list.some(v => v.startsWith(w) || (w.length > 3 && w.endsWith('s') && v === w.slice(0, -1)));
    let related = 0;
    for (const w of typed) {
      if (starts(x.words, w)) continue;
      if (w.length < 2 || !starts(x.extra, w)) return 0;
      related++;
    }
    return related ? 1 : x.words[0].startsWith(typed[0]) ? 3 : 2;
  };
  let hits = [], cur = 0;
  const mark = () => {
    [...$('#hits').children].forEach((a, i) => a.setAttribute('aria-selected', i === cur));
    if (hits.length) { q.setAttribute('aria-activedescendant', 'h' + cur); $('#h' + cur).scrollIntoView({ block: 'nearest' }); }
    else q.removeAttribute('aria-activedescendant');
  };
  const find = () => {
    const typed = split(q.value);
    hits = typed.length ? INDEX.map(x => ({ ...x, n: score(x, typed) })).filter(x => x.n).sort((a, b) => b.n - a.n) : INDEX.slice(0, 12);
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
}
