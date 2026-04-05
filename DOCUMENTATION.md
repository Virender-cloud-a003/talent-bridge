




# TalentBridge — Full-Stack Job Portal
## Complete Production-Ready Documentation

---

## 📁 Project Folder Structure

```
talentbridge/
├── client/                          # Frontend (React.js)
│   ├── public/
│   │   ├── index.html
│   │   └── favicon.ico
│   ├── src/
│   │   ├── assets/
│   │   │   ├── fonts/
│   │   │   └── images/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Input.jsx
│   │   │   │   ├── Modal.jsx
│   │   │   │   ├── Toast.jsx
│   │   │   │   ├── Pagination.jsx
│   │   │   │   ├── Badge.jsx
│   │   │   │   └── Spinner.jsx
│   │   │   ├── layout/
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   ├── Navbar.jsx
│   │   │   │   └── AppLayout.jsx
│   │   │   ├── jobs/
│   │   │   │   ├── JobCard.jsx
│   │   │   │   ├── JobDetail.jsx
│   │   │   │   ├── JobFilters.jsx
│   │   │   │   └── PostJobForm.jsx
│   │   │   └── candidate/
│   │   │       ├── ProfileForm.jsx
│   │   │       ├── ResumeBuilder.jsx
│   │   │       └── ApplicationCard.jsx
│   │   ├── pages/
│   │   │   ├── Landing.jsx
│   │   │   ├── candidate/
│   │   │   │   ├── CandidateDashboard.jsx
│   │   │   │   ├── BrowseJobs.jsx
│   │   │   │   ├── MyApplications.jsx
│   │   │   │   └── Profile.jsx
│   │   │   └── employer/
│   │   │       ├── EmployerDashboard.jsx
│   │   │       ├── PostJob.jsx
│   │   │       ├── ManageJobs.jsx
│   │   │       ├── ViewApplicants.jsx
│   │   │       └── CompanyProfile.jsx
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   ├── useJobs.js
│   │   │   └── useApplications.js
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── AppContext.jsx
│   │   ├── services/
│   │   │   ├── api.js                # Axios instance + interceptors
│   │   │   ├── authService.js
│   │   │   ├── jobService.js
│   │   │   └── applicationService.js
│   │   ├── utils/
│   │   │   ├── validators.js
│   │   │   ├── formatters.js
│   │   │   └── constants.js
│   │   ├── routes/
│   │   │   ├── PrivateRoute.jsx
│   │   │   └── RoleRoute.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   ├── package.json
│   └── vite.config.js
│
├── server/                          # Backend (Node.js + Express)
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js          # PostgreSQL connection (pg)
│   │   │   ├── passport.js          # JWT strategy
│   │   │   └── multer.js            # File upload config
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── jobController.js
│   │   │   ├── applicationController.js
│   │   │   ├── candidateController.js
│   │   │   └── employerController.js
│   │   ├── middleware/
│   │   │   ├── authenticate.js      # JWT verification
│   │   │   ├── authorize.js         # Role-based access
│   │   │   ├── validate.js          # Joi/express-validator
│   │   │   ├── rateLimit.js         # Rate limiting
│   │   │   ├── errorHandler.js      # Global error handler
│   │   │   └── upload.js            # Multer middleware
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── CandidateProfile.js
│   │   │   ├── EmployerProfile.js
│   │   │   ├── Job.js
│   │   │   └── Application.js
│   │   ├── routes/
│   │   │   ├── index.js             # Route aggregator
│   │   │   ├── auth.routes.js
│   │   │   ├── job.routes.js
│   │   │   ├── application.routes.js
│   │   │   ├── candidate.routes.js
│   │   │   └── employer.routes.js
│   │   ├── services/
│   │   │   ├── emailService.js      # Nodemailer
│   │   │   └── uploadService.js     # Cloudinary / S3
│   │   ├── utils/
│   │   │   ├── jwt.js
│   │   │   ├── hash.js              # bcrypt helpers
│   │   │   ├── pagination.js
│   │   │   └── apiResponse.js
│   │   └── app.js                   # Express app setup
│   ├── server.js                    # Entry point
│   ├── .env
│   ├── .env.example
│   └── package.json
│
├── database/
│   ├── migrations/
│   │   ├── 001_create_users.sql
│   │   ├── 002_create_candidate_profiles.sql
│   │   ├── 003_create_employer_profiles.sql
│   │   ├── 004_create_jobs.sql
│   │   └── 005_create_applications.sql
│   ├── seeds/
│   │   └── seed_data.sql
│   └── schema.sql                   # Complete schema
│
├── uploads/                         # Local dev CV storage
├── .gitignore
├── docker-compose.yml
├── README.md
└── package.json                     # Root scripts
```

