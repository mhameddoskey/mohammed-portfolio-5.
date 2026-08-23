const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

document.querySelector('#year').textContent = new Date().getFullYear();

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme) root.dataset.theme = savedTheme;

const defaultContent = {
  profile: { brand: 'DATA//AI', label: '× LEGNA' },
  hero: {
    eyebrow: 'LEGNA / Intelligence in action',
    titlePrefix: 'Data analytics.',
    rotatingWords: ['Intelligence', 'Automation', 'Decisions'],
    titleSuffix: 'in motion.',
    lede: 'Data Analytics & AI Automation Professional',
    body: '9+ years of experience building data pipelines, optimizing performance monitoring, and leveraging LLMs.',
    primaryCta: 'View My Work',
    secondaryCta: 'Book a consultation'
  },
  experience: [
    { role: 'Data Analyst', company: 'WADE Company', meta: 'Mar 2026 - Aug 2026 / Dashboards / Data Governance', bullets: ['Developed and maintained 10 executive dashboards and 20 recurring reports supporting 8 departments.', 'Reduced average report turnaround time from approximately 55 minutes to under 43 minutes through reporting optimization.', 'Improved data reliability through standardized validation and quality-control procedures while collaborating on KPIs, budgets, and reporting requirements.'] },
    { role: "Planning and Data Team Lead", company: "Prime Minister's Office (KRI)", meta: 'Jun 2024 - Nov 2025 / National Planning / Performance Systems', bullets: ['Led a national planning and data team supporting a strategic electricity-sector initiative.', 'Designed monitoring frameworks, reporting structures, and performance-tracking systems to guide national project execution.', 'Coordinated multi-location data collection, validation, and reporting across government stakeholders.'] },
    { role: 'MEAL Lead', company: 'Wedo Company', meta: 'Dec 2023 - May 2024 / MEAL Systems / Accountability', bullets: ['Designed organizational MEAL systems, indicators, tools, and project logframes to elevate program quality.', 'Established accountability and beneficiary feedback mechanisms with child protection standards integrated into operations.', 'Delivered capacity-building sessions and supported proposal development and resource mobilization.'] },
    { role: 'Monitoring, Evaluation & Information Management', company: 'International Rescue Committee', meta: 'Jun 2017 - Dec 2023 / Humanitarian Data / Research', bullets: ['Coordinated MEAL functions across 7 donor-funded projects and led more than 100 assessments and surveys across child protection, livelihoods, and basic services.', 'Cleaned and analyzed 500,000+ records for reporting and operational decision-making.', 'Built recurring dashboards, donor reports, audit-ready databases, and data-quality systems for complex humanitarian portfolios.'] }
  ],
  project: { number: 'PROJECT 001', title: 'Automated Job Search & Application Architecture', description: 'A locally-hosted, automated platform designed to aggregate tiered job markets.', detail: 'Features local vector matching (CV to job description) and automated CV tailoring using AI/LLM APIs.', details: ['Tiered job-market aggregation and structured intake.', 'Local semantic matching to keep candidate data private.', 'AI-assisted tailoring for role-specific applications.'] },
  legna: { intro: 'LEGNA combines business thinking, data, automation, and AI to solve practical problems with measurable outcomes.', whatTitle: 'What LEGNA does', whatBody: 'Automate repetitive workflows, make performance visible, and turn raw data into practical insights, trends, and forecasts.', tags: ['AI Automation', 'Business Intelligence', 'Data Analytics', 'Process Improvement'], processTitle: 'From discovery to support', processBody: 'Discover the opportunity, assess the process, design the solution, implement the change, train the team, and support the system.' },
  skills: { technologies: ['Python', 'SQL', 'Power BI', 'LLM APIs'], competencies: ['Data Analytics', 'AI Automation', 'Pipeline Architecture', 'Performance Monitoring'] },
  contact: { body: 'Let’s turn it into a clear, useful system.', email: 'Mohammed.moafak93@gmail.com', linkedin: 'https://www.linkedin.com/in/mohammed-muwafaq-1ba232138?utm_source=share_via&utm_content=profile&utm_medium=member_android' }
};

