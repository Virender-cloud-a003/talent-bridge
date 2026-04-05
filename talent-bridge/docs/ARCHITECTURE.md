# TalentBridge - Architecture & Technical Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Web Browser                          │
│  (Landing Page → Authentication → Dashboard)            │
└────────────────────┬────────────────────────────────────┘
                     │ HTTP/HTTPS
                     │
┌────────────────────▼────────────────────────────────────┐
│              Flask Web Server (Port 5000)               │
│  • Static file serving                                  │
│  • REST API endpoints                                   │
│  • Session management                                   │
└────────────────┬─────────────────────────┬──────────────┘
                 │                         │
      ┌──────────▼──────────┐    ┌────────▼─────────┐
      │   JSON Data Files   │    │  Browser Storage │
      │ • accounts.json     │    │  • localStorage  │
      │ • jobs.json         │    │  • sessionStorage│
      │ • applications.json │    └──────────────────┘
      └─────────────────────┘
```

## Frontend Architecture

### Folder Structure
```
frontend/
├── index.html          # Single-page application
├── css/
│   └── styles.css      # Complete design system
└── js/
    └── script.js       # Application logic & state management
```

### Technology Stack
- **HTML5** - Semantic markup
- **CSS3** - Grid, Flexbox, CSS Variables
- **JavaScript (ES6+)** - Vanilla JavaScript (no frameworks)
- **Storage** - localStorage & sessionStorage

### State Management
```javascript
const state = {
  currentUser: null,      // Authenticated user
  role: null,             // 'candidate' or 'employer'
  loginRole: 'candidate', // Login form selection
  jobs: [],               // Job listings
  applications: [],       // User applications
  // ... other state
}
```

### Component Structure

#### Landing Page
- Navigation bar with CTA buttons
- Hero section with value proposition
- Call-to-action buttons
- Modal system for auth

#### Authentication Modals
- Login modal
- Candidate registration modal
- Employer registration modal

#### Dashboards
- **Candidate Dashboard:**
  - Dashboard overview (stats, activity, recommendations)
  - Job search & filtering
  - Applications tracker
  - Profile management
  - Resume builder

- **Employer Dashboard:**
  - Dashboard overview (stats, recent posts)
  - Job postings management
  - Post new job form
  - Applicant management
  - Company profile

## Backend Architecture

### Flask Application Structure
```python
app = Flask(__name__)

# Routes:
/                       # Serve index.html
/<filename>            # Serve static files (CSS, JS)
/api/jobs              # Job CRUD operations
/api/accounts          # Account CRUD operations
/api/applications      # Application CRUD operations
```

### Data Model

#### Jobs (jobs.json)
```json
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
  "desc": "Job description...",
  "skills": ["React", "TypeScript", "Redux"],
  "deadline": "2026-03-15",
  "status": "active",
  "posted": "2026-02-10"
}
```

#### Accounts (accounts.json)
```json
{
  "email": "user@example.com",
  "password": "hashed_password",
  "role": "candidate",
  "name": "John Doe",
  "title": "Software Engineer",
  "company": null,
  "industry": null
}
```

#### Applications (applications.json)
```json
{
  "id": "app1",
  "jobId": "j1",
  "candidateEmail": "candidate@example.com",
  "candidateName": "John Doe",
  "appliedOn": "2026-02-15",
  "status": "Pending"
}
```

## Flow Diagrams

### Authentication Flow
```
1. User lands on landing page
2. Clicks "Sign In" or "Get Started"
3. Modal appears (login or register)
4. Form submission
5. Validation check
6. Store in localStorage
7. Set state.currentUser
8. Launch respective dashboard
```

### Job Application Flow
```
1. Candidate views job card
2. Clicks "Apply Now"
3. Opens job detail modal
4. Confirms application
5. Create application record
6. Add to applications.json
7. Show success toast
8. Update applications list
```

### Data Persistence
```
Frontend (Browser)
├── localStorage
│   ├── tb_accounts
│   ├── tb_jobs
│   └── tb_applications
│
Backend (Server)
├── backend/data/
│   ├── accounts.json
│   ├── jobs.json
│   └── applications.json
```

## Design System

### Color Palette
```css
--bg: #060912;              /* Main background */
--surface: #0d1422;         /* Elevated surfaces */
--surface2: #141d30;        /* Secondary surface */
--accent: #4f6ef7;          /* Primary action (blue) */
--accent2: #7c3aed;         /* Secondary (purple) */
--accent3: #06d6a0;         /* Tertiary (green) */
--text: #e8ecf8;            /* Light text */
--muted: #6b7599;           /* Muted text */
--danger: #ef4444;          /* Error state */
--warn: #f59e0b;            /* Warning state */
--success: #10b981;         /* Success state */
```

### Typography
- **Headings:** Syne (800 weight)
- **Body:** DM Sans (300-500 weight)
- **Monospace:** System default

### Components
- Buttons (primary, ghost, outline, danger, success)
- Forms (text, email, password, select, textarea)
- Cards (job cards, stat cards, applicant cards)
- Modals (login, register, job detail)
- Tables (jobs table, applications table)
- Badges (status badges, skill chips)

## Performance Considerations

1. **Frontend:**
   - No external JavaScript frameworks (faster load)
   - CSS variables for dynamic theming (no runtime processing)
   - Minimal HTTP requests
   - Optimized images and fonts

2. **Backend:**
   - Simple JSON storage (suitable for MVP)
   - No complex database queries
   - Lightweight Flask framework
   - Minimal server-side processing

3. **Future Optimizations:**
   - Implement real database for scalability
   - Add caching layer (Redis)
   - Lazy load components
   - Code splitting
   - Image optimization

## Scalability Path

### Phase 1 (Current - MVP)
- JSON file storage
- Single Flask server
- Browser-based state

### Phase 2 (Enhanced)
- SQLite database
- User authentication with JWT
- API rate limiting
- File upload capability

### Phase 3 (Production)
- PostgreSQL database
- Microservices architecture
- Message queue (RabbitMQ)
- Image CDN
- Email service
- Payment processing

### Phase 4 (Advanced)
- Kubernetes deployment
- Load balancing
- Analytics dashboard
- AI-powered recommendations
- Video interview support

## Security Considerations

⚠️ **Current status:** Demo/Development

**Security improvements needed for production:**
1. Password hashing (bcrypt, argon2)
2. JWT token authentication
3. CSRF protection
4. Input validation & sanitization
5. SQL injection prevention (if using DB)
6. XSS protection
7. Rate limiting
8. HTTPS/TLS
9. CORS configuration
10. Secure headers (CSP, X-Frame-Options, etc.)

## Testing Strategy

### Frontend Testing
- Manual testing in browser
- Cross-browser compatibility
- Responsive design testing
- User interaction testing

### Backend Testing
- API endpoint testing
- Data validation
- Error handling
- JSON file integrity

### Integration Testing
- End-to-end user flows
- Data consistency across components
- Session management

---

**Version:** 1.0.0  
**Last Updated:** February 18, 2026