---

## 🗄️ Database Schema (PostgreSQL)

### Entity Relationship Overview
```
users (1) ──────────── (1) candidate_profiles
users (1) ──────────── (1) employer_profiles
employer_profiles (1) ─ (N) jobs
jobs (1) ─────────────── (N) applications
candidate_profiles (1) ─ (N) applications
```

### SQL Schema

```sql
-- 1. USERS TABLE (base for both roles)
CREATE TABLE users (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email       VARCHAR(255) UNIQUE NOT NULL,
  password    VARCHAR(255) NOT NULL,          -- bcrypt hashed
  role        VARCHAR(20) NOT NULL CHECK (role IN ('candidate', 'employer')),
  is_active   BOOLEAN DEFAULT TRUE,
  is_verified BOOLEAN DEFAULT FALSE,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role  ON users(role);

-- 2. CANDIDATE PROFILES
CREATE TABLE candidate_profiles (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID REFERENCES users(id) ON DELETE CASCADE,
  first_name    VARCHAR(100) NOT NULL,
  last_name     VARCHAR(100) NOT NULL,
  phone         VARCHAR(20),
  location      VARCHAR(150),
  job_title     VARCHAR(150),
  bio           TEXT,
  linkedin_url  VARCHAR(300),
  github_url    VARCHAR(300),
  portfolio_url VARCHAR(300),
  skills        TEXT[],                        -- PostgreSQL array
  cv_url        VARCHAR(500),                  -- Cloudinary / S3 URL
  cv_filename   VARCHAR(255),
  experience    JSONB DEFAULT '[]',             -- Array of exp objects
  education     JSONB DEFAULT '[]',             -- Array of edu objects
  profile_pct   INTEGER DEFAULT 0,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id)
);

-- Experience JSONB structure:
-- [{ company: "", role: "", period: "", description: "" }]

-- Education JSONB structure:
-- [{ institution: "", degree: "", field: "", year: "" }]

-- 3. EMPLOYER PROFILES
CREATE TABLE employer_profiles (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID REFERENCES users(id) ON DELETE CASCADE,
  company_name VARCHAR(200) NOT NULL,
  contact_name VARCHAR(150),
  industry     VARCHAR(100),
  company_size VARCHAR(50),
  hq_location  VARCHAR(150),
  website      VARCHAR(300),
  description  TEXT,
  logo_url     VARCHAR(500),
  founded_year INTEGER,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id)
);

-- 4. JOBS TABLE
CREATE TABLE jobs (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employer_id   UUID REFERENCES employer_profiles(id) ON DELETE CASCADE,
  title         VARCHAR(200) NOT NULL,
  description   TEXT NOT NULL,
  category      VARCHAR(100),
  job_type      VARCHAR(50) CHECK (job_type IN ('Full-time','Part-time','Remote','Contract','Internship')),
  experience    VARCHAR(50) CHECK (experience IN ('Entry Level','Mid Level','Senior Level','Lead / Principal')),
  location      VARCHAR(150),
  salary_min    NUMERIC(12,2),
  salary_max    NUMERIC(12,2),
  skills        TEXT[],
  deadline      DATE,
  status        VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active','closed','draft')),
  views         INTEGER DEFAULT 0,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_jobs_employer  ON jobs(employer_id);
CREATE INDEX idx_jobs_status    ON jobs(status);
CREATE INDEX idx_jobs_category  ON jobs(category);
CREATE INDEX idx_jobs_created   ON jobs(created_at DESC);

-- Full-text search index
CREATE INDEX idx_jobs_fts ON jobs USING GIN (
  to_tsvector('english', title || ' ' || COALESCE(description,'') || ' ' || COALESCE(category,''))
);

-- 5. APPLICATIONS TABLE
CREATE TABLE applications (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id          UUID REFERENCES jobs(id) ON DELETE CASCADE,
  candidate_id    UUID REFERENCES candidate_profiles(id) ON DELETE CASCADE,
  cover_letter    TEXT,
  status          VARCHAR(30) DEFAULT 'Pending'
                  CHECK (status IN ('Pending','Under Review','Shortlisted','Rejected','Hired')),
  employer_note   TEXT,
  applied_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(job_id, candidate_id)          -- One application per job per candidate
);

CREATE INDEX idx_apps_job       ON applications(job_id);
CREATE INDEX idx_apps_candidate ON applications(candidate_id);
CREATE INDEX idx_apps_status    ON applications(status);

-- Auto-update updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$ BEGIN NEW.updated_at = CURRENT_TIMESTAMP; RETURN NEW; END; $$ LANGUAGE plpgsql;

CREATE TRIGGER trg_users_updated         BEFORE UPDATE ON users         FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_candidates_updated    BEFORE UPDATE ON candidate_profiles  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_employers_updated     BEFORE UPDATE ON employer_profiles   FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_jobs_updated          BEFORE UPDATE ON jobs          FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_applications_updated  BEFORE UPDATE ON applications  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
```

