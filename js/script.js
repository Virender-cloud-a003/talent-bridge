// ===== STATE =====
const state = {
  currentUser: null,
  role: null,
  loginRole: 'candidate',
  jobs: [],
  applications: [],
  editingJobId: null,
  experience: [],
  education: [],
  currentPage: 1,
  jobsPerPage: 5,
  companyProfile: {}
};

// ===== SEED DATA =====
function seedData() {
  // Demo accounts
  const accounts = JSON.parse(localStorage.getItem('tb_accounts') || '[]');
  if (!accounts.find(a => a.email === 'candidate@demo.com')) {
    accounts.push({ email: 'candidate@demo.com', password: 'demo123', role: 'candidate', name: 'Alex Chen', title: 'Full Stack Developer' });
  }
  if (!accounts.find(a => a.email === 'employer@demo.com')) {
    accounts.push({ email: 'employer@demo.com', password: 'demo123', role: 'employer', company: 'NovaTech Solutions', name: 'Jordan Lee', industry: 'Technology' });
  }
  localStorage.setItem('tb_accounts', JSON.stringify(accounts));

  // Seed jobs if empty
  if (!localStorage.getItem('tb_jobs')) {
    const jobs = [
      { id: 'j1', title: 'Senior React Developer', company: 'NovaTech Solutions', companyId: 'employer@demo.com', type: 'Full-time', category: 'Engineering', location: 'Bengaluru / Remote', exp: 'Senior Level', salMin: 18, salMax: 28, desc: 'We are looking for a skilled React developer to join our product team. You will build scalable frontend applications using modern React patterns and collaborate with our design and backend teams.', skills: ['React', 'TypeScript', 'Redux', 'REST APIs'], deadline: '2026-03-15', status: 'active', posted: '2026-02-10' },
      { id: 'j2', title: 'UI/UX Designer', company: 'PixelCraft Studio', companyId: 'other@demo.com', type: 'Remote', category: 'Design', location: 'Remote', exp: 'Mid Level', salMin: 10, salMax: 16, desc: 'Join our design team and craft exceptional user experiences for our SaaS products. You will work on end-to-end design from wireframes to polished prototypes.', skills: ['Figma', 'Prototyping', 'Design Systems', 'User Research'], deadline: '2026-03-20', status: 'active', posted: '2026-02-08' },
      { id: 'j3', title: 'Data Engineer', company: 'Analytics Hub', companyId: 'other2@demo.com', type: 'Full-time', category: 'Data Science', location: 'Hyderabad', exp: 'Mid Level', salMin: 15, salMax: 22, desc: 'Build and maintain scalable data pipelines. Work with petabytes of data to drive business insights across our platform.', skills: ['Python', 'Spark', 'Airflow', 'PostgreSQL'], deadline: '2026-03-25', status: 'active', posted: '2026-02-07' },
      { id: 'j4', title: 'DevOps Engineer', company: 'CloudBase Inc', companyId: 'other3@demo.com', type: 'Full-time', category: 'Engineering', location: 'Pune', exp: 'Senior Level', salMin: 20, salMax: 30, desc: 'Lead our infrastructure automation and CI/CD initiatives. You will manage Kubernetes clusters and drive DevOps best practices across the organization.', skills: ['Kubernetes', 'Terraform', 'AWS', 'Docker', 'CI/CD'], deadline: '2026-03-30', status: 'active', posted: '2026-02-05' },
      { id: 'j5', title: 'Product Marketing Manager', company: 'GrowthLoop', companyId: 'other4@demo.com', type: 'Full-time', category: 'Marketing', location: 'Mumbai', exp: 'Mid Level', salMin: 12, salMax: 18, desc: 'Drive go-to-market strategy for our B2B SaaS platform. You will own product positioning, messaging, and launch campaigns.', skills: ['GTM Strategy', 'Content Marketing', 'Analytics', 'Copywriting'], deadline: '2026-04-01', status: 'active', posted: '2026-02-03' },
      { id: 'j6', title: 'Backend Developer (Node.js)', company: 'NovaTech Solutions', companyId: 'employer@demo.com', type: 'Full-time', category: 'Engineering', location: 'Bengaluru', exp: 'Mid Level', salMin: 12, salMax: 20, desc: 'Build robust RESTful APIs and microservices. Collaborate with frontend teams and product managers to deliver scalable backend systems.', skills: ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'Docker'], deadline: '2026-03-28', status: 'active', posted: '2026-02-01' },
      { id: 'j7', title: 'Financial Analyst Intern', company: 'Capital Works', companyId: 'other5@demo.com', type: 'Internship', category: 'Finance', location: 'Delhi', exp: 'Entry Level', salMin: 2, salMax: 4, desc: 'Support our finance team in financial modeling, reporting, and analysis. Great opportunity for final-year students and fresh graduates.', skills: ['Excel', 'Financial Modeling', 'PowerPoint', 'SQL'], deadline: '2026-03-10', status: 'active', posted: '2026-01-30' },
      { id: 'j8', title: 'Machine Learning Engineer', company: 'IntelliBot AI', companyId: 'other6@demo.com', type: 'Remote', category: 'Data Science', location: 'Remote', exp: 'Senior Level', salMin: 25, salMax: 40, desc: 'Research and productionize ML models for our NLP platform. Work with cutting-edge transformer architectures and large language models.', skills: ['Python', 'PyTorch', 'Transformers', 'MLOps', 'CUDA'], deadline: '2026-04-10', status: 'active', posted: '2026-01-28' },
    ];
    localStorage.setItem('tb_jobs', JSON.stringify(jobs));
  }

  state.jobs = JSON.parse(localStorage.getItem('tb_jobs') || '[]');
  state.applications = JSON.parse(localStorage.getItem('tb_applications') || '[]');
}

