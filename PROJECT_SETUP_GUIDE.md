# TalentBridge - Project Setup & File Structure Guide

## 📋 Project Overview
TalentBridge is a **Full-Stack Job Portal Application** built with:
- **Frontend**: HTML, CSS, JavaScript (Static Files)
- **Backend**: Python Flask API
- **Database**: JSON files (localStorage for frontend)

---

## 🗂️ Directory Structure

```
files/
├── backend/                    # Python Flask Backend
│   ├── app.py                 # Main Flask application
│   ├── requirements.txt       # Python dependencies
│   ├── README.md             # Backend documentation
│   └── data/                 # JSON data storage
│       ├── accounts.json     # User accounts
│       ├── jobs.json         # Job listings
│       └── applications.json # Job applications
│
├── html/                      # Frontend HTML files
│   └── index.html            # Main application (470 lines)
│
├── css/                       # Styling
│   └── styles.css            # All CSS styles (905 lines)
│
├── js/                        # JavaScript logic
│   └── script.js             # Application logic (746 lines)
│
├── DOCUMENTATION.md           # Full project documentation
└── PROJECT_SETUP_GUIDE.md    # This file
```

---

## 🚀 Quick Start Guide

### Step 1: Install Python Dependencies
```bash
cd c:\Users\thaku\Downloads\files
pip install -r backend/requirements.txt
```

**Dependencies:**
- Flask >= 2.0 (Web framework)

### Step 2: Start the Flask Server
```bash
python backend/app.py
```

**Server Output:**
```
 * Running on http://0.0.0.0:5000
```

### Step 3: Access the Application
Open your browser and go to:
```
http://localhost:5000
```

---

## 📁 File-by-File Breakdown

### 1. **backend/app.py** - Flask Backend Server
**What it does:**
- Serves the frontend (HTML, CSS, JS files)
- Provides API endpoints for jobs, accounts, and applications
- Stores/retrieves data from JSON files

**Key Endpoints:**
| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/` | Serve landing page |
| GET/POST | `/api/jobs` | Get/create jobs |
| GET/POST | `/api/accounts` | Get/create accounts |
| GET/POST | `/api/applications` | Get/create applications |
| GET | `/<filename>` | Serve static files (CSS, JS) |

**How it works:**
1. Listens on `http://localhost:5000`
2. Routes requests to correct handlers
3. Reads/writes JSON files in `backend/data/`
4. Returns JSON responses

---

### 2. **html/index.html** - Main Application Interface
**What it does:**
- Contains all HTML markup for the entire app
- Includes landing page, candidate dashboard, employer dashboard
- All modals and UI components

**Main Sections:**
```html
1. Landing Page (Lines 1-37)
   ├── Navigation bar
   ├── Hero section
   └── Call-to-action buttons

2. Modal Dialogs (Lines 38-91)
   ├── Login modal
   ├── Candidate registration
   └── Employer registration

3. Candidate Dashboard (Lines 92-252)
   ├── Sidebar navigation
   ├── Dashboard section
   ├── Browse jobs section
   ├── My applications section
   ├── Profile section
   └── Resume builder section

4. Employer Dashboard (Lines 253-430)
   ├── Sidebar navigation
   ├── Dashboard section
   ├── My job posts section
   ├── Post a job section
   ├── View applicants section
   └── Company profile section

5. Job Detail Modal (Lines 431-445)
6. Toast notifications (handled by JS)
```

**Key IDs to Remember:**
- `#landing` - Landing page container
- `#candidate-app` - Candidate dashboard (hidden by default)
- `#employer-app` - Employer dashboard (hidden by default)
- `#modal-overlay` - Modal backdrop
- `#modal-login`, `#modal-register`, `#modal-employer-register` - Auth modals

---

### 3. **css/styles.css** - Complete Styling (905 lines)
**What it does:**
- Defines colors, fonts, layouts
- Styles all components
- Creates responsive design

**Main Sections:**
```css
Lines 1-20:    Design System (CSS variables)
Lines 21-89:   Global Styles
Lines 90-160:  Button Styles
Lines 161-240: Typography
Lines 241-310: Modal & Auth Styles
Lines 311-390: Forms & Input Styles
Lines 391-520: Dashboard Layout
Lines 521-650: Cards & Grids
Lines 651-750: Navigation & Sidebar
Lines 751-850: Tables & Lists
Lines 851-905: Responsive Design & Utilities
```

