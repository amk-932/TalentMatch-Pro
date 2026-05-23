const jobs = [
  {
    title: "Junior Software Engineer",
    company: "HarbourTech Solutions",
    location: "Sydney",
    salary: "$72k - $88k",
    type: "Full-time",
    mode: "Hybrid",
    level: "Entry-level",
    skills: ["JavaScript", "React", "Git", "APIs"],
    description: "Build and maintain web application features for business clients using clean frontend and backend practices.",
    score: 96
  },
  {
    title: "Data Analyst Intern",
    company: "InsightWorks",
    location: "Remote",
    salary: "$55k - $65k",
    type: "Internship",
    mode: "Remote",
    level: "Entry-level",
    skills: ["SQL", "Power BI", "Excel", "Python"],
    description: "Assist with reporting dashboards, data cleaning, and business insight preparation for internal teams.",
    score: 92
  },
  {
    title: "Business Systems Analyst",
    company: "Northline Digital",
    location: "Melbourne",
    salary: "$85k - $105k",
    type: "Full-time",
    mode: "On-site",
    level: "Mid-level",
    skills: ["Requirements", "UML", "Agile", "Stakeholders"],
    description: "Work with business teams to collect requirements and translate them into practical system improvements.",
    score: 89
  },
  {
    title: "UX/UI Designer",
    company: "Studio Atlas",
    location: "Sydney",
    salary: "$70k - $92k",
    type: "Part-time",
    mode: "Hybrid",
    level: "Entry-level",
    skills: ["Figma", "Wireframes", "User Research", "Prototyping"],
    description: "Design user-friendly digital interfaces, wireframes, and prototypes for web application products.",
    score: 86
  },
  {
    title: "Cyber Security Graduate",
    company: "SecureGate AU",
    location: "Brisbane",
    salary: "$76k - $90k",
    type: "Full-time",
    mode: "Hybrid",
    level: "Graduate",
    skills: ["Networking", "Wireshark", "Risk", "Linux"],
    description: "Support threat monitoring, network analysis, vulnerability reviews, and security documentation.",
    score: 84
  },
  {
    title: "Backend Developer",
    company: "CloudBridge",
    location: "Remote",
    salary: "$95k - $125k",
    type: "Contract",
    mode: "Remote",
    level: "Mid-level",
    skills: ["Node.js", "Databases", "APIs", "AWS"],
    description: "Develop scalable backend services, database models, and secure API integrations for SaaS products.",
    score: 81
  }
];

const candidates = [
  {
    name: "Aisha Rahman",
    title: "Graduate Software Developer",
    location: "Sydney",
    mode: "Hybrid",
    education: "Bachelor of Information Systems",
    experience: "1 year",
    skills: ["JavaScript", "React", "SQL", "Git"],
    score: 97,
    email: "aisha.rahman@example.com"
  },
  {
    name: "Daniel Chen",
    title: "Data Analyst",
    location: "Remote",
    mode: "Remote",
    education: "Bachelor of Computer Science",
    experience: "2 years",
    skills: ["Python", "Power BI", "SQL", "Excel"],
    score: 94,
    email: "daniel.chen@example.com"
  },
  {
    name: "Maya Patel",
    title: "UX/UI Designer",
    location: "Melbourne",
    mode: "Hybrid",
    education: "Diploma of Design",
    experience: "3 years",
    skills: ["Figma", "Research", "Wireframes", "Prototyping"],
    score: 91,
    email: "maya.patel@example.com"
  },
  {
    name: "Omar Hassan",
    title: "Business Analyst",
    location: "Sydney",
    mode: "On-site",
    education: "Bachelor of Business Information Systems",
    experience: "2 years",
    skills: ["Requirements", "Agile", "UML", "Communication"],
    score: 88,
    email: "omar.hassan@example.com"
  },
  {
    name: "Emily Johnson",
    title: "Cyber Security Graduate",
    location: "Brisbane",
    mode: "Hybrid",
    education: "Bachelor of Cyber Security",
    experience: "1 year",
    skills: ["Networking", "Linux", "Risk", "Wireshark"],
    score: 85,
    email: "emily.johnson@example.com"
  },
  {
    name: "Liam O'Connor",
    title: "Backend Developer",
    location: "Remote",
    mode: "Remote",
    education: "Bachelor of Software Engineering",
    experience: "4 years",
    skills: ["Node.js", "AWS", "Databases", "APIs"],
    score: 82,
    email: "liam.oconnor@example.com"
  }
];