// ===== MODAL FUNCTIONS =====
function showModal(type) {
  document.getElementById('modal-overlay').classList.remove('hidden');
  ['modal-login','modal-register','modal-employer-register'].forEach(m => {
    document.getElementById(m).classList.add('hidden');
  });
  document.getElementById('modal-' + type).classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
  document.body.style.overflow = '';
}

function closeModalOutside(e) {
  if (e.target === document.getElementById('modal-overlay')) closeModal();
}

function setLoginRole(role, btn) {
  state.loginRole = role;
  btn.closest('.tabs').querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// ===== AUTH =====
function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  const pw = document.getElementById('login-password').value;
  const accounts = JSON.parse(localStorage.getItem('tb_accounts') || '[]');
  const acc = accounts.find(a => a.email === email && a.password === pw);

  if (!acc) { showToast('Invalid email or password', 'error'); return; }
  if (acc.role !== state.loginRole) { showToast(`This account is registered as ${acc.role}. Please select the correct role.`, 'error'); return; }

  state.currentUser = acc;
  state.role = acc.role;
  closeModal();

  if (acc.role === 'candidate') launchCandidateDashboard(acc);
  else launchEmployerDashboard(acc);

  showToast(`Welcome back, ${acc.name || acc.company}! 👋`, 'success');
}

function handleCandidateRegister(e) {
  e.preventDefault();
  const email = document.getElementById('c-email').value.trim();
  const accounts = JSON.parse(localStorage.getItem('tb_accounts') || '[]');
  if (accounts.find(a => a.email === email)) { showToast('Email already registered', 'error'); return; }

  const acc = {
    email,
    password: document.getElementById('c-password').value,
    role: 'candidate',
    name: document.getElementById('c-fname').value + ' ' + document.getElementById('c-lname').value,
    title: document.getElementById('c-title').value
  };
  accounts.push(acc);
  localStorage.setItem('tb_accounts', JSON.stringify(accounts));

  state.currentUser = acc;
  state.role = 'candidate';
  closeModal();
  launchCandidateDashboard(acc);
  showToast('Account created! Welcome to TalentBridge 🎉', 'success');
}

function handleEmployerRegister(e) {
  e.preventDefault();
  const email = document.getElementById('e-email').value.trim();
  const accounts = JSON.parse(localStorage.getItem('tb_accounts') || '[]');
  if (accounts.find(a => a.email === email)) { showToast('Email already registered', 'error'); return; }

  const acc = {
    email,
    password: document.getElementById('e-password').value,
    role: 'employer',
    name: document.getElementById('e-name').value,
    company: document.getElementById('e-company').value,
    industry: document.getElementById('e-industry').value
  };
  accounts.push(acc);
  localStorage.setItem('tb_accounts', JSON.stringify(accounts));

  state.currentUser = acc;
  state.role = 'employer';
  closeModal();
  launchEmployerDashboard(acc);
  showToast('Company registered! Welcome to TalentBridge 🎉', 'success');
}

function logout() {
  state.currentUser = null;
  state.role = null;
  document.getElementById('landing').classList.remove('hidden');
  document.getElementById('candidate-app').classList.add('hidden');
  document.getElementById('employer-app').classList.add('hidden');
  showToast('Signed out successfully', 'success');
}