**Key CSS Variables:**
```css
--bg: #060912              /* Dark background */
--surface: #0d1422         /* Surface color */
--accent: #4f6ef7          /* Primary blue */
--accent2: #7c3aed         /* Purple accent */
--accent3: #06d6a0         /* Green accent */
--text: #e8ecf8            /* Light text */
--muted: #6b7599           /* Muted gray */
```

---

### 4. **js/script.js** - Application Logic (746 lines)
**What it does:**
- Manages all user interactions
- Handles authentication
- Controls page navigation
- Manages forms and data

**Main Functions:**

#### Authentication (Lines 73-120)
```javascript
handleLogin(e)                  - Login user
handleCandidateRegister(e)      - Register as candidate
handleEmployerRegister(e)       - Register as employer
logout()                        - Sign out user
```

#### Navigation (Lines 48-70)
```javascript
showModal(type)                 - Show auth modals
closeModal()                    - Hide modals
logout()                        - Sign out & return to landing
```

#### Dashboard Functions (Lines 150-300)
```javascript
launchCandidateDashboard(user)  - Load candidate dashboard
launchEmployerDashboard(user)   - Load employer dashboard
renderCandidateDashboard()      - Render candidate page
renderEmployerDashboard()       - Render employer page
```

#### Job Management (Lines 300-400)
```javascript
renderJobList()                 - Display jobs
handlePostJob(e)                - Submit new job
filterJobs()                    - Search/filter jobs
applyToJob(jobId)              - Apply to a job
```

#### UI Utilities (Lines 700-746)
```javascript
showSection(prefix, section)    - Switch between pages
showToast(msg, type)           - Show notifications
getGreeting()                  - Morning/afternoon/evening greeting
seedData()                     - Initialize demo data
```

---

### 5. **backend/data/** - JSON Data Files

#### **accounts.json** - User Accounts
```json
[
  {
    "email": "candidate@demo.com",
    "password": "demo123",
    "role": "candidate",
    "name": "Alex Chen",
    "title": "Full Stack Developer"
  },
  {
    "email": "employer@demo.com",
    "password": "demo123",
    "role": "employer",
    "company": "NovaTech Solutions",
    "name": "Jordan Lee",
    "industry": "Technology"
  }
]
```

#### **jobs.json** - Job Listings
```json
[
  {
    "id": "j1",
    "title": "Senior React Developer",
    "company": "NovaTech Solutions",
    "companyId": "employer@demo.com",
    "type": "Full-time",
    "category": "Engineering",
    "location": "Bengaluru / Remote",
    "exp": "Senior Level",
    "salMin": 18,
    "salMax": 28,
    "desc": "Description here...",
    "skills": ["React", "TypeScript", "Redux"],
    "deadline": "2026-03-15",
    "status": "active",
    "posted": "2026-02-10"
  }
]
```

#### **applications.json** - Job Applications
```json
[
  {
    "id": "app1",
    "jobId": "j1",
    "candidateEmail": "candidate@demo.com",
    "status": "pending",
    "appliedDate": "2026-02-15",
    "coverLetter": "Message here..."
  }
]
```

---

## 🔄 User Flow

### For Candidates:
```
1. Visit http://localhost:5000
   ↓
2. Click "Get Started" → Register as Job Seeker
   ↓
3. Enter: First Name, Last Name, Email, Password, Job Title
   ↓
4. Lands on Candidate Dashboard
   ↓
5. Can browse jobs, apply, view profile, build resume
```

### For Employers:
```
1. Visit http://localhost:5000
   ↓
2. Click "Hire Talent" → Register as Employer
   ↓
3. Enter: Company Name, Name, Email, Password, Industry
   ↓
4. Lands on Employer Dashboard
   ↓
5. Can post jobs, manage applications, view applicants
```

---

## 🎨 Component Structure

### Landing Page
```
Navigation Bar
├── Logo (TalentBridge)
├── Sign In button
└── Get Started button

Hero Section
├── Badge: "✦ 2026's Most Trusted Job Platform"
├── Headline with gradient
├── Description
└── Call-to-Action Buttons
    ├── Start as Candidate
    └── Hire Talent
```

