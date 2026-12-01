'use strict';

/* =====================================================
   SITE DATA: edit here, the page renders from it.
   Add links like: links: [{ label: 'GitHub', url: 'https://...', icon: 'fab fa-github' }]
   Links are only shown when present, so nothing is ever broken.
   ===================================================== */
const SKILLS = [
  { title: 'Programming Languages', items: ['Java', 'C++', 'C'] },
  { title: 'Web Development', items: ['HTML', 'CSS', 'Bootstrap'] },
  { title: 'Database, Mobile & Tools', items: ['MySQL', 'XAMPP', 'Android Studio', 'Git', 'GitHub'] },
  { title: 'Productivity', items: ['Microsoft Word', 'Excel', 'PowerPoint', 'Google Docs & Sheets'] },
  { title: 'Personal Skills', items: ['Problem-solving', 'Communication', 'Teamwork & collaboration', 'Attention to detail', 'Adaptability', 'Willingness to learn'] }
];

const PROJECTS = [
  {
    id: 'signly',
    title: 'Signly: Filipino Sign Language Learning App',
    tag: 'Capstone · 2026 · Team project',
    image: 'img/signly-card.webp', imageAlt: 'Signly app logo and tagline', imgW: 432, imgH: 350, imgPos: 'center', imgFit: 'contain', thumbBg: '#e9f0fe',
    summary: 'An Android app that teaches 97 Filipino Sign Language signs with quizzes, progress tracking and camera-based real-time feedback, deployed at a SNED center.',
    languages: ['Java', 'XML', 'Python', 'JavaScript'],
    tools: ['Android Studio', 'Firebase (Firestore, Authentication, Cloud Storage, Cloud Functions)', 'MediaPipe', 'TensorFlow Lite', 'TensorFlow / Keras (LSTM)', 'CameraX', 'React + Vite (admin portal)', 'Figma', 'Git & GitHub'],
    highlights: [
      'Five chapters covering 97 signs, with quizzes at Easy, Medium and Hard levels and progress tracking.',
      'Real-time gesture recognition: MediaPipe detects hand landmarks and a TensorFlow Lite model classifies the sign on the device.',
      'Role-based access for SNED students, general learners, teachers and administrators, using Firebase, plus a React admin web portal.',
      'Deployed at the SNED Center of Paaralang Elementarya ng Lucban 1 and evaluated by 30 respondents using ISO/IEC 25010.',
      'Results: 97.57% test accuracy and 91.2% on-device accuracy; overall weighted mean of 3.96 (users) and 3.90 (IT experts), both rated "Acceptable".'
    ],
    links: []
  },
  {
    id: 'klc',
    title: 'KLC: Korean Lines Corp. Travel Platform',
    tag: 'Prototype · Personal project',
    image: 'img/klc.webp', imageAlt: 'KLC landing page with a boarding pass design', imgW: 1200, imgH: 579, imgPos: 'top',
    summary: 'A South Korea travel-planning platform with accounts, trip booking, auto-generated itineraries, packing lists and a rewards system, backed by a Node.js server.',
    languages: ['JavaScript', 'HTML', 'CSS'],
    tools: ['Node.js (no third-party dependencies)', 'Bootstrap 5', 'Bootstrap Icons', 'Open-Meteo weather API', 'JSON file database', 'Node built-in test runner'],
    highlights: [
      'Real sign-up and sign-in with scrypt-hashed passwords and token-based sessions; each account\'s data is private to it.',
      'Prices, rewards and points are computed on the server, never trusted from the browser.',
      'Booking auto-generates a 3-day itinerary for the destination, and a live weather forecast comes from Open-Meteo.',
      'Selectable themes, profile photos, packing lists and a rewards program.',
      'Automated API and security tests (npm test).'
    ],
    note: 'This project needs a Node.js server to run, so it is not hosted live on this site.',
    links: [{ label: 'GitHub', url: 'https://github.com/ellieanxyz/KLC', icon: 'fab fa-github' }]
  },
  {
    id: 'cft',
    title: 'Class Fund Tracker',
    tag: 'Web app · Personal project',
    image: 'img/class-fund-tracker.webp', imageAlt: 'Class Fund Tracker landing page', imgW: 1200, imgH: 579, imgPos: 'top',
    summary: 'A PHP and MySQL web app for managing class funds: student records, payments, expenses, reports and role-based user management.',
    languages: ['PHP', 'SQL (MySQL)', 'JavaScript', 'HTML', 'CSS'],
    tools: ['PDO (database access)', 'XAMPP (Apache + MySQL)', 'Font Awesome'],
    highlights: [
      'Tracks students, payments (class fund, event contributions, project payments and more) and categorized expenses.',
      'Payment history, live search, balance per student and PDF reports.',
      'Admin and member roles with user management, plus an activity log.',
      'Dark-themed dashboard interface.'
    ],
    note: 'This project needs a PHP and MySQL server to run, so it is not hosted live on this site.',
    links: [{ label: 'GitHub', url: 'https://github.com/ellieanxyz/classfundtracker', icon: 'fab fa-github' }]
  }
];

