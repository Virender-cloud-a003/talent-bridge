# TalentBridge - API Reference

Complete documentation of all API endpoints.

## 📌 Base URL

```
http://localhost:5000
```

## 🔄 API Endpoints

### Jobs API

#### Get All Jobs
```
GET /api/jobs
```

**Response:**
```json
{
  "jobs": [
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
      "desc": "Build scalable React applications...",
      "skills": ["React", "JavaScript", "TypeScript"],
      "deadline": "2026-03-15",
      "status": "active",
      "posted": "2026-02-10"
    }
  ]
}
```

#### Get Specific Job
```
GET /api/jobs/<job_id>
```

**Parameters:**
- `job_id` (string): Job ID (e.g., "j1")

**Response:**
```json
{
  "job": {
    "id": "j1",
    "title": "Senior React Developer",
    "company": "NovaTech Solutions",
    ...
  }
}
```

**Errors:**
- `404`: Job not found

#### Create Job
```
POST /api/jobs
Content-Type: application/json

{
  "title": "Frontend Developer",
  "company": "TechCorp",
  "companyId": "employer@demo.com",
  "type": "Full-time",
  "category": "Engineering",
  "location": "Hyderabad / Remote",
  "exp": "Mid Level",
  "salMin": 12,
  "salMax": 18,
  "desc": "Looking for experienced frontend developers...",
  "skills": ["React", "JavaScript", "CSS"],
  "deadline": "2026-04-15"
}
```

**Response:**
```json
{
  "success": true,
  "job": {
    "id": "j8",
    "title": "Frontend Developer",
    ...
  }
}
```

#### Update Job
```
PUT /api/jobs/<job_id>
Content-Type: application/json

{
  "title": "Frontend Developer (Updated)",
  "status": "closed"
}
```

**Response:**
```json
{
  "success": true,
  "job": { ... }
}
```

#### Delete Job
```
DELETE /api/jobs/<job_id>
```

**Response:**
```json
{
  "success": true,
  "message": "Job deleted successfully"
}
```

---

### Accounts API

#### Get All Accounts
```
GET /api/accounts
```

**Response:**
```json
{
  "accounts": [
    {
      "email": "candidate@demo.com",
      "password": "demo123",
      "role": "candidate",
      "name": "Demo Candidate",
      "title": "Software Engineer",
      "company": null,
      "industry": null
    }
  ]
}
```

#### Get Specific Account
```
GET /api/accounts/<email>
```

**Parameters:**
- `email` (string): User email (URL encoded)

**Response:**
```json
{
  "account": {
    "email": "candidate@demo.com",
    "role": "candidate",
    "name": "Demo Candidate",
    ...
  }
}
```

**Errors:**
- `404`: Account not found

#### Create Account (Register)
```
POST /api/accounts
Content-Type: application/json

{
  "email": "newuser@example.com",
  "password": "secure123",
  "role": "candidate",
  "name": "Jane Doe",
  "title": "Product Manager"
}
```

**Response:**
```json
{
  "success": true,
  "account": { ... }
}
```

#### Update Account
```
PUT /api/accounts/<email>
Content-Type: application/json

{
  "name": "Jane Doe",
  "title": "Senior Product Manager",
  "bio": "10+ years in product management"
}
```

**Response:**
```json
{
  "success": true,
  "account": { ... }
}
```

#### Delete Account
```
DELETE /api/accounts/<email>
```

**Response:**
```json
{
  "success": true,
  "message": "Account deleted successfully"
}
```

---

### Applications API

#### Get All Applications
```
GET /api/applications
```

**Response:**
```json
{
  "applications": [
    {
      "id": "app1",
      "jobId": "j1",
      "candidateEmail": "candidate@demo.com",
      "candidateName": "Demo Candidate",
      "appliedOn": "2026-02-15",
      "status": "Pending"
    }
  ]
}
```

#### Get Specific Application
```
GET /api/applications/<app_id>
```

**Parameters:**
- `app_id` (string): Application ID

**Response:**
```json
{
  "application": {
    "id": "app1",
    "jobId": "j1",
    "candidateEmail": "candidate@demo.com",
    ...
  }
}
```

#### Create Application
```
POST /api/applications
Content-Type: application/json

{
  "jobId": "j1",
  "candidateEmail": "candidate@demo.com",
  "candidateName": "Demo Candidate"
}
```

**Response:**
```json
{
  "success": true,
  "application": { ... }
}
```

#### Update Application
```
PUT /api/applications/<app_id>
Content-Type: application/json

{
  "status": "Accepted"
}
```

**Status Options:**
- "Pending"
- "Reviewing"
- "Accepted"
- "Rejected"
- "Withdrawn"

**Response:**
```json
{
  "success": true,
  "application": { ... }
}
```