---

## 🔌 REST API Endpoints

### Base URL: `https://api.talentbridge.io/api/v1`

### Authentication (`/auth`)
| Method | Endpoint                    | Description              | Auth Required |
|--------|-----------------------------|--------------------------|----|
| POST   | /auth/register/candidate    | Register new candidate   | ❌ |
| POST   | /auth/register/employer     | Register new employer    | ❌ |
| POST   | /auth/login                 | Login (both roles)       | ❌ |
| POST   | /auth/logout                | Logout / revoke token    | ✅ |
| POST   | /auth/refresh               | Refresh JWT token        | ✅ |
| POST   | /auth/forgot-password       | Request reset email      | ❌ |
| POST   | /auth/reset-password        | Reset with token         | ❌ |
| GET    | /auth/me                    | Get current user info    | ✅ |

### Jobs (`/jobs`)
| Method | Endpoint              | Description                       | Role     |
|--------|-----------------------|-----------------------------------|----------|
| GET    | /jobs                 | List all jobs (paginated, filtered)| Public  |
| GET    | /jobs/:id             | Get job details                   | Public   |
| POST   | /jobs                 | Create new job listing            | Employer |
| PUT    | /jobs/:id             | Update job listing                | Employer |
| DELETE | /jobs/:id             | Delete job listing                | Employer |
| GET    | /jobs/employer/mine   | Get employer's own jobs           | Employer |
| PATCH  | /jobs/:id/status      | Toggle job active/closed          | Employer |

**Query Params for GET /jobs:**
```
?page=1&limit=10&search=react&type=Full-time&category=Engineering
&exp=Senior+Level&location=Mumbai&salMin=10&salMax=30&sort=newest
```

### Applications (`/applications`)
| Method | Endpoint                              | Description                    | Role      |
|--------|---------------------------------------|--------------------------------|-----------|
| POST   | /applications                         | Apply to a job                 | Candidate |
| GET    | /applications/mine                    | Get my applications            | Candidate |
| GET    | /applications/job/:jobId              | Get applicants for a job       | Employer  |
| GET    | /applications/all                     | Get all employer applicants    | Employer  |
| PATCH  | /applications/:id/status              | Update application status      | Employer  |
| DELETE | /applications/:id                     | Withdraw application           | Candidate |
| GET    | /applications/:id                     | Get single application         | Both      |