const content = JSON.parse(localStorage.getItem('portfolio-content') || 'null') || defaultContent;
const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character]));
const applySiteContent = (siteContent) => {
  const brand = document.querySelector('.brand');
  brand.querySelector('span:not(.brand-mark)').textContent = siteContent.profile.brand;
  brand.querySelector('small').textContent = siteContent.profile.label;
  const hero = siteContent.hero;
  document.querySelector('.hero .eyebrow').innerHTML = `<span class="status-dot"></span> ${escapeHtml(hero.eyebrow)}`;
  document.querySelector('.hero h1').innerHTML = `${escapeHtml(hero.titlePrefix)}<br><em id="typewriter">${escapeHtml(hero.rotatingWords[0])}</em> ${escapeHtml(hero.titleSuffix)}`;
  document.querySelector('.hero-lede').textContent = hero.lede;
  document.querySelector('.hero-body').textContent = hero.body;
  document.querySelector('.hero-actions .button-primary').childNodes[0].textContent = `${hero.primaryCta} `;
  document.querySelector('.hero-actions .button-quiet').childNodes[0].textContent = `${hero.secondaryCta} `;
  document.querySelector('.experience-list').innerHTML = siteContent.experience.map((item, index) => `<article class="experience-item reveal"><div class="item-index">${String(index + 1).padStart(2, '0')}</div><div><p class="item-role">${escapeHtml(item.role)} <span>|</span> ${escapeHtml(item.company)}</p><p class="item-meta">${escapeHtml(item.meta)}</p><ul>${item.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join('')}</ul></div><div class="item-arrow">↗</div></article>`).join('');
  document.querySelector('.project-number').textContent = siteContent.project.number;
  document.querySelector('.project-copy h3').textContent = siteContent.project.title;
  document.querySelectorAll('.project-copy > p:not(.project-number)')[0].textContent = siteContent.project.description;
  document.querySelectorAll('.project-copy > p:not(.project-number)')[1].textContent = siteContent.project.detail;
  document.querySelector('.project-details').innerHTML = siteContent.project.details.map((detail) => `<li>${escapeHtml(detail)}</li>`).join('');
  document.querySelector('.legna-section .section-intro').textContent = siteContent.legna.intro;
  document.querySelector('.legna-card h3').textContent = siteContent.legna.whatTitle;
  document.querySelector('.legna-card p').textContent = siteContent.legna.whatBody;
  document.querySelector('.legna-card .tag-list').innerHTML = siteContent.legna.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('');
  document.querySelector('.legna-card-dark h3').textContent = siteContent.legna.processTitle;
  document.querySelector('.legna-card-dark p').textContent = siteContent.legna.processBody;
  const skillLists = document.querySelectorAll('#skills .tag-list');
  skillLists[0].innerHTML = siteContent.skills.technologies.map((skill) => `<span>${escapeHtml(skill)}</span>`).join('');
  skillLists[1].innerHTML = siteContent.skills.competencies.map((skill) => `<span>${escapeHtml(skill)}</span>`).join('');
  document.querySelector('.contact-copy > p:not(.eyebrow)').textContent = siteContent.contact.body;
  const contactLinks = document.querySelectorAll('.contact-links a');
  contactLinks[0].href = `mailto:${siteContent.contact.email}`;
  contactLinks[0].childNodes[0].textContent = `${siteContent.contact.email} `;
  contactLinks[1].href = siteContent.contact.linkedin;
};
applySiteContent(content);

themeToggle.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = nextTheme;
  localStorage.setItem('portfolio-theme', nextTheme);
});

menuToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

document.querySelector('.contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector('button');
  button.innerHTML = 'Ready to connect <span>✓</span>';
});

const canvas = document.querySelector('#ambient-canvas');
const context = canvas.getContext('2d');
const particles = [];
let pointer = { x: -100, y: -100 };

function resizeCanvas() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * pixelRatio;
  canvas.height = window.innerHeight * pixelRatio;
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