const fuzzyMap = {
  "sofware": "software",
  "enginer": "engineer",
  "programmer": "software engineer",
  "coder": "software engineer",
  "devloper": "developer",
  "analist": "analyst",
  "sydny": "sydney",
  "hybird": "hybrid"
};

function normaliseSearch(value) {
  let text = (value || "").toLowerCase().trim();
  Object.entries(fuzzyMap).forEach(([wrong, correct]) => {
    text = text.replaceAll(wrong, correct);
  });
  return text;
}

function getCurrentPage() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  return path;
}

function setActiveNav() {
  const page = getCurrentPage();
  document.querySelectorAll('[data-nav]').forEach(link => {
    if (link.getAttribute('href') === page) link.classList.add('active');
  });
}


const AUTH_VERSION = 'V3';
const AUTH_LOGGED_IN_KEY = `talentMatchLoggedIn${AUTH_VERSION}`;
const AUTH_ROLE_KEY = `talentMatchRole${AUTH_VERSION}`;

function clearPreviousDemoSessions() {
  [
    'talentMatchLoggedIn',
    'talentMatchRole',
    'talentMatchLoggedInV1',
    'talentMatchRoleV1',
    'talentMatchLoggedInV2',
    'talentMatchRoleV2'
  ].forEach(key => localStorage.removeItem(key));
}

function isLoggedIn() {
  return localStorage.getItem(AUTH_LOGGED_IN_KEY) === 'true';
}

function getUserRole() {
  return isLoggedIn() ? (localStorage.getItem(AUTH_ROLE_KEY) || 'guest') : 'guest';
}

function setUserRole(role) {
  localStorage.setItem(AUTH_LOGGED_IN_KEY, 'true');
  localStorage.setItem(AUTH_ROLE_KEY, role);
  updateRoleSensitiveUI();
}

function updateRoleSensitiveUI() {
  const role = getUserRole();
  document.querySelectorAll('[data-employer-only]').forEach(element => {
    element.setAttribute('title', 'Employer login required');
  });

  document.querySelectorAll('[data-role-status]').forEach(element => {
    element.textContent = role === 'guest'
      ? 'Not logged in'
      : role === 'employer'
        ? 'Logged in as Employer'
        : 'Logged in as Candidate';
  });
}

function getRedirectTarget(role) {
  const params = new URLSearchParams(window.location.search);
  const redirect = params.get('redirect');
  if (redirect && /^[a-z0-9-]+\.html(?:\?[a-z0-9%=&_.+-]+)?$/i.test(redirect)) return redirect;
  return role === 'employer' ? 'employer-dashboard.html' : 'jobs.html';
}

const employerProtectedPages = new Set([
  'candidates.html',
  'employer-dashboard.html',
  'create-job.html',
  'recommended-candidates.html',
  'candidate-details.html'
]);

function getPageFromHref(href) {
  if (!href) return '';
  try {
    const url = new URL(href, window.location.href);
    return url.pathname.split('/').pop() || 'index.html';
  } catch (error) {
    return href.split('?')[0].split('#')[0];
  }
}

function setupProtectedLinks() {
  document.querySelectorAll('a[href]').forEach(link => {
    const targetPage = getPageFromHref(link.getAttribute('href'));
    if (!employerProtectedPages.has(targetPage)) return;

    link.addEventListener('click', event => {
      if (getUserRole() === 'employer') return;
      event.preventDefault();
      window.location.href = `login.html?redirect=${encodeURIComponent(targetPage)}&access=employer`;
    });
  });
}