const CERTS = [
  { title: 'Data Analytics Essentials', issuer: 'Cisco Networking Academy · DICT-ITU DTC Initiative', when: 'November 2026', url: 'https://www.credly.com/badges/e5454ff7-98ad-4482-b663-96187c87ef2b/public_url', label: 'View on Credly' },
  { title: 'Introduction to Modern AI', issuer: 'Cisco Networking Academy · DICT-ITU DTC Initiative', when: 'August 2026', url: 'https://www.credly.com/badges/34031b83-8e2c-4cbe-a82c-c22e1c5f7874/public_url', label: 'View on Credly' },
  { title: 'AI Class ASEAN (15 modules)', issuer: 'ASEAN Foundation', when: 'August 2026', file: 'certificates/ai-class-asean.pdf' },
  { title: 'Computer Systems Servicing (NC II)', issuer: 'TESDA', when: 'August 2023', file: 'certificates/tesda-computer-systems-servicing-nc2.pdf' } // ID numbers and QR code are hidden in this copy
];


const GALLERY_COUNT = 11; // img/gallery/photo-01.webp ... photo-11.webp, shown in numerical order

/* ===================== RENDER ===================== */
const $ = (s, r = document) => r.querySelector(s);
const chips = list => `<ul class="chips">${list.map(t => `<li>${t}</li>`).join('')}</ul>`;
const linkBtns = links => links.map(l => `<a class="btn btn-ghost btn-sm" href="${l.url}" target="_blank" rel="noopener"><i class="${l.icon || 'fas fa-arrow-up-right-from-square'}"></i> ${l.label}</a>`).join('');

$('#skills-list').innerHTML = SKILLS.map(g => `<div><h3>${g.title}</h3>${chips(g.items)}</div>`).join('');

$('#project-list').innerHTML = PROJECTS.map(p => `
  <article class="item">
    <div class="thumb"${p.thumbBg ? ` style="background:${p.thumbBg}"` : ''}>${p.image ? `<img src="${p.image}" alt="${p.imageAlt}" loading="lazy" width="${p.imgW}" height="${p.imgH}" style="object-position:${p.imgPos};object-fit:${p.imgFit || 'cover'}">` : `<i class="fas ${p.icon}" aria-hidden="true"></i>`}</div>
    <div class="item-body">
      <span class="tag">${p.tag}</span>
      <h3>${p.title}</h3>
      <p>${p.summary}</p>
      ${chips(p.languages)}
      <div class="item-actions"><button class="btn btn-sm" data-project="${p.id}">Details</button>${linkBtns(p.links)}</div>
    </div>
  </article>`).join('');