// ===== CANDIDATE DASHBOARD =====
function launchCandidateDashboard(user) {
  document.getElementById('landing').classList.add('hidden');
  document.getElementById('candidate-app').classList.remove('hidden');

  const initials = user.name.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2);
  document.getElementById('c-avatar').textContent = initials;
  document.getElementById('profile-av').textContent = initials;
  document.getElementById('c-username').textContent = user.name;
  document.getElementById('c-welcome').textContent = getGreeting() + ', ' + user.name.split(' ')[0] + ' 👋';

  // Populate profile form
  document.getElementById('p-name').value = user.name || '';
  document.getElementById('p-title').value = user.title || '';
  updateProfileDisplay();

  renderCandidateDashboard();
  renderJobSearch();
  renderCandidateApplications();
}

function renderCandidateDashboard() {
  const userApps = state.applications.filter(a => a.candidateEmail === state.currentUser?.email);
  document.getElementById('c-stat-apps').textContent = userApps.length;
  document.getElementById('c-stat-short').textContent = userApps.filter(a=>a.status==='Shortlisted').length;
  document.getElementById('c-stat-review').textContent = userApps.filter(a=>a.status==='Under Review').length;

  // Recent activity
  const actEl = document.getElementById('c-activity');
  if (userApps.length > 0) {
    actEl.innerHTML = userApps.slice(-3).reverse().map(a => {
      const job = state.jobs.find(j=>j.id===a.jobId);
      return `<div style="padding:0.6rem 0;border-bottom:1px solid var(--border2);display:flex;justify-content:space-between;align-items:center">
        <span>Applied to <strong>${job?.title||'Unknown'}</strong> at ${job?.company||''}</span>
        ${statusBadge(a.status)}
      </div>`;
    }).join('');
  }

  // Recommended
  const recJobs = state.jobs.slice(0, 3);
  document.getElementById('c-recommended-jobs').innerHTML = recJobs.map(renderJobCard).join('');
}

function renderJobCard(job, mini=true) {
  const color = ['blue','green','purple','orange'][Math.floor(Math.random()*4)];
  const initial = job.company[0].toUpperCase();
  const userApps = state.applications.filter(a=>a.candidateEmail===state.currentUser?.email);
  const alreadyApplied = userApps.find(a=>a.jobId===job.id);

  return `<div class="job-card" onclick="showJobDetail('${job.id}')">
    <div class="company-logo" style="background:${logoGradient(job.company)}">${initial}</div>
    <div class="job-info">
      <div class="job-title">${job.title}</div>
      <div class="job-company">${job.company} · ${job.location}</div>
      <div class="job-tags">
        <span class="tag tag-blue">${job.type}</span>
        <span class="tag tag-purple">${job.exp}</span>
        <span class="tag tag-green">${job.category}</span>
      </div>
    </div>
    <div class="job-meta">
      <div class="job-salary">₹${job.salMin}–${job.salMax} LPA</div>
      <div class="job-posted">${job.posted}</div>
      ${alreadyApplied ? `<span class="badge badge-${alreadyApplied.status.toLowerCase().replace(' ','-')}">Applied</span>` : ''}
    </div>
  </div>`;
}

function renderJobSearch() {
  const searchVal = document.getElementById('job-search-input')?.value.toLowerCase()||'';
  const typeFilter = document.getElementById('filter-type')?.value||'';
  const expFilter = document.getElementById('filter-exp')?.value||'';
  const catFilter = document.getElementById('filter-cat')?.value||'';

  let filtered = state.jobs.filter(j => {
    const matchSearch = !searchVal || j.title.toLowerCase().includes(searchVal) || j.skills.some(s=>s.toLowerCase().includes(searchVal)) || j.company.toLowerCase().includes(searchVal);
    const matchType = !typeFilter || j.type === typeFilter;
    const matchExp = !expFilter || j.exp === expFilter;
    const matchCat = !catFilter || j.category === catFilter;
    return matchSearch && matchType && matchExp && matchCat;
  });

  const total = filtered.length;
  const start = (state.currentPage-1)*state.jobsPerPage;
  const paginated = filtered.slice(start, start+state.jobsPerPage);

  const el = document.getElementById('c-jobs-list');
  if (!el) return;

  el.innerHTML = paginated.length ? paginated.map(j=>renderJobCard(j)).join('') :
    `<div class="empty-state"><span class="emoji">🔍</span><h3>No jobs found</h3><p>Try adjusting your search filters</p></div>`;

  // Pagination
  const pages = Math.ceil(total/state.jobsPerPage);
  const pg = document.getElementById('c-pagination');
  if (pg) {
    pg.innerHTML = '';
    for (let i=1;i<=pages;i++) {
      const btn = document.createElement('button');
      btn.className = 'page-btn' + (i===state.currentPage?' active':'');
      btn.textContent = i;
      btn.onclick = () => { state.currentPage=i; renderJobSearch(); };
      pg.appendChild(btn);
    }
  }
}