**PATCH /applications/:id/status — Body:**
```json
{
  "status": "Shortlisted",
  "employer_note": "Strong React experience, schedule interview"
}
```

### Candidate Profile (`/candidate`)
| Method | Endpoint                  | Description              | Role      |
|--------|---------------------------|--------------------------|-----------|
| GET    | /candidate/profile        | Get own profile          | Candidate |
| PUT    | /candidate/profile        | Update full profile      | Candidate |
| POST   | /candidate/upload-cv      | Upload CV (PDF)          | Candidate |
| GET    | /candidate/dashboard      | Dashboard stats          | Candidate |

### Employer Profile (`/employer`)
| Method | Endpoint                    | Description              | Role     |
|--------|-----------------------------|--------------------------|----------|
| GET    | /employer/profile           | Get company profile      | Employer |
| PUT    | /employer/profile           | Update company profile   | Employer |
| POST   | /employer/upload-logo       | Upload company logo      | Employer |
| GET    | /employer/dashboard         | Dashboard stats          | Employer |
| GET    | /employer/:id               | Public company page      | Public   |

### Example API Response Format

**Success Response:**
```json
{
  "success": true,
  "message": "Jobs fetched successfully",
  "data": {
    "jobs": [...],
    "pagination": {
      "total": 120,
      "page": 1,
      "limit": 10,
      "totalPages": 12,
      "hasNext": true,
      "hasPrev": false
    }
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "email", "message": "Invalid email format" },
    { "field": "password", "message": "Must be at least 6 characters" }
  ]
}
```

---

## 🔐 Authentication & Security

### JWT Implementation
```javascript
// server/src/utils/jwt.js
const jwt = require('jsonwebtoken');

const generateTokens = (payload) => {
  const accessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '15m' });
  const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' });
  return { accessToken, refreshToken };
};

// server/src/middleware/authenticate.js
const authenticate = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ success: false, message: 'Access denied' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id);
    next();
  } catch {
    return res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
};

// server/src/middleware/authorize.js
const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role))
    return res.status(403).json({ success: false, message: 'Insufficient permissions' });
  next();
};

// Usage in routes:
router.post('/jobs', authenticate, authorize('employer'), createJob);
router.post('/applications', authenticate, authorize('candidate'), applyToJob);
```

### Password Hashing (bcrypt)
```javascript
const bcrypt = require('bcryptjs');

const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(12); // Cost factor 12
  return bcrypt.hash(password, salt);
};

const comparePassword = (plain, hashed) => bcrypt.compare(plain, hashed);
```

---

## ✅ Form Validation

### Backend Validation (express-validator)
```javascript
// server/src/middleware/validate.js
const { body, validationResult } = require('express-validator');

const registerCandidateRules = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 6 }).withMessage('Min 6 characters'),
  body('firstName').trim().notEmpty().withMessage('First name required'),
  body('lastName').trim().notEmpty().withMessage('Last name required'),
];

const postJobRules = [
  body('title').trim().isLength({ min: 5, max: 200 }).withMessage('Title must be 5-200 chars'),
  body('description').trim().isLength({ min: 50 }).withMessage('Min 50 char description'),
  body('jobType').isIn(['Full-time','Part-time','Remote','Contract','Internship']),
  body('salaryMin').isNumeric().optional(),
  body('salaryMax').isNumeric().optional()
    .custom((val, { req }) => {
      if (val && req.body.salaryMin && val < req.body.salaryMin)
        throw new Error('Max salary must be ≥ Min salary');
      return true;
    }),
];

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ success: false, message: 'Validation failed', errors: errors.array() });
  next();
};
```

---

## 📦 Backend Controller Example