$('#cert-list').innerHTML = CERTS.map(c => `
  <article class="item cert">
    <i class="fas fa-award" aria-hidden="true"></i>
    <h3>${c.title}</h3>
    <p>${c.issuer}</p>
    <div class="cert-foot">
      <span class="when">${c.when}</span>
      ${(c.url || c.file) ? `<a class="btn btn-ghost btn-sm" href="${c.url || c.file}" target="_blank" rel="noopener"><i class="fas fa-arrow-up-right-from-square"></i> ${c.label || 'View certificate'}</a>` : '<span class="note">Available on request</span>'}
    </div>
  </article>`).join('');

const imgs = Array.from({ length: GALLERY_COUNT }, (_, i) => `img/gallery/photo-${String(i + 1).padStart(2, '0')}.webp`);
const pic = (src, i, hidden) => `<img src="${src}" alt="${hidden ? '' : 'Gallery photo ' + (i + 1)}" width="200" height="200" loading="lazy"${hidden ? ' aria-hidden="true"' : ''}>`;
$('#track').innerHTML = imgs.map((s, i) => pic(s, i, false)).join('') + imgs.map((s, i) => pic(s, i, true)).join('');

/* ===================== PROJECT MODAL ===================== */
const dlg = $('#pm');
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-project]');
  if (btn) {
    const p = PROJECTS.find(x => x.id === btn.dataset.project);
    $('#pm-body').innerHTML = `
      <span class="tag" style="color:var(--pink-text);font-weight:600;font-size:12px;text-transform:uppercase;letter-spacing:.5px">${p.tag}</span>
      <h3 id="pm-title">${p.title}</h3>
      <p class="lead">${p.summary}</p>
      <h4>Highlights</h4><ul class="list">${p.highlights.map(h => `<li>${h}</li>`).join('')}</ul>
      <h4>Languages</h4>${chips(p.languages)}
      <h4>Tools &amp; frameworks</h4>${chips(p.tools)}
      ${p.note ? `<p class="lead" style="margin-top:16px;font-size:14px"><i class="fas fa-circle-info"></i> ${p.note}</p>` : ''}
      ${p.links.length ? `<div class="item-actions" style="margin-top:18px">${linkBtns(p.links)}</div>` : ''}`;
    dlg.showModal();
  } else if (e.target === dlg) {
    dlg.close(); // click on backdrop
  }
});
$('#pm-close').addEventListener('click', () => dlg.close());

/* ===================== NAV ===================== */
const menu = $('#menu'), menuBtn = $('.menu-btn');
const setMenu = open => {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.textContent = open ? '\u2715' : '\u2630';
};
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

const links = [...menu.querySelectorAll('a[href^="#"]')];
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
links.forEach(a => { const t = $(a.getAttribute('href')); if (t) io.observe(t); });

$('#year').textContent = new Date().getFullYear();

/* ===================== THEME (dark / light) ===================== */
const root = document.documentElement, themeBtn = $('#theme-btn'), metaTheme = $('meta[name="theme-color"]');
const saved = () => { try { return localStorage.getItem('theme'); } catch (e) { return null; } };
function applyTheme(t, persist) {
  root.dataset.theme = t;
  metaTheme.content = t === 'light' ? '#faf6f7' : '#222222';
  themeBtn.setAttribute('aria-label', t === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
  if (persist) { try { localStorage.setItem('theme', t); } catch (e) { /* storage blocked: still works for this visit */ } }
}
applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark', false);
themeBtn.addEventListener('click', () => {
  root.classList.add('theme-anim');
  applyTheme(root.dataset.theme === 'light' ? 'dark' : 'light', true);
  setTimeout(() => root.classList.remove('theme-anim'), 450);
});
matchMedia('(prefers-color-scheme: light)').addEventListener('change', e => { if (!saved()) applyTheme(e.matches ? 'light' : 'dark', false); });

/* ===================== SCROLL REVEAL ===================== */
const reveal = document.querySelectorAll('main > .card, .cols > .card');
reveal.forEach(el => el.classList.add('reveal'));
const ro = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); ro.unobserve(en.target); } }), { threshold: 0.06 });
reveal.forEach(el => ro.observe(el));