function filterJobs() {
  state.currentPage = 1;
  renderJobSearch();
}

function renderCandidateApplications() {
  const apps = state.applications.filter(a=>a.candidateEmail===state.currentUser?.email);
  const tbody = document.getElementById('c-app-table');
  if (!tbody) return;

  tbody.innerHTML = apps.length ? apps.map(a => {
    const job = state.jobs.find(j=>j.id===a.jobId);
    return `<tr>
      <td><strong>${job?.title||'—'}</strong></td>
      <td>${job?.company||'—'}</td>
      <td>${a.appliedOn}</td>
      <td>${statusBadge(a.status)}</td>
      <td><button class="btn btn-ghost btn-sm" onclick="showJobDetail('${a.jobId}')">View</button></td>
    </tr>`;
  }).join('') : `<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:2rem">No applications yet. <a href="#" onclick="showSection('c','search',null)" style="color:var(--accent)">Browse jobs</a></td></tr>`;
}

// ===== JOB DETAIL =====
function showJobDetail(jobId) {
  const job = state.jobs.find(j=>j.id===jobId);
  if (!job) return;

  const userApps = state.applications.filter(a=>a.candidateEmail===state.currentUser?.email);
  const alreadyApplied = userApps.find(a=>a.jobId===jobId);

  document.getElementById('job-detail-content').innerHTML = `
    <div style="display:flex;gap:1rem;align-items:flex-start;margin-bottom:1.5rem">
      <div class="company-logo" style="width:56px;height:56px;border-radius:14px;background:${logoGradient(job.company)};font-size:1.3rem">${job.company[0]}</div>
      <div>
        <h2 style="font-size:1.4rem;font-weight:800">${job.title}</h2>
        <p style="color:var(--muted);font-size:0.9rem">${job.company} · ${job.location}</p>
      </div>
    </div>
    <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:1.5rem">
      <span class="tag tag-blue">${job.type}</span>
      <span class="tag tag-green">${job.exp}</span>
      <span class="tag tag-purple">${job.category}</span>
    </div>
    <div style="background:var(--surface2);border-radius:10px;padding:1rem;margin-bottom:1.25rem;display:flex;gap:2rem;flex-wrap:wrap">
      <div><div style="font-size:0.75rem;color:var(--muted)">SALARY</div><div style="font-family:'Syne',sans-serif;font-weight:700;color:var(--accent3)">₹${job.salMin}–${job.salMax} LPA</div></div>
      <div><div style="font-size:0.75rem;color:var(--muted)">DEADLINE</div><div style="font-weight:600">${job.deadline||'Open'}</div></div>
      <div><div style="font-size:0.75rem;color:var(--muted)">POSTED</div><div style="font-weight:600">${job.posted}</div></div>
    </div>
    <div style="margin-bottom:1.25rem">
      <div style="font-weight:700;margin-bottom:0.5rem;font-family:'Syne',sans-serif">About the Role</div>
      <p style="color:var(--muted);font-size:0.9rem;line-height:1.7">${job.desc}</p>
    </div>
    <div style="margin-bottom:1.5rem">
      <div style="font-weight:700;margin-bottom:0.5rem;font-family:'Syne',sans-serif">Required Skills</div>
      <div style="display:flex;flex-wrap:wrap;gap:0.5rem">
        ${job.skills.map(s=>`<span class="skill-chip">${s}</span>`).join('')}
      </div>
    </div>
    ${state.role === 'candidate' ? `
      <div style="display:flex;gap:0.75rem">
        ${alreadyApplied
          ? `<div class="btn btn-ghost" style="pointer-events:none">${statusBadge(alreadyApplied.status)} Already Applied</div>`
          : `<button class="btn btn-primary" onclick="applyToJob('${jobId}')">Apply Now →</button>`
        }
        <button class="btn btn-ghost" onclick="document.getElementById('job-detail-overlay').classList.add('hidden')">Close</button>
      </div>` : ''}
  `;
  document.getElementById('job-detail-overlay').classList.remove('hidden');
}

function closeJobDetail(e) {
  if (e.target.id === 'job-detail-overlay') document.getElementById('job-detail-overlay').classList.add('hidden');
}

function applyToJob(jobId) {
  if (!state.currentUser) { showModal('login'); return; }
  const alreadyApplied = state.applications.find(a=>a.jobId===jobId && a.candidateEmail===state.currentUser.email);
  if (alreadyApplied) { showToast('You have already applied to this job', 'error'); return; }

  const app = {
    id: 'app_' + Date.now(),
    jobId,
    candidateEmail: state.currentUser.email,
    candidateName: state.currentUser.name,
    appliedOn: new Date().toISOString().split('T')[0],
    status: 'Pending'
  };
  state.applications.push(app);
  localStorage.setItem('tb_applications', JSON.stringify(state.applications));

  document.getElementById('job-detail-overlay').classList.add('hidden');
  renderCandidateDashboard();
  renderCandidateApplications();
  showToast('Application submitted successfully! 🎉', 'success');
}