#### Delete Application
```
DELETE /api/applications/<app_id>
```

**Response:**
```json
{
  "success": true,
  "message": "Application deleted successfully"
}
```

---

## 🔐 Authentication

### Demo Credentials

```
Candidate:
  Email: candidate@demo.com
  Password: demo123

Employer:
  Email: employer@demo.com
  Password: demo123
```

### Current Implementation

The app uses localStorage for session management (demo only).

```javascript
localStorage.setItem('tb_user', JSON.stringify({
  email: 'user@example.com',
  role: 'candidate'
}));
```

### Production Implementation

For production, implement:
- JWT tokens
- Secure password hashing (bcrypt)
- Refresh tokens
- Session expiration
- Rate limiting

---

## 📝 Request/Response Format

### Headers
```
Content-Type: application/json
Accept: application/json
```

### Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Success |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid data |
| 404 | Not Found - Resource doesn't exist |
| 500 | Server Error - Server issue |

### Success Response
```json
{
  "success": true,
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "error": "User not found",
  "code": 404
}
```

---

## 🧪 Testing with cURL

### Example 1: Get All Jobs
```bash
curl http://localhost:5000/api/jobs
```

### Example 2: Get Specific Job
```bash
curl http://localhost:5000/api/jobs/j1
```

### Example 3: Create New Job
```bash
curl -X POST http://localhost:5000/api/jobs \
  -H "Content-Type: application/json" \
  -d '{
    "title": "QA Engineer",
    "company": "TechCorp",
    "companyId": "employer@demo.com",
    "type": "Full-time",
    "category": "QA",
    "location": "Remote",
    "exp": "Junior Level",
    "salMin": 8,
    "salMax": 12,
    "desc": "Quality assurance specialist needed",
    "skills": ["Testing", "Automation", "Python"],
    "deadline": "2026-05-01"
  }'
```

### Example 4: Get Account
```bash
curl http://localhost:5000/api/accounts/candidate@demo.com
```

### Example 5: Apply for Job
```bash
curl -X POST http://localhost:5000/api/applications \
  -H "Content-Type: application/json" \
  -d '{
    "jobId": "j2",
    "candidateEmail": "candidate@demo.com",
    "candidateName": "Demo Candidate"
  }'
```

---

## 📊 Data Models

### Job Object
```javascript
{
  id: string,              // Unique identifier
  title: string,           // Job title
  company: string,         // Company name
  companyId: string,       // Employer email
  type: string,            // Full-time, Part-time, Contract, Freelance
  category: string,        // Engineering, Design, Marketing, etc.
  location: string,        // Job location
  exp: string,             // Junior, Mid, Senior Level
  salMin: number,          // Minimum salary (lakhs)
  salMax: number,          // Maximum salary (lakhs)
  desc: string,            // Description
  skills: string[],        // Required skills array
  deadline: string,        // Application deadline (YYYY-MM-DD)
  status: string,          // active, closed
  posted: string           // Posted date (YYYY-MM-DD)
}
```

### Account Object
```javascript
{
  email: string,           // Unique email
  password: string,        // Password (should be hashed)
  role: string,            // candidate or employer
  name: string,            // Full name
  title?: string,          // Job title/company (optional)
  company?: string,        // Company name (optional)
  industry?: string,       // Industry (optional)
  bio?: string,            // User bio (optional)
  resume?: string,         // Resume URL (optional)
  phone?: string,          // Contact phone (optional)
}
```

### Application Object
```javascript
{
  id: string,              // Unique identifier
  jobId: string,           // Associated job ID
  candidateEmail: string,  // Candidate email
  candidateName: string,   // Candidate name
  appliedOn: string,       // Application date (YYYY-MM-DD)
  status: string,          // Pending, Reviewing, Accepted, Rejected, Withdrawn
  coverLetter?: string,    // Optional cover letter
  resume?: string,         // Optional resume URL
}
```

---

## ⚠️ Important Notes

1. **Development Mode**: This API is for development/demo purposes
2. **No Authentication**: Current implementation has no JWT or session validation
3. **Persisted Data**: Uses JSON files, not a real database
4. **CORS**: Set up CORS properly for frontend access
5. **Validation**: Minimal validation - add more for production
6. **Error Handling**: Expand error handling for edge cases

---

## 🚀 Production Improvements

- [ ] Add JWT authentication
- [ ] Hash passwords with bcrypt
- [ ] Use real database (PostgreSQL)
- [ ] Add input validation and sanitization
- [ ] Implement rate limiting
- [ ] Add CORS headers
- [ ] Add request logging
- [ ] Add error monitoring
- [ ] Add API versioning
- [ ] Generate API documentation (Swagger/OpenAPI)

---

**Version:** 1.0.0  
**Last Updated:** February 18, 2026