function seedParticles() {
  particles.length = 0;
  const count = Math.min(48, Math.floor(window.innerWidth / 28));
  for (let index = 0; index < count; index += 1) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: Math.random() * 2 + 1,
      speed: Math.random() * 0.25 + 0.08,
      drift: Math.random() * 0.7 - 0.35,
      hue: index % 3
    });
  }
}

function drawAmbient() {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles.forEach((particle, index) => {
    particle.y -= particle.speed;
    particle.x += particle.drift * 0.08;
    if (particle.y < -10) particle.y = window.innerHeight + 10;
    if (particle.x < -10) particle.x = window.innerWidth + 10;
    if (particle.x > window.innerWidth + 10) particle.x = -10;
    const distance = Math.hypot(pointer.x - particle.x, pointer.y - particle.y);
    const alpha = distance < 180 ? 0.45 : 0.16;
    const colors = ['91,212,223', '216,243,77', '240,120,75'];
    context.fillStyle = `rgba(${colors[particle.hue]},${alpha})`;
    context.beginPath();
    context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    context.fill();
    if (distance < 170 && index % 4 === 0) {
      context.strokeStyle = `rgba(${colors[particle.hue]},.12)`;
      context.beginPath();
      context.moveTo(particle.x, particle.y);
      context.lineTo(pointer.x, pointer.y);
      context.stroke();
    }
  });
  requestAnimationFrame(drawAmbient);
}

window.addEventListener('resize', () => { resizeCanvas(); seedParticles(); });
window.addEventListener('pointermove', (event) => {
  pointer = { x: event.clientX, y: event.clientY };
  const cursor = document.querySelector('.cursor-dot');
  cursor.style.left = `${event.clientX}px`;
  cursor.style.top = `${event.clientY}px`;
  cursor.style.opacity = '1';
});

document.querySelectorAll('a, button, input, textarea').forEach((element) => {
  element.addEventListener('mouseenter', () => document.querySelector('.cursor-dot').classList.add('active'));
  element.addEventListener('mouseleave', () => document.querySelector('.cursor-dot').classList.remove('active'));
});

document.querySelectorAll('.magnetic').forEach((element) => {
  element.addEventListener('pointermove', (event) => {
    const bounds = element.getBoundingClientRect();
    const x = (event.clientX - bounds.left - bounds.width / 2) * 0.12;
    const y = (event.clientY - bounds.top - bounds.height / 2) * 0.12;
    element.style.transform = `translate(${x}px, ${y}px)`;
  });
  element.addEventListener('pointerleave', () => { element.style.transform = ''; });
});

const typewriter = document.querySelector('#typewriter');
const typeWords = content.hero.rotatingWords;
let typeIndex = 0;
let typePosition = typeWords[0].length;
let deleting = true;

function typeLoop() {
  const currentWord = typeWords[typeIndex];
  typewriter.textContent = currentWord.slice(0, typePosition);
  if (deleting) typePosition -= 1;
  else typePosition += 1;
  if (typePosition === 0) { deleting = false; typeIndex = (typeIndex + 1) % typeWords.length; }
  if (typePosition === typeWords[typeIndex].length) { deleting = true; setTimeout(typeLoop, 1500); return; }
  setTimeout(typeLoop, deleting ? 70 : 110);
}

let lastScroll = 0;
window.addEventListener('scroll', () => {
  const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = pageHeight ? (window.scrollY / pageHeight) * 100 : 0;
  document.querySelector('.scroll-progress').style.width = `${progress}%`;
  lastScroll = window.scrollY;
});

const countObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const target = entry.target;
    const end = Number(target.dataset.count);
    let current = 0;
    const step = Math.max(1, Math.ceil(end / 30));
    const count = () => {
      current = Math.min(end, current + step);
      target.textContent = current;
      if (current < end) requestAnimationFrame(count);
    };
    count();
    observer.unobserve(target);
  });
});

resizeCanvas();
seedParticles();
drawAmbient();
typeLoop();
document.querySelectorAll('[data-count]').forEach((metric) => countObserver.observe(metric));