// ===== EMPLOYER DASHBOARD =====
function launchEmployerDashboard(user) {
  document.getElementById('landing').classList.add('hidden');
  document.getElementById('employer-app').classList.remove('hidden');

  const initials = (user.company||user.name).split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2);
  document.getElementById('e-avatar').textContent = initials;
  document.getElementById('e-username').textContent = user.company || user.name;
  document.getElementById('e-welcome').textContent = 'Welcome, ' + (user.company||user.name) + ' 👋';

  // Load company profile
  const saved = JSON.parse(localStorage.getItem('tb_company_' + user.email) || '{}');
  state.companyProfile = { name: user.company, industry: user.industry, ...saved };
  document.getElementById('cp-name').value = state.companyProfile.name || '';
  document.getElementById('cp-about').value = state.companyProfile.about || '';

  renderEmployerDashboard();
  renderEmployerJobs();
  populateApplicantFilter();
  renderApplicants();
}

function renderEmployerDashboard() {
  const myJobs = state.jobs.filter(j=>j.companyId===state.currentUser?.email);
  const myApps = state.applications.filter(a=>myJobs.some(j=>j.id===a.jobId));

  document.getElementById('e-stat-jobs').textContent = myJobs.filter(j=>j.status==='active').length;
  document.getElementById('e-stat-apps').textContent = myApps.length;
  document.getElementById('e-stat-short').textContent = myApps.filter(a=>a.status==='Shortlisted').length;
  document.getElementById('e-stat-pend').textContent = myApps.filter(a=>a.status==='Pending').length;

  const recentEl = document.getElementById('e-recent-jobs');
  recentEl.innerHTML = myJobs.length ? myJobs.slice(0,4).map(j => {
    const apps = state.applications.filter(a=>a.jobId===j.id);
    return `<div style="padding:0.85rem;border-bottom:1px solid var(--border2);display:flex;justify-content:space-between;align-items:center">
      <div>
        <div style="font-weight:600">${j.title}</div>
        <div style="font-size:0.82rem;color:var(--muted)">${j.type} · ${j.location}</div>
      </div>
      <div style="display:flex;gap:0.75rem;align-items:center">
        <span style="font-size:0.82rem;color:var(--muted)">${apps.length} applicant${apps.length!==1?'s':''}</span>
        <span class="badge badge-${j.status}">${j.status}</span>
      </div>
    </div>`;
  }).join('') : `<div class="empty-state" style="padding:2rem"><span class="emoji">💼</span><h3>No jobs posted yet</h3><p>Post your first job to start receiving applications</p></div>`;
}

function renderEmployerJobs() {
  const myJobs = state.jobs.filter(j=>j.companyId===state.currentUser?.email);
  const tbody = document.getElementById('e-jobs-table');
  if (!tbody) return;

  tbody.innerHTML = myJobs.length ? myJobs.map(j => {
    const apps = state.applications.filter(a=>a.jobId===j.id);
    return `<tr>
      <td><strong>${j.title}</strong><br><span style="font-size:0.78rem;color:var(--muted)">${j.category}</span></td>
      <td><span class="tag tag-blue">${j.type}</span></td>
      <td>${apps.length}</td>
      <td><span class="badge badge-${j.status}">${j.status}</span></td>
      <td style="font-size:0.82rem;color:var(--muted)">${j.posted}</td>
      <td>
        <div style="display:flex;gap:0.5rem">
          <button class="btn btn-warn" onclick="editJob('${j.id}')">Edit</button>
          <button class="btn btn-danger" onclick="deleteJob('${j.id}')">Delete</button>
        </div>
      </td>
    </tr>`;
  }).join('') : `<tr><td colspan="6" style="text-align:center;padding:2rem;color:var(--muted)">No jobs yet. <a href="#" onclick="showSection('e','post',null)" style="color:var(--accent)">Post your first job</a></td></tr>`;
}

function populateApplicantFilter() {
  const myJobs = state.jobs.filter(j=>j.companyId===state.currentUser?.email);
  const sel = document.getElementById('filter-job-select');
  if (!sel) return;
  sel.innerHTML = '<option value="">All Jobs</option>' + myJobs.map(j=>`<option value="${j.id}">${j.title}</option>`).join('');
}

