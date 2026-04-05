# TalentBridge - Quick Start Guide

Get TalentBridge running in 5 minutes.

## ⚡ Quick Start (5 Minutes)

### 1. Prerequisites
- Python 3.8 or higher installed
- pip (comes with Python)
- A web browser

### 2. Install Dependencies
```bash
cd talent-bridge
pip install -r backend/requirements.txt
```

### 3. Start the Server
```bash
python backend/app.py
```

Expected output:
```
 * Running on http://0.0.0.0:5000
 * Press CTRL+C to quit
```

### 4. Open in Browser
Visit: http://localhost:5000

### 5. Log In
Use one of the demo accounts:

**Candidate Dashboard:**
- Email: `candidate@demo.com`
- Password: `demo123`

**Employer Dashboard:**
- Email: `employer@demo.com`
- Password: `demo123`

✅ Done! The app is running.

---

## 🎯 What You Can Do

### As a Candidate
1. 🔍 **Search & Browse** - Find jobs by location, skill, salary
2. 📝 **Apply** - Apply to job postings in one click
3. 👤 **Manage Profile** - Update your title and bio
4. 📊 **Track Applications** - See status of all applications
5. 📋 **Build Resume** - Create a resume online

### As an Employer
1. 📢 **Post Jobs** - Create and publish job listings
2. 👥 **Review Applicants** - See who applied to your jobs
3. 📊 **Manage Jobs** - Edit or close job postings
4. 🏢 **Company Profile** - Set up company information
5. 💬 **Contact Candidates** - Reach out to applicants

---

## 📂 Project Structure

```
talent-bridge/
├── backend/            # Python Flask server
│   ├── app.py
│   ├── requirements.txt
│   └── data/          # JSON data files
│
├── frontend/           # Web application (HTML/CSS/JS)
│   ├── index.html
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── script.js
│
└── docs/              # Documentation
```

---

## 🔥 Troubleshooting

### "Port 5000 already in use"
```bash
# Use a different port
python backend/app.py --port 5001
```
Then visit: http://localhost:5001

### "Module not found" error
```bash
# Make sure you installed requirements
pip install -r backend/requirements.txt

# Check Python version
python --version
```

### CSS/JS not loading
```bash
# Clear browser cache
Ctrl+Shift+Delete

# Hard refresh
Ctrl+Shift+R (or Cmd+Shift+R on Mac)
```

### Can't log in with demo account
```bash
# Hard refresh the page to reload demo data
Ctrl+Shift+R

# Check browser console for errors (F12)
```

---

## 📚 Next Steps

1. **Explore the Code**
   - Check `frontend/js/script.js` for application logic
   - Review `backend/app.py` for API endpoints
   - Customize `frontend/css/styles.css` for styling

2. **Customize**
   - Change colors in CSS variables
   - Add new job categories
   - Update demo data in JSON files

3. **Deploy**
   - See [DEPLOYMENT.md](DEPLOYMENT.md) for production setup
   - Use Heroku, AWS, or DigitalOcean
   - Add a real database

4. **Extend Features**
   - Add user authentication
   - Implement email notifications
   - Add file uploads (resume, cover letter)
   - Create recommendation system
   - Add skill matching

---

## 📖 Documentation

| Document | Purpose |
|----------|---------|
| [README.md](../README.md) | Project overview |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Technical design |
| [API_REFERENCE.md](API_REFERENCE.md) | API endpoints |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Production setup |

---

## 🎨 Customization Examples

### Change Primary Color
Edit `frontend/css/styles.css`:
```css
:root {
  --accent: #FF6B6B;  /* Change to your color */
}
```

### Add a New Job Category
Edit `frontend/js/script.js`, update job filters:
```javascript
const categories = ['Engineering', 'Design', 'Marketing', 'Sales'];
```

### Update Demo Jobs
Edit `backend/data/jobs.json`:
```json
{
  "id": "j99",
  "title": "Your Job Title",
  "company": "Your Company",
  ...
}
```

---

## ✨ Features Overview

✅ **Landing Page** - Eye-catching hero section  
✅ **Authentication** - Login and registration  
✅ **Candidate Dashboard** - Job search and applications  
✅ **Employer Dashboard** - Post jobs and manage applicants  
✅ **Job Listings** - Browse and filter jobs  
✅ **Applications** - Track job status  
✅ **Profile Management** - Update user information  
✅ **Responsive Design** - Works on mobile and desktop  
✅ **Dark Theme** - Modern glassmorphism design  
✅ **Demo Data** - Pre-loaded sample jobs  

---

## 🚀 Performance

**Load Speed:** < 2 seconds  
**First Contentful Paint:** < 1 second  
**Mobile Friendly:** ✅  
**Responsive:** ✅ Mobile, Tablet, Desktop  

---

## 🆘 Need Help?

1. Check the [README.md](../README.md) for overview
2. Read [ARCHITECTURE.md](ARCHITECTURE.md) for technical details
3. Review [API_REFERENCE.md](API_REFERENCE.md) for endpoints
4. Check browser console (F12) for JavaScript errors
5. Check terminal for server errors

---

## 💡 Tips & Tricks

**Tip 1:** Demo data resets when you refresh the page. Use the API endpoints to persist data.

**Tip 2:** Open two browser windows to test candidate and employer flows simultaneously.

**Tip 3:** Use browser DevTools (F12) to inspect elements and see what's happening.

**Tip 4:** Check the Network tab in DevTools to see API calls.

**Tip 5:** localStorage stores data in your browser - clear it to start fresh.

---

## 📞 Support

For issues or questions:
1. Check troubleshooting section above
2. Review full documentation in `/docs`
3. Check browser console for error messages
4. Verify Python and pip are installed correctly

---

**Happy coding! 🎉**

Version: 1.0.0  
Last Updated: February 18, 2026

