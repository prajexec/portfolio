/* ==========================================================================
   KING · PRIYANSHU — APP LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  if (typeof PORTFOLIO_DATA !== 'undefined') {
    initPortfolio(PORTFOLIO_DATA);
  }
  setupTabs();
  setupTheme();
  setupKingEngine();
});

/* ═══════════ RENDERERS ═══════════ */

function initPortfolio(data) {
  document.getElementById('profile-bio').textContent = data.profile.bio;
  document.getElementById('profile-quote').textContent = data.profile.kingQuote;
  renderTimeline(data.experience);
  renderProjects(data.projects);
  renderSkills(data.skills);
  renderEducation(data.education);
  renderAchievements(data.achievements);
}

function renderTimeline(experience) {
  const el = document.getElementById('timeline-container');
  if (!el) return;
  el.innerHTML = experience.map(exp => `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <h3 class="tl-role">${exp.role}</h3>
        <div class="tl-company">${exp.company}</div>
        <div class="tl-meta">${exp.period} · ${exp.location}</div>
        <div class="tl-tags">${exp.skills.map(s => `<span class="tag">${s}</span>`).join('')}</div>
        <ul class="tl-bullets">${exp.highlights.map(h => `<li>${h}</li>`).join('')}</ul>
      </div>
    </div>
  `).join('');
}

function renderProjects(projects) {
  const el = document.getElementById('projects-grid');
  if (!el) return;
  el.innerHTML = projects.map(p => `
    <article class="proj-card">
      <h3>${p.title}</h3>
      <div class="proj-tagline">${p.tagline}</div>
      <p class="proj-desc">${p.description}</p>
      <div class="proj-tech">${p.technologies.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      <div class="proj-links">
        <a href="${p.demo}" class="proj-link" target="_blank" rel="noopener">demo</a>
        <a href="${p.repo}" class="proj-link" target="_blank" rel="noopener">repo</a>
      </div>
    </article>
  `).join('');
}

function renderSkills(skills) {
  const el = document.getElementById('skills-grid');
  if (!el) return;
  const cats = {
    'Languages': skills.languages,
    'Frontend': skills.frontend,
    'Backend': skills.backend,
    'Databases': skills.database,
    'Tools': skills.tools
  };
  el.innerHTML = Object.entries(cats).map(([title, list]) => {
    if (!list || !list.length) return '';
    return `
      <div class="skill-card">
        <h4 class="skill-card-title">${title}</h4>
        <div class="skill-tags">${list.map(s => `<span class="tag">${s}</span>`).join('')}</div>
      </div>`;
  }).join('');
}

function renderEducation(education) {
  const el = document.getElementById('education-container');
  if (!el) return;
  el.innerHTML = education.map(e => `
    <div class="edu-card">
      <h4>${e.institution}</h4>
      <div class="degree">${e.degree}</div>
      <div class="edu-meta-row">
        <span>${e.period}</span>
        <strong>${e.score}</strong>
      </div>
    </div>
  `).join('');
}

const ACH_ICONS = { 'Hackathons': '🏆', 'Awards': '⭐', 'Certifications': '📜', 'Publications': '📄' };

function renderAchievements(achievements) {
  const el = document.getElementById('achievements-container');
  if (!el) return;
  el.innerHTML = achievements.map(a => `
    <div class="ach-card">
      <div class="ach-icon">${ACH_ICONS[a.title] || '✦'}</div>
      <div class="ach-text">
        <h4>${a.title}</h4>
        <p>${a.details}</p>
      </div>
    </div>
  `).join('');
}

/* ═══════════ TAB SWITCHING ═══════════ */

function setupTabs() {
  const btns = document.querySelectorAll('.tab-btn');
  const panes = document.querySelectorAll('.tab-content');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      panes.forEach(p => {
        p.classList.remove('active-content');
        if (p.id === `${target}-tab`) p.classList.add('active-content');
      });
    });
  });
}

/* ═══════════ THEME TOGGLE ═══════════ */

function setupTheme() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  if (localStorage.getItem('theme') === 'night') {
    document.documentElement.setAttribute('data-theme', 'night');
  }
  btn.addEventListener('click', () => {
    const isNight = document.documentElement.getAttribute('data-theme') === 'night';
    if (isNight) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'day');
    } else {
      document.documentElement.setAttribute('data-theme', 'night');
      localStorage.setItem('theme', 'night');
    }
  });
}

/* ═══════════ KING ENGINE ═══════════ */

function setupKingEngine() {
  const heartTrigger = document.getElementById('king-trigger-heart');
  const buttonTrigger = document.getElementById('king-engine-btn');
  if (!heartTrigger || !buttonTrigger) return;

  let audioCtx = null;
  let running = false;
  let nextTime = 0;
  let timer = null;

  function initAudio() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
  }

  function thump(time, freq, vol, dur) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const lp = audioCtx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    osc.frequency.exponentialRampToValueAtTime(12, time + dur);
    gain.gain.setValueAtTime(vol, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(80, time);

    osc.connect(lp).connect(gain).connect(audioCtx.destination);
    osc.start(time);
    osc.stop(time + dur);
  }

  function schedule() {
    if (!running) return;
    while (nextTime < audioCtx.currentTime + 0.1) {
      thump(nextTime, 55, 0.95, 0.16);
      thump(nextTime + 0.18, 48, 1.15, 0.22);
      nextTime += 1.2;
    }
    timer = setTimeout(schedule, 50);
  }

  function start() {
    initAudio();
    running = true;
    document.body.classList.add('king-engine-active');
    buttonTrigger.textContent = '⚡ Stop King Engine';
    nextTime = audioCtx.currentTime;
    schedule();
  }

  function stop() {
    running = false;
    document.body.classList.remove('king-engine-active');
    buttonTrigger.textContent = '⚡ Start King Engine';
    if (timer) { clearTimeout(timer); timer = null; }
  }

  function toggle() { running ? stop() : start(); }

  heartTrigger.addEventListener('click', e => { e.preventDefault(); toggle(); });
  buttonTrigger.addEventListener('click', e => { e.preventDefault(); toggle(); });
}