function renderApplicants() {
  const myJobs = state.jobs.filter(j=>j.companyId===state.currentUser?.email);
  const jobFilter = document.getElementById('filter-job-select')?.value||'';
  const statusFilter = document.getElementById('filter-app-status')?.value||'';

  let apps = state.applications.filter(a=>myJobs.some(j=>j.id===a.jobId));
  if (jobFilter) apps = apps.filter(a=>a.jobId===jobFilter);
  if (statusFilter) apps = apps.filter(a=>a.status===statusFilter);

  const el = document.getElementById('applicants-list');
  if (!el) return;

  el.innerHTML = apps.length ? apps.map(a => {
    const job = state.jobs.find(j=>j.id===a.jobId);
    const initials = a.candidateName.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2);
    return `<div class="applicant-card" style="margin-bottom:0.75rem">
      <div class="avatar">${initials}</div>
      <div style="flex:1">
        <div style="font-weight:600">${a.candidateName}</div>
        <div style="font-size:0.82rem;color:var(--muted)">Applied for: ${job?.title||'Unknown'} · ${a.appliedOn}</div>
      </div>
      ${statusBadge(a.status)}
      <div style="display:flex;gap:0.5rem;flex-wrap:wrap">
        <button class="btn btn-warn" onclick="updateAppStatus('${a.id}','Under Review')">Review</button>
        <button class="btn btn-success btn-sm" onclick="updateAppStatus('${a.id}','Shortlisted')">Shortlist</button>
        <button class="btn btn-danger" onclick="updateAppStatus('${a.id}','Rejected')">Reject</button>
      </div>
    </div>`;
  }).join('') : `<div class="empty-state"><span class="emoji">👥</span><h3>No applicants yet</h3><p>Post jobs to start receiving applications</p></div>`;
}

function updateAppStatus(appId, status) {
  const idx = state.applications.findIndex(a=>a.id===appId);
  if (idx>=0) {
    state.applications[idx].status = status;
    localStorage.setItem('tb_applications', JSON.stringify(state.applications));
    renderApplicants();
    renderEmployerDashboard();
    showToast(`Applicant ${status.toLowerCase()}`, 'success');
  }
}

// ===== POST JOB =====
let editingJobId = null;

function handlePostJob(e) {
  e.preventDefault();
  const job = {
    id: editingJobId || 'j_' + Date.now(),
    title: document.getElementById('jf-title').value,
    company: state.currentUser.company || state.currentUser.name,
    companyId: state.currentUser.email,
    type: document.getElementById('jf-type').value,
    category: document.getElementById('jf-cat').value,
    location: document.getElementById('jf-location').value,
    exp: document.getElementById('jf-exp').value,
    salMin: parseInt(document.getElementById('jf-sal-min').value)||0,
    salMax: parseInt(document.getElementById('jf-sal-max').value)||0,
    desc: document.getElementById('jf-desc').value,
    skills: document.getElementById('jf-skills').value.split(',').map(s=>s.trim()).filter(Boolean),
    deadline: document.getElementById('jf-deadline').value,
    status: 'active',
    posted: new Date().toISOString().split('T')[0]
  };

  if (editingJobId) {
    const idx = state.jobs.findIndex(j=>j.id===editingJobId);
    state.jobs[idx] = job;
    showToast('Job updated successfully!', 'success');
  } else {
    state.jobs.unshift(job);
    showToast('Job posted successfully! 🎉', 'success');
  }
  localStorage.setItem('tb_jobs', JSON.stringify(state.jobs));
  editingJobId = null;
  document.getElementById('post-form-title').textContent = 'Post a New Job';
  resetJobForm();
  renderEmployerDashboard();
  renderEmployerJobs();
  populateApplicantFilter();
  showSection('e','jobs',null);
}

function editJob(id) {
  const job = state.jobs.find(j=>j.id===id);
  if (!job) return;
  editingJobId = id;
  document.getElementById('jf-title').value = job.title;
  document.getElementById('jf-type').value = job.type;
  document.getElementById('jf-cat').value = job.category;
  document.getElementById('jf-location').value = job.location;
  document.getElementById('jf-exp').value = job.exp;
  document.getElementById('jf-sal-min').value = job.salMin;
  document.getElementById('jf-sal-max').value = job.salMax;
  document.getElementById('jf-desc').value = job.desc;
  document.getElementById('jf-skills').value = job.skills.join(', ');
  document.getElementById('jf-deadline').value = job.deadline;
  document.getElementById('post-form-title').textContent = 'Edit Job Listing';
  showSection('e','post',null);
}