```javascript
// server/src/controllers/jobController.js
const { pool } = require('../config/database');
const { paginate } = require('../utils/pagination');

// GET /jobs — Public listing with filters + pagination
exports.getJobs = async (req, res) => {
  try {
    const {
      page = 1, limit = 10, search = '',
      type, category, exp, location, salMin, salMax, sort = 'newest'
    } = req.query;

    const { offset } = paginate(page, limit);
    const params = [];
    let conditions = ["j.status = 'active'"];

    if (search) {
      params.push(`%${search}%`);
      conditions.push(`(j.title ILIKE $${params.length} OR j.description ILIKE $${params.length})`);
    }
    if (type) { params.push(type); conditions.push(`j.job_type = $${params.length}`); }
    if (category) { params.push(category); conditions.push(`j.category = $${params.length}`); }
    if (exp) { params.push(exp); conditions.push(`j.experience = $${params.length}`); }
    if (salMin) { params.push(salMin); conditions.push(`j.salary_max >= $${params.length}`); }
    if (salMax) { params.push(salMax); conditions.push(`j.salary_min <= $${params.length}`); }

    const orderBy = sort === 'salary' ? 'j.salary_max DESC' : 'j.created_at DESC';
    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

    const countResult = await pool.query(
      `SELECT COUNT(*) FROM jobs j ${whereClause}`, params
    );
    const total = parseInt(countResult.rows[0].count);

    params.push(limit, offset);
    const result = await pool.query(`
      SELECT j.*, ep.company_name, ep.logo_url, ep.industry,
        (SELECT COUNT(*) FROM applications WHERE job_id = j.id) AS applicant_count
      FROM jobs j
      JOIN employer_profiles ep ON j.employer_id = ep.id
      ${whereClause}
      ORDER BY ${orderBy}
      LIMIT $${params.length - 1} OFFSET $${params.length}
    `, params);

    res.json({
      success: true,
      data: {
        jobs: result.rows,
        pagination: {
          total, page: +page, limit: +limit,
          totalPages: Math.ceil(total / limit),
          hasNext: page * limit < total,
          hasPrev: page > 1
        }
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /jobs — Create job (Employer only)
exports.createJob = async (req, res) => {
  try {
    const { title, description, category, jobType, experience, location,
            salaryMin, salaryMax, skills, deadline } = req.body;

    const employer = await pool.query(
      'SELECT id FROM employer_profiles WHERE user_id = $1', [req.user.id]
    );

    const result = await pool.query(`
      INSERT INTO jobs (employer_id, title, description, category, job_type, experience,
                        location, salary_min, salary_max, skills, deadline)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
      RETURNING *
    `, [employer.rows[0].id, title, description, category, jobType, experience,
        location, salaryMin, salaryMax, skills, deadline]);

    res.status(201).json({ success: true, message: 'Job posted', data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
```

---

## 🌿 Git Branching Strategy

```
main                    ─── Production-ready code only. Protected branch.
  └── develop           ─── Integration branch. All features merge here first.
       ├── feature/auth              ─ JWT auth + registration
       ├── feature/job-listings      ─ CRUD for jobs + pagination
       ├── feature/applications      ─ Apply / track / manage applications
       ├── feature/candidate-profile ─ Profile + resume builder
       ├── feature/employer-dashboard─ Employer analytics + applicant mgmt
       ├── feature/file-upload       ─ CV/logo upload to Cloudinary
       ├── fix/login-validation      ─ Bug fix branches
       └── hotfix/token-expiry       ─ Critical production fixes
```

### Commit Convention (Conventional Commits)
```
feat(auth):     add JWT refresh token rotation
fix(jobs):      correct salary filter query
docs(api):      document application endpoints
test(auth):     add unit tests for login controller
chore(deps):    upgrade express to 4.19.2
refactor(db):   extract pagination utility
style(ui):      fix mobile sidebar overflow
```

### Git Workflow
```bash
# 1. Create feature branch from develop
git checkout develop && git pull
git checkout -b feature/job-listings

# 2. Commit incrementally
git add .
git commit -m "feat(jobs): add paginated job listing with filters"
git commit -m "feat(jobs): add full-text search via PostgreSQL GIN index"

# 3. Push and open Pull Request to develop
git push origin feature/job-listings

# 4. After review + CI green → merge to develop
# 5. After testing → merge develop to main + tag
git tag -a v1.0.0 -m "Initial production release"
```