function setupAuthPrompt() {
  const params = new URLSearchParams(window.location.search);
  const requiredAccess = params.get('access');
  if (!['employer', 'candidate'].includes(requiredAccess)) return;

  const authCard = document.querySelector('.auth-card');
  if (!authCard) return;

  const heading = authCard.querySelector('h1');
  const intro = authCard.querySelector('p.muted');
  const redirect = params.get('redirect') || (requiredAccess === 'employer' ? 'employer-dashboard.html' : 'jobs.html');
  const isRegister = getCurrentPage() === 'register.html';
  const accountLabel = requiredAccess === 'employer' ? 'Employer / Company' : 'Candidate';

  if (heading) heading.textContent = isRegister ? `Create a ${accountLabel.toLowerCase()} account` : `${accountLabel} login required`;
  if (intro) intro.textContent = isRegister
    ? `Create a ${accountLabel} account to continue with this option.`
    : `Please log in as a ${accountLabel} or create a ${accountLabel.toLowerCase()} account to continue.`;

  let alert = authCard.querySelector('[data-auth-alert]');
  if (!alert) {
    alert = document.createElement('div');
    alert.className = 'auth-alert';
    alert.setAttribute('data-auth-alert', 'true');
    authCard.querySelector('form')?.before(alert);
  }
  alert.innerHTML = requiredAccess === 'employer'
    ? '<strong>Login required:</strong> Candidate Search and Employer tools are only available after logging in with an employer account.'
    : '<strong>Login required:</strong> You must log in or create a candidate account before applying for a job.';

  authCard.querySelectorAll(`input[name="account"][value="${requiredAccess}"]`).forEach(input => {
    input.checked = true;
  });

  authCard.querySelectorAll('a[href="register.html"]').forEach(a => {
    a.href = `register.html?redirect=${encodeURIComponent(redirect)}&access=${requiredAccess}`;
  });
  authCard.querySelectorAll('a[href="login.html"]').forEach(a => {
    a.href = `login.html?redirect=${encodeURIComponent(redirect)}&access=${requiredAccess}`;
  });
}

function requireEmployerAccess() {
  if (document.body.dataset.requiresRole !== 'employer') return true;
  if (getUserRole() === 'employer') return true;

  const page = getCurrentPage();
  const isGuest = getUserRole() === 'guest';
  const main = document.querySelector('main');
  if (!main) return false;

  main.innerHTML = `
    <section class="section section-soft">
      <div class="container access-gate-wrap">
        <article class="notice-card access-gate">
          <span class="section-kicker">Employer Login Required</span>
          <h1>${isGuest ? 'Please log in or create an employer account' : 'This area is for employer accounts only'}</h1>
          <p>${isGuest
            ? 'Candidate Search and Employer tools are protected. To access this page, log in with an employer account or create a new Employer / Company account.'
            : 'You are currently logged in as a candidate. Candidate users can browse jobs and manage their own profile, but they cannot view candidate profiles or employer hiring tools.'}</p>
          <div class="card-actions">
            <a class="btn btn-primary" href="login.html?redirect=${page}&access=employer">Login as Employer</a>
            <a class="btn btn-secondary" href="register.html?redirect=${page}&access=employer">Create Employer Account</a>
            <a class="btn btn-ghost" href="jobs.html">Browse Jobs Instead</a>
          </div>
        </article>
      </div>
    </section>
  `;

  return false;
}

function setupMobileMenu() {
  const toggle = document.querySelector('.mobile-toggle');
  const menu = document.querySelector('.nav-menu');
  if (!toggle || !menu) return;
  toggle.addEventListener('click', () => {
    menu.classList.toggle('open');
    document.body.classList.toggle('no-scroll');
  });
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      document.body.classList.remove('no-scroll');
    });
  });
}

function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
}


const APPLICATIONS_KEY = 'talentMatchApplicationsV1';
let currentApplicationJob = null;
let lastJobRender = null;