function deleteJob(id) {
  if (!confirm('Delete this job posting?')) return;
  state.jobs = state.jobs.filter(j=>j.id!==id);
  state.applications = state.applications.filter(a=>a.jobId!==id);
  localStorage.setItem('tb_jobs', JSON.stringify(state.jobs));
  localStorage.setItem('tb_applications', JSON.stringify(state.applications));
  renderEmployerDashboard();
  renderEmployerJobs();
  showToast('Job deleted', 'success');
}

function resetJobForm() {
  document.getElementById('job-form').reset();
  editingJobId = null;
  document.getElementById('post-form-title').textContent = 'Post a New Job';
}

// ===== PROFILE =====
function updateProfileDisplay() {
  const name = document.getElementById('p-name')?.value || state.currentUser?.name || '';
  const title = document.getElementById('p-title')?.value || state.currentUser?.title || '';
  const skills = document.getElementById('p-skills')?.value || '';

  document.getElementById('profile-display-name').textContent = name;
  document.getElementById('profile-display-title').textContent = title;
  document.getElementById('rv-name').textContent = name;
  document.getElementById('rv-title').textContent = title;

  const initials = name.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2);
  document.getElementById('profile-av').textContent = initials;

  const skillsArr = skills.split(',').map(s=>s.trim()).filter(Boolean);
  document.getElementById('profile-skills-display').innerHTML = skillsArr.map(s=>`<span class="skill-chip">${s}</span>`).join('');

  // Profile completion
  let score = 20; // base for having account
  if (name) score+=20;
  if (title) score+=20;
  if (skills) score+=20;
  if (document.getElementById('p-bio')?.value) score+=10;
  if (document.getElementById('cv-status')?.textContent) score+=10;
  document.getElementById('profile-pct').textContent = score+'%';
  document.getElementById('profile-bar').style.width = score+'%';
}

function saveProfile() {
  showToast('Profile saved successfully!', 'success');
  updateProfileDisplay();
}

function handleFileUpload(input) {
  if (input.files[0]) {
    document.getElementById('cv-status').textContent = '✅ ' + input.files[0].name + ' uploaded';
    updateProfileDisplay();
  }
}

// ===== RESUME BUILDER =====
function addExperience() {
  const id = 'exp_' + Date.now();
  state.experience.push({ id, company:'', role:'', period:'' });
  renderExperience();
}

function addEducation() {
  const id = 'edu_' + Date.now();
  state.education.push({ id, institution:'', degree:'', year:'' });
  renderEducation();
}

function renderExperience() {
  const el = document.getElementById('exp-list');
  if (!el) return;
  el.innerHTML = state.experience.map(e => `
    <div style="background:var(--surface2);border-radius:10px;padding:1rem;margin-bottom:0.75rem">
      <div class="form-group"><label>Company</label><input class="form-control" value="${e.company}" oninput="state.experience.find(x=>x.id==='${e.id}').company=this.value;updateResumePreview()"></div>
      <div class="form-row">
        <div class="form-group"><label>Role</label><input class="form-control" value="${e.role}" oninput="state.experience.find(x=>x.id==='${e.id}').role=this.value;updateResumePreview()"></div>
        <div class="form-group"><label>Period</label><input class="form-control" value="${e.period}" placeholder="2022 – Present" oninput="state.experience.find(x=>x.id==='${e.id}').period=this.value;updateResumePreview()"></div>
      </div>
      <button class="btn btn-danger" onclick="state.experience=state.experience.filter(x=>x.id!=='${e.id}');renderExperience();updateResumePreview()">Remove</button>
    </div>
  `).join('');
  updateResumePreview();
}

function renderEducation() {
  const el = document.getElementById('edu-list');
  if (!el) return;
  el.innerHTML = state.education.map(e => `
    <div style="background:var(--surface2);border-radius:10px;padding:1rem;margin-bottom:0.75rem">
      <div class="form-group"><label>Institution</label><input class="form-control" value="${e.institution}" oninput="state.education.find(x=>x.id==='${e.id}').institution=this.value;updateResumePreview()"></div>
      <div class="form-row">
        <div class="form-group"><label>Degree</label><input class="form-control" value="${e.degree}" oninput="state.education.find(x=>x.id==='${e.id}').degree=this.value;updateResumePreview()"></div>
        <div class="form-group"><label>Year</label><input class="form-control" value="${e.year}" oninput="state.education.find(x=>x.id==='${e.id}').year=this.value;updateResumePreview()"></div>
      </div>
      <button class="btn btn-danger" onclick="state.education=state.education.filter(x=>x.id!=='${e.id}');renderEducation();updateResumePreview()">Remove</button>
    </div>
  `).join('');
  updateResumePreview();
}