### Modals (Pop-ups)
```
Modal 1: Login
├── Email input
├── Password input
├── Role selection (Candidate/Employer)
└── Submit button

Modal 2: Candidate Registration
├── First Name + Last Name (side by side)
├── Email input
├── Password input
├── Job Title input
└── Create Account button

Modal 3: Employer Registration
├── Company Name input
├── First Name + Last Name (side by side)
├── Email input
├── Password input
├── Industry dropdown
└── Create Account button
```

### Candidate Dashboard
```
Sidebar (Left)
├── Logo
├── Navigation Items (Dashboard, Jobs, Applications, Profile, Resume)
└── Logout button

Main Content
├── Dashboard
│   ├── Stats grid (Applications, Shortlisted, Open Jobs, Under Review)
│   ├── Profile Completion card
│   ├── Recent Activity card
│   └── Recommended Jobs card
├── Browse Jobs
│   ├── Search bar
│   ├── Job filters
│   └── Job listings
├── My Applications
│   └── Table of submitted applications
├── Profile
│   ├── Personal info form
│   ├── Skills input
│   └── CV upload
└── Resume Builder
    ├── Work Experience section
    ├── Education section
    └── Resume preview
```

### Employer Dashboard
```
Sidebar (Left)
├── Logo
├── Navigation Items (Dashboard, My Jobs, Post Job, Applicants, Profile)
└── Logout button

Main Content
├── Dashboard
│   ├── Stats grid (Active Jobs, Total Applicants, Shortlisted, Pending)
│   └── Recent Job Posts card
├── My Job Posts
│   └── Table of posted jobs
├── Post a Job
│   ├── Job title
│   ├── Job type
│   ├── Category
│   ├── Location
│   ├── Experience level
│   ├── Salary range
│   ├── Job description
│   └── Submit button
├── All Applicants
│   └── Table of all applications
└── Company Profile
    ├── Company info form
    └── Company preview
```

---

## 💾 Data Storage

**Frontend (Browser):**
- Uses `localStorage` for demo data
- Stores: Accounts, Jobs, Applications, User session
- Persists between browser sessions
- No backend sync needed for demo

**Backend (Server):**
- Reads/writes to JSON files
- Directory: `backend/data/`
- Files: `accounts.json`, `jobs.json`, `applications.json`
- Can be extended to use a real database (PostgreSQL, MongoDB, etc.)

---

## 🔐 Demo Accounts

### Candidate Account:
- **Email:** `candidate@demo.com`
- **Password:** `demo123`
- **Role:** Job Seeker

### Employer Account:
- **Email:** `employer@demo.com`
- **Password:** `demo123`
- **Role:** Employer

---

## 🛠️ Customization Tips

### Add a New Job:
1. Edit `backend/data/jobs.json`
2. Add a new object with required fields
3. Refresh the page

### Change Colors:
1. Open `css/styles.css`
2. Modify CSS variables at lines 2-15
3. Example: `--accent: #FF5733;`

### Add New Database Fields:
1. Update JSON file structure
2. Modify `html/index.html` to add form fields
3. Update `js/script.js` to handle the field

---

## 📈 Future Enhancements

Potential improvements:
- [ ] Connect to real database (PostgreSQL/MongoDB)
- [ ] Email verification
- [ ] Interview scheduling
- [ ] Messaging system
- [ ] Payment integration
- [ ] Admin panel
- [ ] Analytics dashboard
- [ ] Mobile app

---

## ✅ Verification Checklist

- [x] Backend server running on `http://localhost:5000`
- [x] Frontend loads without errors
- [x] All CSS styles applied correctly (no blur)
- [x] Login/Registration modals work
- [x] Demo accounts functional
- [x] Dashboard pages display content
- [x] All buttons are clickable
- [x] Navigation between pages works

---

## 📞 Need Help?

If something doesn't work:
1. Check browser console (F12 → Console tab)
2. Verify Flask server is running
3. Check file paths are correct
4. Clear browser cache and reload
5. Make sure port 5000 is not in use

---

**Last Updated:** February 18, 2026