---

## 🛠️ Step-by-Step Development Roadmap

### Phase 1 — Project Setup (Day 1–2)
```
□ Initialize Node.js + Express backend (npm init, install deps)
□ Set up PostgreSQL database (local + cloud)
□ Create React app with Vite
□ Configure ESLint, Prettier, .gitignore
□ Set up Git with branching strategy
□ Configure environment variables (.env files)
□ Set up Docker Compose for local DB
```

### Phase 2 — Database & Auth (Day 3–5)
```
□ Write and run all SQL migrations
□ Implement bcrypt password hashing utility
□ Build POST /auth/register/candidate endpoint
□ Build POST /auth/register/employer endpoint
□ Build POST /auth/login with JWT generation
□ Build JWT authenticate middleware
□ Build role-based authorize middleware
□ GET /auth/me protected route
□ Write Postman tests for all auth endpoints
```

### Phase 3 — Job CRUD (Day 6–8)
```
□ POST /jobs — employer creates job with validation
□ GET /jobs — paginated, filtered public listing
□ GET /jobs/:id — single job detail
□ PUT /jobs/:id — employer edits job
□ DELETE /jobs/:id — employer deletes job
□ Add full-text search with GIN index
□ Add pagination utility
□ Write integration tests
```

### Phase 4 — Applications (Day 9–11)
```
□ POST /applications — candidate applies
□ GET /applications/mine — candidate's apps
□ GET /applications/job/:id — employer sees apps per job
□ PATCH /applications/:id/status — shortlist/reject
□ DELETE /applications/:id — withdraw application
□ Add email notification on new application (Nodemailer)
```

### Phase 5 — Profiles & File Upload (Day 12–14)
```
□ GET/PUT /candidate/profile — full profile CRUD
□ POST /candidate/upload-cv — PDF upload to Cloudinary
□ GET/PUT /employer/profile — company profile CRUD
□ POST /employer/upload-logo — logo upload
□ Profile completion percentage calculation
```

### Phase 6 — Frontend (Day 15–22)
```
□ Set up Axios with interceptors + token refresh
□ AuthContext + PrivateRoute + RoleRoute
□ Landing page (hero, stats, CTA)
□ Auth modals (login + register)
□ Candidate Dashboard (stats, recent activity, recommendations)
□ Browse Jobs page (search, filters, pagination, cards)
□ Job Detail modal + Apply button
□ My Applications page (status tracking)
□ Candidate Profile + Resume Builder
□ Employer Dashboard (stats, pipeline view)
□ Post Job form with validation
□ Manage Jobs table (edit, delete, toggle status)
□ Applicants view (filter, shortlist, reject)
□ Company Profile page
□ Responsive mobile design
```

### Phase 7 — Polish & Deployment (Day 23–26)
```
□ Input validation on all forms (frontend)
□ Error boundary components
□ Loading states and skeleton screens
□ Toast notification system
□ SEO meta tags
□ Rate limiting (express-rate-limit)
□ CORS configuration
□ Helmet.js security headers
□ Compress middleware (gzip)
□ Write README
□ Deploy backend to Railway / Render
□ Deploy frontend to Vercel / Netlify
□ Set up PostgreSQL on Supabase / Neon
□ Configure Cloudinary for file uploads
□ Set environment variables in hosting platform
□ Final testing + bug fixes
```

---

## 📦 Dependencies

### Backend (package.json)
```json
{
  "dependencies": {
    "express": "^4.19.2",
    "pg": "^8.11.3",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.2",
    "express-validator": "^7.1.0",
    "multer": "^1.4.5",
    "cloudinary": "^2.2.0",
    "nodemailer": "^6.9.13",
    "cors": "^2.8.5",
    "helmet": "^7.1.0",
    "morgan": "^1.10.0",
    "dotenv": "^16.4.5",
    "express-rate-limit": "^7.3.1",
    "compression": "^1.7.4",
    "uuid": "^10.0.0"
  },
  "devDependencies": {
    "nodemon": "^3.1.3",
    "jest": "^29.7.0",
    "supertest": "^7.0.0"
  }
}
```