function updateResumePreview() {
  const expEl = document.getElementById('rv-exp');
  const eduEl = document.getElementById('rv-edu');
  if (expEl) expEl.innerHTML = state.experience.length ? state.experience.map(e=>`
    <div style="margin-bottom:0.75rem">
      <div style="font-weight:600;color:var(--text)">${e.role||'Role'} at ${e.company||'Company'}</div>
      <div style="font-size:0.8rem;color:var(--muted)">${e.period}</div>
    </div>`).join('') : '<span style="color:var(--muted)">No experience added yet</span>';
  if (eduEl) eduEl.innerHTML = state.education.length ? state.education.map(e=>`
    <div style="margin-bottom:0.75rem">
      <div style="font-weight:600;color:var(--text)">${e.degree||'Degree'} — ${e.institution||'Institution'}</div>
      <div style="font-size:0.8rem;color:var(--muted)">${e.year}</div>
    </div>`).join('') : '<span style="color:var(--muted)">No education added yet</span>';
}

// ===== COMPANY PROFILE =====
function saveCompanyProfile() {
  const data = {
    name: document.getElementById('cp-name').value,
    industry: document.getElementById('cp-industry').value,
    size: document.getElementById('cp-size').value,
    hq: document.getElementById('cp-hq').value,
    website: document.getElementById('cp-web').value,
    about: document.getElementById('cp-about').value
  };
  localStorage.setItem('tb_company_' + state.currentUser.email, JSON.stringify(data));
  // Update preview
  document.getElementById('cp-name-prev').textContent = data.name;
  document.getElementById('cp-ind-prev').textContent = data.industry;
  document.getElementById('cp-about-prev').textContent = data.about || 'Your company description will appear here.';
  document.getElementById('cp-logo-prev').textContent = data.name?.[0]?.toUpperCase()||'?';
  showToast('Company profile saved!', 'success');
}

// ===== NAVIGATION =====
function showSection(prefix, section, btn) {
  const prefix_id = prefix === 'c' ? 'c-' : 'e-';
  document.querySelectorAll(`#${prefix==='c'?'candidate':'employer'}-app .section`).forEach(s=>s.classList.remove('active'));
  document.getElementById(prefix_id + section)?.classList.add('active');

  // Update sidebar active
  if (btn) {
    const app = prefix==='c'?'candidate-app':'employer-app';
    document.querySelectorAll(`#${app} .nav-item`).forEach(n=>n.classList.remove('active'));
    btn.classList.add('active');
  }

  // Re-render on nav
  if (prefix==='c') {
    if (section==='search') renderJobSearch();
    if (section==='applications') renderCandidateApplications();
    if (section==='dashboard') renderCandidateDashboard();
  } else {
    if (section==='jobs') renderEmployerJobs();
    if (section==='applicants') { populateApplicantFilter(); renderApplicants(); }
    if (section==='dashboard') renderEmployerDashboard();
  }
}

// ===== UTILITIES =====
function statusBadge(status) {
  const map = { 'Pending':'pending', 'Under Review':'review', 'Shortlisted':'shortlisted', 'Rejected':'rejected', 'active':'active', 'closed':'closed' };
  const cls = map[status] || 'pending';
  return `<span class="badge badge-${cls}">${status}</span>`;
}

function logoGradient(name) {
  const colors = [
    'linear-gradient(135deg,#4f6ef7,#7c3aed)',
    'linear-gradient(135deg,#06d6a0,#4f6ef7)',
    'linear-gradient(135deg,#7c3aed,#ec4899)',
    'linear-gradient(135deg,#f59e0b,#ef4444)',
    'linear-gradient(135deg,#06d6a0,#3b82f6)',
  ];
  let hash = 0;
  for (let c of name) hash = hash*31 + c.charCodeAt(0);
  return colors[Math.abs(hash) % colors.length];
}

function getGreeting() {
  const h = new Date().getHours();
  if (h<12) return 'Good morning';
  if (h<17) return 'Good afternoon';
  return 'Good evening';
}

let toastTimer;
function showToast(msg, type='success') {
  const el = document.getElementById('toast');
  el.textContent = (type==='success'?'✅ ':'❌ ') + msg;
  el.className = `toast ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>el.classList.add('hidden'), 3500);
}

// Profile form listeners
['p-name','p-title','p-skills','p-bio'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('input', updateProfileDisplay);
});

// ===== INIT =====
seedData();

// Auto login if returning
const savedSession = sessionStorage.getItem('tb_session');
if (savedSession) {
  const acc = JSON.parse(savedSession);
  state.currentUser = acc;
  state.role = acc.role;
  if (acc.role==='candidate') launchCandidateDashboard(acc);
  else launchEmployerDashboard(acc);
}