function jobKey(title) {
  return (title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function getApplications() {
  try {
    return JSON.parse(localStorage.getItem(APPLICATIONS_KEY) || '[]');
  } catch (error) {
    return [];
  }
}

function saveApplications(applications) {
  localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(applications));
}

function hasApplied(jobTitle) {
  const key = jobKey(jobTitle);
  return getApplications().some(application => application.jobKey === key);
}

function saveApplication(application) {
  const applications = getApplications().filter(item => item.jobKey !== application.jobKey);
  applications.unshift(application);
  saveApplications(applications);
}

function findJobByTitle(title) {
  const key = jobKey(title);
  return jobs.find(job => jobKey(job.title) === key);
}

function getApplyRedirectPage(jobTitle) {
  const page = getCurrentPage();
  const safePage = page && page.endsWith('.html') ? page : 'jobs.html';
  return `${safePage}?apply=${encodeURIComponent(jobTitle)}`;
}

function createApplicationModal() {
  if (document.querySelector('[data-application-modal]')) return;
  const modal = document.createElement('div');
  modal.className = 'modal-backdrop';
  modal.setAttribute('data-application-modal', 'true');
  modal.hidden = true;
  modal.innerHTML = `
    <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="applicationModalTitle">
      <button class="modal-close" type="button" data-close-application aria-label="Close application form">×</button>
      <span class="section-kicker">Job Application</span>
      <h2 id="applicationModalTitle">Apply for this job</h2>
      <p class="muted" data-application-job-summary>Complete the form below to submit your application.</p>
      <form data-application-form>
        <div class="form-grid">
          <div class="form-field"><label for="appName">Full name *</label><input id="appName" name="candidateName" required placeholder="Enter your full name"></div>
          <div class="form-field"><label for="appEmail">Email *</label><input id="appEmail" name="email" type="email" required placeholder="name@example.com"></div>
          <div class="form-field"><label for="appPhone">Phone</label><input id="appPhone" name="phone" placeholder="+61 400 000 000"></div>
          <div class="form-field"><label for="appResume">Resume</label><input id="appResume" name="resume" type="file" accept=".pdf,.doc,.docx"></div>
        </div>
        <div class="form-field"><label for="appCover">Short cover note *</label><textarea id="appCover" name="coverNote" required rows="5" placeholder="Briefly explain why you are suitable for this role."></textarea></div>
        <div class="card-actions">
          <button class="btn btn-primary" type="submit">Submit Application</button>
          <button class="btn btn-ghost" type="button" data-close-application>Cancel</button>
        </div>
      </form>
    </div>
  `;
  document.body.appendChild(modal);

  modal.querySelectorAll('[data-close-application]').forEach(button => {
    button.addEventListener('click', closeApplicationModal);
  });
  modal.addEventListener('click', event => {
    if (event.target === modal) closeApplicationModal();
  });
  modal.querySelector('[data-application-form]').addEventListener('submit', submitApplicationForm);
}

function openApplicationModal(jobTitle) {
  const job = findJobByTitle(jobTitle);
  if (!job) {
    showToast('This job could not be found.');
    return;
  }

  if (getUserRole() !== 'candidate') {
    const redirect = getApplyRedirectPage(job.title);
    window.location.href = `login.html?redirect=${encodeURIComponent(redirect)}&access=candidate`;
    return;
  }

  if (hasApplied(job.title)) {
    showToast(`You have already applied for ${job.title}.`);
    return;
  }

  createApplicationModal();
  currentApplicationJob = job;
  const modal = document.querySelector('[data-application-modal]');
  const summary = modal.querySelector('[data-application-job-summary]');
  const form = modal.querySelector('[data-application-form]');
  form.reset();
  summary.textContent = `${job.title} at ${job.company} • ${job.location} • ${job.mode}`;
  modal.hidden = false;
  document.body.classList.add('no-scroll');
  form.querySelector('input[name="candidateName"]').focus();
}

function closeApplicationModal() {
  const modal = document.querySelector('[data-application-modal]');
  if (!modal) return;
  modal.hidden = true;
  document.body.classList.remove('no-scroll');
  currentApplicationJob = null;
}

function submitApplicationForm(event) {
  event.preventDefault();
  if (!currentApplicationJob) return;
  const form = event.currentTarget;
  const data = new FormData(form);
  const requiredMissing = ['candidateName', 'email', 'coverNote'].some(name => !String(data.get(name) || '').trim());
  if (requiredMissing) {
    showToast('Please complete all required application fields.');
    return;
  }
  const resumeFile = form.querySelector('input[name="resume"]')?.files?.[0];
  saveApplication({
    jobKey: jobKey(currentApplicationJob.title),
    jobTitle: currentApplicationJob.title,
    company: currentApplicationJob.company,
    location: currentApplicationJob.location,
    mode: currentApplicationJob.mode,
    candidateName: String(data.get('candidateName')).trim(),
    email: String(data.get('email')).trim(),
    phone: String(data.get('phone') || '').trim(),
    coverNote: String(data.get('coverNote')).trim(),
    resumeName: resumeFile ? resumeFile.name : 'No resume uploaded in prototype',
    status: 'Submitted',
    submittedAt: new Date().toLocaleString()
  });
  const title = currentApplicationJob.title;
  closeApplicationModal();
  showToast(`Application submitted for ${title}.`);
  if (typeof lastJobRender === 'function') lastJobRender();
}

function setupApplicationDeepLink() {
  const params = new URLSearchParams(window.location.search);
  const jobTitle = params.get('apply');
  if (!jobTitle || !document.querySelector('[data-job-list]')) return;
  setTimeout(() => openApplicationModal(jobTitle), 300);
}

function renderJobCard(job) {
  return `
    <article class="result-card">
      <div class="card-top">
        <div>
          <h3>${job.title}</h3>
          <p class="muted">${job.company} • ${job.location}</p>
        </div>
        <span class="match-pill">${job.score}% Match</span>
      </div>
      <div class="meta-row">
        <span class="tag yellow">${job.salary}</span>
        <span class="tag">${job.type}</span>
        <span class="tag">${job.mode}</span>
        <span class="tag green">${job.level}</span>
      </div>
      <p>${job.description}</p>
      <div class="meta-row">${job.skills.map(skill => `<span class="tag">${skill}</span>`).join('')}</div>
      <div class="match-meter" aria-label="Match score"><span style="--score:${job.score}%"></span></div>
      <div class="card-actions">
        <button class="btn ${hasApplied(job.title) ? 'btn-ghost' : 'btn-secondary'}" data-apply="${job.title}" ${hasApplied(job.title) ? 'disabled' : ''}>${hasApplied(job.title) ? 'Applied' : 'Apply Now'}</button>
        <button class="btn btn-ghost" data-save="${job.title}">Save Job</button>
      </div>
    </article>
  `;
}

function renderCandidateCard(candidate) {
  return `
    <article class="result-card">
      <div class="card-top">
        <div>
          <h3>${candidate.name}</h3>
          <p class="muted">${candidate.title} • ${candidate.location}</p>
        </div>
        <span class="match-pill">${candidate.score}% Match</span>
      </div>
      <div class="meta-row">
        <span class="tag yellow">${candidate.experience}</span>
        <span class="tag">${candidate.mode}</span>
        <span class="tag green">${candidate.education}</span>
      </div>
      <div class="meta-row">${candidate.skills.map(skill => `<span class="tag">${skill}</span>`).join('')}</div>
      <div class="match-meter" aria-label="Match score"><span style="--score:${candidate.score}%"></span></div>
      <div class="card-actions">
        <a class="btn btn-secondary" href="candidate-details.html">View Profile</a>
        <button class="btn btn-ghost" data-save-candidate="${candidate.name}">Save Candidate</button>
      </div>
    </article>
  `;
}

function bindCardActions() {
  document.querySelectorAll('[data-apply]').forEach(button => {
    button.addEventListener('click', () => openApplicationModal(button.dataset.apply));
  });
  document.querySelectorAll('[data-save]').forEach(button => {
    button.addEventListener('click', () => showToast(`${button.dataset.save} has been saved to your shortlist.`));
  });
  document.querySelectorAll('[data-save-candidate]').forEach(button => {
    button.addEventListener('click', () => showToast(`${button.dataset.saveCandidate} has been saved for review.`));
  });
}

function setupJobsPage({ recommended = false } = {}) {
  const list = document.querySelector('[data-job-list]');
  if (!list) return;
  const count = document.querySelector('[data-result-count]');
  const search = document.querySelector('[data-job-search]');
  const location = document.querySelector('[data-filter-location]');
  const type = document.querySelector('[data-filter-type]');
  const mode = document.querySelector('[data-filter-mode]');
  const level = document.querySelector('[data-filter-level]');
  const memberToggle = document.querySelector('[data-member-toggle]');

  function render() {
    const query = normaliseSearch(search?.value || '');
    const isMember = memberToggle?.checked || false;
    let data = [...jobs];

    if (query) {
      data = data.filter(job => {
        const haystack = normaliseSearch(`${job.title} ${job.company} ${job.location} ${job.type} ${job.mode} ${job.level} ${job.skills.join(' ')} ${job.description}`);
        return query.split(' ').every(term => haystack.includes(term));
      });
    }
    if (location?.value) data = data.filter(job => job.location === location.value);
    if (type?.value) data = data.filter(job => job.type === type.value);
    if (mode?.value) data = data.filter(job => job.mode === mode.value);
    if (level?.value) data = data.filter(job => job.level === level.value);

    data.sort((a, b) => b.score - a.score);
    if (recommended && !isMember) data = data.slice(0, 10);

    if (count) count.textContent = `${data.length} ${data.length === 1 ? 'result' : 'results'} found`;
    list.innerHTML = data.length ? data.map(renderJobCard).join('') : `<div class="empty-state">No jobs matched your search. Try another keyword or remove a filter.</div>`;
    bindCardActions();
  }

  [search, location, type, mode, level, memberToggle].filter(Boolean).forEach(el => {
    el.addEventListener(el.type === 'checkbox' ? 'change' : 'input', render);
    el.addEventListener('change', render);
  });

  document.querySelector('[data-clear-filters]')?.addEventListener('click', () => {
    [search, location, type, mode, level].filter(Boolean).forEach(el => el.value = '');
    render();
    showToast('Filters cleared.');
  });

  lastJobRender = render;
  render();
  setupApplicationDeepLink();
}

function setupCandidatesPage({ recommended = false } = {}) {
  const list = document.querySelector('[data-candidate-list]');
  if (!list) return;
  const count = document.querySelector('[data-result-count]');
  const search = document.querySelector('[data-candidate-search]');
  const location = document.querySelector('[data-filter-location]');
  const mode = document.querySelector('[data-filter-mode]');
  const skill = document.querySelector('[data-filter-skill]');
  const education = document.querySelector('[data-filter-education]');
  const memberToggle = document.querySelector('[data-member-toggle]');

  function render() {
    const query = normaliseSearch(search?.value || '');
    const isMember = memberToggle?.checked || false;
    let data = [...candidates];

    if (query) {
      data = data.filter(candidate => {
        const haystack = normaliseSearch(`${candidate.name} ${candidate.title} ${candidate.location} ${candidate.mode} ${candidate.education} ${candidate.experience} ${candidate.skills.join(' ')}`);
        return query.split(' ').every(term => haystack.includes(term));
      });
    }
    if (location?.value) data = data.filter(candidate => candidate.location === location.value);
    if (mode?.value) data = data.filter(candidate => candidate.mode === mode.value);
    if (skill?.value) data = data.filter(candidate => candidate.skills.includes(skill.value));
    if (education?.value) data = data.filter(candidate => candidate.education.includes(education.value));

    data.sort((a, b) => b.score - a.score);
    if (recommended && !isMember) data = data.slice(0, 10);

    if (count) count.textContent = `${data.length} ${data.length === 1 ? 'candidate' : 'candidates'} found`;
    list.innerHTML = data.length ? data.map(renderCandidateCard).join('') : `<div class="empty-state">No candidates matched your search. Try another keyword or remove a filter.</div>`;
    bindCardActions();
  }

  [search, location, mode, skill, education, memberToggle].filter(Boolean).forEach(el => {
    el.addEventListener(el.type === 'checkbox' ? 'change' : 'input', render);
    el.addEventListener('change', render);
  });

  document.querySelector('[data-clear-filters]')?.addEventListener('click', () => {
    [search, location, mode, skill, education].filter(Boolean).forEach(el => el.value = '');
    render();
    showToast('Candidate filters cleared.');
  });

  render();
}


function setupCandidateDetails() {
  const target = document.querySelector('[data-candidate-detail]');
  if (!target) return;
  const candidate = candidates[0];
  target.innerHTML = `
    <div class="container dashboard-grid">
      <section class="profile-summary">
        <div class="avatar-row"><div class="avatar">${candidate.name.split(' ').map(part => part[0]).join('')}</div><div><h2>${candidate.name}</h2><p class="muted">${candidate.title} • ${candidate.location} • ${candidate.mode}</p></div></div>
        <span class="match-pill">${candidate.score}% Match for Junior Software Engineer</span>
        <div class="match-meter"><span style="--score:${candidate.score}%"></span></div>
        <div class="detail-grid">
          <div class="detail-box"><span>Email</span><strong>${candidate.email}</strong></div>
          <div class="detail-box"><span>Education</span><strong>${candidate.education}</strong></div>
          <div class="detail-box"><span>Experience</span><strong>${candidate.experience}</strong></div>
          <div class="detail-box"><span>Preferred Location</span><strong>${candidate.location}</strong></div>
          <div class="detail-box"><span>Work Mode</span><strong>${candidate.mode}</strong></div>
          <div class="detail-box"><span>Major</span><strong>Business Information Systems</strong></div>
        </div>
        <div>
          <h2>Skills</h2>
          <div class="meta-row">${candidate.skills.map(skill => `<span class="tag">${skill}</span>`).join('')}</div>
        </div>
        <div>
          <h2>Work Experience</h2>
          <p class="muted">Worked on student web application projects, frontend UI implementation, database-related coursework, and agile team collaboration.</p>
        </div>
        <div class="card-actions"><button class="btn btn-primary" data-toast="Candidate contact request sent.">Contact Candidate</button><button class="btn btn-ghost" data-toast="Candidate saved to shortlist.">Save Candidate</button><button class="btn btn-secondary" data-toast="Resume preview opened.">Preview Resume</button></div>
      </section>
      <aside class="notice-card">
        <h2>Suitability Breakdown</h2>
        <ul class="check-list">
          <li>Strong skill match with React, JavaScript, SQL, and Git.</li>
          <li>Preferred work mode matches the job’s hybrid requirement.</li>
          <li>Candidate location matches the Sydney job location.</li>
          <li>Education aligns with information systems and software development needs.</li>
        </ul>
      </aside>
    </div>
  `;
  setupDemoButtons();
}

function setupForms() {
  document.querySelectorAll('form[data-demo-form]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const required = form.querySelectorAll('[required]');
      const invalid = [...required].find(field => {
        if (field.type === 'radio') {
          return !form.querySelector(`input[name="${field.name}"]:checked`);
        }
        return !field.value.trim();
      });
      if (invalid) {
        invalid.focus();
        showToast('Please complete all required fields.');
        return;
      }

      const selectedAccount = form.querySelector('input[name="account"]:checked');
      const selectedRole = selectedAccount ? selectedAccount.value : getUserRole();
      const params = new URLSearchParams(window.location.search);
      const requiredAccess = params.get('access');
      if (requiredAccess === 'employer' && selectedRole !== 'employer') {
        showToast('Please choose Employer / Company to access this option.');
        return;
      }
      if (requiredAccess === 'candidate' && selectedRole !== 'candidate') {
        showToast('Please choose Candidate to apply for jobs.');
        return;
      }
      if (selectedAccount) setUserRole(selectedRole);

      showToast(form.dataset.success || 'Submitted successfully.');
      form.reset();

      if (form.closest('.auth-card')) {
        const target = getRedirectTarget(selectedRole);
        setTimeout(() => {
          window.location.href = target;
        }, 700);
      }
    });
  });
}

function setupMembershipTabs() {
  const tabs = document.querySelectorAll('[data-plan-tab]');
  const target = document.querySelector('[data-plan-context]');
  if (!tabs.length || !target) return;
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const type = tab.dataset.planTab;
      target.textContent = type === 'candidate'
        ? 'Membership for candidates unlocks unlimited recommended jobs and advanced career matching.'
        : 'Membership for employers unlocks unlimited recommended candidates and stronger hiring visibility.';
    });
  });
}

function setupDemoButtons() {
  document.querySelectorAll('[data-toast]').forEach(el => {
    el.addEventListener('click', () => showToast(el.dataset.toast));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  clearPreviousDemoSessions();
  setActiveNav();
  setupMobileMenu();
  updateRoleSensitiveUI();
  setupProtectedLinks();
  setupAuthPrompt();
  if (!requireEmployerAccess()) return;
  setupForms();
  setupMembershipTabs();
  setupDemoButtons();
  setupJobsPage({ recommended: document.body.dataset.page === 'recommended-jobs' });
  setupCandidatesPage({ recommended: document.body.dataset.page === 'recommended-candidates' });
  setupCandidateDetails();
});
