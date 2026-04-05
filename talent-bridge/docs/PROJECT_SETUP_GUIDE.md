# TalentBridge - Folder Structure Guide

## 📂 Complete Directory Layout

```
talent-bridge/
│
├── 📄 README.md                    # Project overview
├── 📄 .gitignore                   # Git ignore rules
├── 📄 .env.example                 # Environment variables template
│
├── 📁 backend/                     # Flask API Server
│   ├── 📄 app.py                   # Main Flask application
│   ├── 📄 config.py               # Configuration settings (optional)
│   ├── 📄 requirements.txt         # Python dependencies
│   ├── 📄 README.md               # Backend documentation
│   └── 📁 data/                    # JSON data storage
│       ├── 📄 accounts.json        # User accounts database
│       ├── 📄 jobs.json            # Job listings database
│       └── 📄 applications.json    # Applications database
│
├── 📁 frontend/                    # Web Application (HTML/CSS/JS)
│   ├── 📄 index.html              # Main HTML file (single page app)
│   │
│   ├── 📁 css/                     # Stylesheets
│   │   ├── 📄 styles.css          # Main stylesheet (900+ lines)
│   │   ├── 📄 variables.css       # CSS variables (optional)
│   │   └── 📄 responsive.css      # Mobile styles (optional)
│   │
│   ├── 📁 js/                      # JavaScript files
│   │   ├── 📄 script.js           # Main application logic (750+ lines)
│   │   ├── 📄 api.js              # API call functions (optional)
│   │   ├── 📄 auth.js             # Authentication logic (optional)
│   │   └── 📁 modules/            # Reusable modules (optional)
│   │       ├── 📄 modal.js
│   │       ├── 📄 form.js
│   │       └── 📄 toast.js
│   │
│   ├── 📁 assets/                  # Static assets
│   │   ├── 📁 images/
│   │   │   ├── logo.png
│   │   │   └── favicon.ico
│   │   └── 📁 fonts/              # Custom fonts (if any)
│   │
│   └── 📄 README.md               # Frontend documentation
│
├── 📁 docs/                        # Documentation
│   ├── 📄 README.md               # Documentation index
│   ├── 📄 ARCHITECTURE.md         # Technical architecture
│   ├── 📄 API_REFERENCE.md        # API documentation
│   ├── 📄 PROJECT_SETUP_GUIDE.md  # Setup instructions
│   ├── 📄 DEPLOYMENT.md           # Deployment guide
│   └── 📄 CONTRIBUTING.md         # Contributing guidelines
│
└── 📁 .github/                     # GitHub specific (optional)
    ├── 📁 workflows/              # CI/CD workflows
    │   └── 📄 tests.yml
    └── 📄 ISSUE_TEMPLATE.md
```

## 📍 File Locations Reference

### Backend Files
```
backend/
├── app.py              ← Main Flask server
├── requirements.txt    ← Install with: pip install -r backend/requirements.txt
├── data/
│   ├── accounts.json   ← User credentials (demo data)
│   ├── jobs.json       ← Job listings
│   └── applications.json ← Job applications
└── README.md           ← Backend-specific docs
```

### Frontend Files
```
frontend/
├── index.html          ← Open this in browser (served by Flask)
├── css/
│   └── styles.css      ← All styling (dark theme, responsive)
└── js/
    └── script.js       ← All application logic
```

### Configuration Files
```
talent-bridge/
├── .gitignore          ← What to ignore in git
├── .env.example        ← Environment variable template
└── README.md           ← Project documentation
```

## 🎯 How Files Work Together

### Request Flow
```
Browser Request
        ↓
Flask app.py (backend/app.py)
        ↓
Route Handler
        ├─→ Static file? (.css, .js) → Serve from frontend/
        ├─→ API call? (/api/*) → Process and read/write JSON
        └─→ Home page? (/) → Serve frontend/index.html
        ↓
Browser loads index.html
        ↓
Loads frontend/css/styles.css (for styling)
        ↓
Loads frontend/js/script.js (for interactivity)
        ↓
User interacts with page
```

### Data Flow
```
User Action
    ↓
script.js (handles interaction)
    ↓
Check if valid/complete
    ├─→ Invalid? Show error toast
    └─→ Valid? Save to localStorage (client-side)
    ↓
localStorage stores data during session
    ↓
When page reloads, script.js reads from localStorage
```

## 📦 Dependencies

### Backend
See `backend/requirements.txt`:
```
Flask>=2.0.0
Werkzeug>=2.0.0
python-dotenv>=0.19.0
```

### Frontend
- **None** (uses vanilla JavaScript + standard web APIs)
- External: Google Fonts (Syne, DM Sans)

## 🔄 File Relationships

```
index.html
├── References CSS
│   └── /styles.css → frontend/css/styles.css
├── References JS
│   └── /script.js → frontend/js/script.js
└── Contains HTML structure
    ├── Landing page
    ├── Auth modals
    ├── Candidate dashboard
    ├── Employer dashboard
    └── Toast notifications

script.js
├── Manages state
├── Handles authentication
├── Local data management
├── DOM manipulation
└── User interactions

styles.css
├── Design system (variables)
├── Component styles
├── Layout styles
├── Response rules
└── Animations/transitions

app.py
├── Serves index.html on /
├── Serves static files (CSS, JS, images)
├── Handles API requests
├── Reads/writes JSON files
└── Error handling
```

## 🗂️ Typical Workflow

### Adding a Feature

**1. Design/HTML Changes**
   - Edit: `frontend/index.html`
   - Add form, button, section, etc.

**2. Styling**
   - Edit: `frontend/css/styles.css`
   - Add CSS rules matching class names

**3. Functionality**
   - Edit: `frontend/js/script.js`
   - Add event listeners and functions

**4. Backend (if needed)**
   - Edit: `backend/app.py`
   - Add new API route

**5. Data Persistence**
   - Edit: `backend/data/*.json` structure
   - Update app.py to handle new fields

### Example: Adding a Sidebar Toggle

```
index.html:     <button class="sidebar-toggle">☰</button>
                <aside class="sidebar">...</aside>

styles.css:     .sidebar { ... }
                .sidebar.hidden { display: none; }
                .sidebar-toggle { ... }

script.js:      document.querySelector('.sidebar-toggle')
                  .addEventListener('click', () => {
                    document.querySelector('.sidebar')
                      .classList.toggle('hidden');
                  });
```

## 📊 File Size Reference

| File | Size | Lines | Purpose |
|------|------|-------|---------|
| app.py | ~10KB | 230 | Flask backend server |
| index.html | ~50KB | 539 | Web UI markup |
| styles.css | ~80KB | 908 | Complete design system |
| script.js | ~120KB | 746 | Application logic |
| requirements.txt | <1KB | 3 | Python dependencies |

## ✅ Essential Files Checklist

Required for running:
- [ ] `backend/app.py`
- [ ] `backend/requirements.txt`
- [ ] `frontend/index.html`
- [ ] `frontend/css/styles.css`
- [ ] `frontend/js/script.js`

Optional but recommended:
- [ ] `README.md`
- [ ] `docs/ARCHITECTURE.md`
- [ ] `.gitignore`
- [ ] `.env.example`

---

**Version:** 1.0.0  
**Last Updated:** February 18, 2026

