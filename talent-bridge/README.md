# TalentBridge - Job Portal Application

A full-stack job portal connecting job seekers with employers. Built with Flask backend and modern Web technologies.

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- pip (Python package manager)

### Installation

```bash
# Navigate to project directory
cd talent-bridge

# Install dependencies
pip install -r backend/requirements.txt

# Run the server
python backend/app.py
```

Visit `http://localhost:5000` in your browser.

## 📚 Project Structure

```
talent-bridge/
├── backend/                    # Flask API server
│   ├── app.py                 # Main application
│   ├── requirements.txt       # Python dependencies
│   └── data/                  # JSON data storage
│       ├── accounts.json
│       ├── jobs.json
│       └── applications.json
│
├── frontend/                   # Web application
│   ├── index.html             # Main page
│   ├── css/
│   │   └── styles.css         # Design system & styles
│   └── js/
│       └── script.js          # Application logic
│
├── docs/                       # Documentation
│   ├── README.md
│   ├── ARCHITECTURE.md
│   ├── API_REFERENCE.md
│   └── DEPLOYMENT.md
│
├── .gitignore                 # Git ignore rules
├── .env.example               # Environment template
└── README.md                  # This file
```

## 🏗️ Architecture

### Backend (Flask)
- **Framework:** Flask 2.0+
- **Data Storage:** JSON files (development)
- **API Endpoints:**
  - `GET/POST /api/jobs` - Job listings
  - `GET/POST /api/accounts` - User accounts
  - `GET/POST /api/applications` - Job applications

### Frontend (HTML/CSS/JS)
- **Languages:** HTML5, CSS3, Vanilla JavaScript
- **Storage:** Browser localStorage (demo)
- **Responsive Design:** Mobile-first approach

### Modern Design
- Dark theme with glassmorphism
- Customizable color system via CSS variables
- Smooth animations and transitions

## 👥 User Roles

### Candidates (Job Seekers)
- Browse and search job listings
- Apply to jobs
- Manage profile and resume
- Track applications
- View recommendations

### Employers
- Post and manage job listings
- Review applicants
- Manage company profile
- Track applications
- View candidate profiles

## 🔑 Features

- ✅ Dual authentication system (Candidate/Employer)
- ✅ Job search with filters
- ✅ Application tracking
- ✅ Profile management
- ✅ Resume builder
- ✅ Responsive design
- ✅ Dark theme UI
- ✅ Demo accounts with sample data

## 🧑‍💻 Demo Credentials

**Candidate:**
- Email: `candidate@demo.com`
- Password: `demo123`

**Employer:**
- Email: `employer@demo.com`
- Password: `demo123`

## 📝 API Endpoints

### Jobs
```
GET  /api/jobs              # Get all jobs
POST /api/jobs              # Create job
GET  /api/jobs/<job_id>     # Get specific job
PUT  /api/jobs/<job_id>     # Update job
DEL  /api/jobs/<job_id>     # Delete job
```

### Accounts
```
GET  /api/accounts          # Get all accounts
POST /api/accounts          # Create account
GET  /api/accounts/<email>  # Get user
PUT  /api/accounts/<email>  # Update user
```

### Applications
```
GET  /api/applications         # Get all applications
POST /api/applications         # Create application
GET  /api/applications/<id>    # Get specific application
PUT  /api/applications/<id>    # Update application
DEL  /api/applications/<id>    # Delete application
```

## 🎨 Customization

### Change Colors
Edit CSS variables in `frontend/css/styles.css`:
```css
:root {
  --accent: #4f6ef7;        /* Primary blue */
  --accent2: #7c3aed;       /* Purple accent */
  --accent3: #06d6a0;       /* Green accent */
}
```

### Modify Data Structure
Update JSON structure in `backend/data/` and corresponding handlers in `backend/app.py`.

### Add New Pages
1. Add HTML in `frontend/index.html`
2. Add JavaScript functions in `frontend/js/script.js`
3. Add styling in `frontend/css/styles.css`

## 🚀 Deployment

For production deployment:

1. **Use a real database** (PostgreSQL, MongoDB)
2. **Set up environment variables** (.env file)
3. **Enable HTTPS** with SSL certificates
4. **Use a production WSGI server** (Gunicorn, uWSGI)
5. **Deploy with Docker** or cloud platform (Heroku, AWS, GCP)

See `docs/DEPLOYMENT.md` for detailed instructions.

## 📦 Dependencies

### Backend
- Flask >= 2.0.0
- Werkzeug >= 2.0.0
- python-dotenv >= 0.19.0

### Frontend
- No dependencies (vanilla JavaScript)
- Uses Google Fonts (Syne, DM Sans)

## 🔐 Security Notes

⚠️ **This is a demo application.** Do NOT use in production without:
- Proper password hashing (bcrypt, argon2)
- JWT authentication tokens
- CORS configuration
- Input validation & sanitization
- Rate limiting
- HTTPS/SSL encryption
- Secure session management

## 📚 Documentation

- [Architecture Guide](docs/ARCHITECTURE.md)
- [API Reference](docs/API_REFERENCE.md)
- [Setup Guide](docs/PROJECT_SETUP_GUIDE.md)
- [Deployment Guide](docs/DEPLOYMENT.md)

## 🐛 Troubleshooting

**Port 5000 already in use:**
```bash
python backend/app.py --port 5001
```

**CSS/JS not loading:**
- Clear browser cache (Ctrl+Shift+Delete)
- Ensure Flask server is running
- Check browser console for errors (F12)

**Demo data not showing:**
- Check browser localStorage (DevTools → Application → Local Storage)
- Delete localStorage and refresh page

## 📄 License

MIT License - Feel free to use for personal/learning projects.

## 🤝 Contributing

Contributions welcome! Please ensure:
- Code follows existing style
- Changes are tested
- Documentation is updated

## 📧 Contact

For questions or feedback, please open an issue or contact the maintainers.

---

**Version:** 1.0.0  
**Last Updated:** February 18, 2026  
**Status:** Active Development