### Frontend (package.json)
```json
{
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.24.0",
    "axios": "^1.7.2",
    "react-hook-form": "^7.52.1",
    "react-hot-toast": "^2.4.1",
    "lucide-react": "^0.396.0",
    "@tanstack/react-query": "^5.50.1"
  },
  "devDependencies": {
    "vite": "^5.3.3",
    "@vitejs/plugin-react": "^4.3.1",
    "tailwindcss": "^3.4.6"
  }
}
```

---

## 🔧 Environment Variables

### Backend (.env)
```env
# Server
PORT=5000
NODE_ENV=development

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/talentbridge

# JWT
JWT_SECRET=your_super_secret_key_here_min_32_chars
JWT_REFRESH_SECRET=your_refresh_secret_key_here
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# Cloudinary (File Uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email (Nodemailer)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your@gmail.com
SMTP_PASS=your_app_password

# Client
CLIENT_URL=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api/v1
```

---

## 🚀 Deployment Configuration

### docker-compose.yml (Local Development)
```yaml
version: '3.8'
services:
  db:
    image: postgres:16
    environment:
      POSTGRES_DB: talentbridge
      POSTGRES_USER: admin
      POSTGRES_PASSWORD: localpass
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data
      - ./database/schema.sql:/docker-entrypoint-initdb.d/schema.sql

  server:
    build: ./server
    ports:
      - "5000:5000"
    environment:
      DATABASE_URL: postgresql://admin:localpass@db:5432/talentbridge
    depends_on:
      - db

volumes:
  pgdata:
```

### Production Deployment
- **Backend**: Railway.app or Render.com (free tier)
- **Frontend**: Vercel or Netlify (free tier)
- **Database**: Supabase (free PostgreSQL, 500MB)
- **File Storage**: Cloudinary (free 25 credits/month)
- **Monitoring**: Better Stack (free log tailing)

---

## 🏗️ Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                     CLIENT LAYER                         │
│  React SPA (Vite) hosted on Vercel                       │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐  │
│  │  AuthContext │  │ React Query │  │  React Router   │  │
│  └─────────────┘  └─────────────┘  └─────────────────┘  │
└──────────────────────────┬──────────────────────────────┘
                           │ HTTPS / REST
                           │ Bearer JWT Token
┌──────────────────────────▼──────────────────────────────┐
│                   API GATEWAY LAYER                       │
│  Express.js on Railway                                   │
│  ┌────────────┐ ┌───────────┐ ┌──────────┐ ┌─────────┐  │
│  │ rate-limit │ │  helmet   │ │   cors   │ │ morgan  │  │
│  └────────────┘ └───────────┘ └──────────┘ └─────────┘  │
│  ┌─────────────────────────────────────────────────────┐ │
│  │              Route Handlers                          │ │
│  │  /auth  /jobs  /applications  /candidate  /employer │ │
│  └─────────────────────────────────────────────────────┘ │
│  ┌──────────────┐  ┌───────────────┐  ┌───────────────┐  │
│  │  authenticate│  │   authorize   │  │    validate   │  │
│  │  (JWT verify)│  │ (role check)  │  │ (input check) │  │
│  └──────────────┘  └───────────────┘  └───────────────┘  │
└────────────────┬──────────────────────────────┬──────────┘
                 │                              │
    ┌────────────▼──────────┐      ┌────────────▼──────────┐
    │   PostgreSQL (Neon)   │      │  Cloudinary (CDN)     │
    │  ┌────────────────┐   │      │  CV PDFs & Logos      │
    │  │users           │   │      └───────────────────────┘
    │  │candidate_prof  │   │
    │  │employer_prof   │   │
    │  │jobs            │   │
    │  │applications    │   │
    │  └────────────────┘   │
    └───────────────────────┘
```

---

*TalentBridge Job Portal — Academic Submission | Full-Stack Web Development Project | 2026*
