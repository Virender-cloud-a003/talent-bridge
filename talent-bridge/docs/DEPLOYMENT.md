# TalentBridge - Deployment Guide

Complete instructions for deploying TalentBridge to production.

## 🚀 Pre-Deployment Checklist

- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Database migrated
- [ ] API endpoints tested
- [ ] Frontend assets optimized
- [ ] Error logging configured
- [ ] Security headers added
- [ ] HTTPS certificate obtained
- [ ] Backup strategy in place

---

## 📋 Deployment Options

### Option 1: Heroku (Recommended for Beginners)

**Pros:** Simple, automatic deployments, free tier available  
**Cons:** Limited free tier, potential cold starts

```bash
# 1. Install Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

# 2. Create Procfile in project root
echo "web: gunicorn backend.app:app" > Procfile

# 3. Create runtime.txt
echo "python-3.9.16" > runtime.txt

# 4. Login to Heroku
heroku login

# 5. Create app
heroku create talent-bridge-app

# 6. Set environment variables
heroku config:set FLASK_ENV=production
heroku config:set SECRET_KEY=your_secret_key

# 7. Deploy
git push heroku main
```

### Option 2: AWS (Recommended for Production)

**Pros:** Highly scalable, reliable, professional  
**Cons:** More complex, potentially costlier

**Using Elastic Beanstalk:**

```bash
# 1. Install EB CLI
pip install awsebcli

# 2. Initialize EB application
eb init -p python-3.9 talent-bridge --region us-east-1

# 3. Create environment
eb create talent-bridge-env

# 4. Set environment variables
eb setenv FLASK_ENV=production SECRET_KEY=your_secret_key

# 5. Deploy
eb deploy
```

### Option 3: DigitalOcean (Recommended for Cost-Conscious)

**Pros:** Affordable, simple VPS, good documentation  
**Cons:** More manual setup required

```bash
# 1. Create droplet (Ubuntu 20.04)
# https://cloud.digitalocean.com

# 2. SSH into droplet
ssh root@your_droplet_ip

# 3. Update system
apt update && apt upgrade -y

# 4. Install dependencies
apt install python3-pip python3-venv nginx supervisor -y

# 5. Clone repository
cd /var/www
git clone your_repo.git talent-bridge
cd talent-bridge

# 6. Create virtual environment
python3 -m venv venv
source venv/bin/activate

# 7. Install Python packages
pip install -r backend/requirements.txt
pip install gunicorn

# 8. Configure Nginx (see below)
# 9. Configure Supervisor (see below)
```

### Option 4: Docker (Recommended for DevOps)

**Pros:** Consistent environments, scalable  
**Cons:** Learning curve

Create `Dockerfile`:
```dockerfile
FROM python:3.9-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements
COPY backend/requirements.txt .

# Install Python dependencies
RUN pip install --no-cache-dir -r requirements.txt
RUN pip install gunicorn

# Copy application
COPY . .

# Expose port
EXPOSE 5000

# Set Flask app
ENV FLASK_APP=backend.app
ENV FLASK_ENV=production

# Run Gunicorn
CMD ["gunicorn", "--bind", "0.0.0.0:5000", "backend.app:app"]
```

Create `docker-compose.yml`:
```yaml
version: '3'
services:
  web:
    build: .
    ports:
      - "5000:5000"
    environment:
      - FLASK_ENV=production
      - SECRET_KEY=${SECRET_KEY}
    volumes:
      - ./backend/data:/app/backend/data
```

---

## 🔧 Production Configuration

### 1. Environment Variables

Create `.env` file:
```env
FLASK_ENV=production
FLASK_DEBUG=False
SECRET_KEY=your-super-secret-key-change-this
DATABASE_URL=postgresql://user:password@host:5432/db
ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com
LOG_LEVEL=INFO
```

### 2. Update app.py for Production

```python
import os
from dotenv import load_dotenv

load_dotenv()

# Configuration
class Config:
    SECRET_KEY = os.getenv('SECRET_KEY', 'dev-key')
    FLASK_ENV = os.getenv('FLASK_ENV', 'development')
    DEBUG = os.getenv('FLASK_DEBUG', False)
    
# Use in app
app.config.from_object(Config)
```

### 3. Production WSGI Server

Use Gunicorn instead of Flask development server:

```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 backend.app:app
```

Parameters:
- `-w 4`: 4 worker processes
- `-b 0.0.0.0:5000`: Bind to all interfaces, port 5000
- Adjust workers based on CPU cores: `(2 × CPU cores) + 1`

### 4. Reverse Proxy (Nginx)

Create `/etc/nginx/sites-available/talent-bridge`:

```nginx
upstream talent_bridge {
    server 127.0.0.1:5000;
}

server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    client_max_body_size 20M;

    # Redirect to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;
    client_max_body_size 20M;

    # SSL Configuration
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    # Security Headers
    add_header Strict-Transport-Security "max-age=31536000" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "SAMEORIGIN" always;

    # Proxy to Gunicorn
    location / {
        proxy_pass http://talent_bridge;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_redirect off;
    }

    # Static files
    location /static/ {
        alias /var/www/talent-bridge/frontend/;
        expires 30d;
    }

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css text/javascript application/json;
}
```

Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/talent-bridge /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 5. Process Manager (Supervisor)

Create `/etc/supervisor/conf.d/talent-bridge.conf`:

```ini
[program:talent-bridge]
directory=/var/www/talent-bridge
command=/var/www/talent-bridge/venv/bin/gunicorn -w 4 -b 127.0.0.1:5000 backend.app:app
autostart=true
autorestart=true
redirect_stderr=true
stdout_logfile=/var/log/talent-bridge/gunicorn.log
environment=FLASK_ENV=production
user=www-data
```

Start supervisor:
```bash
sudo systemctl restart supervisor
sudo supervisorctl reread
sudo supervisorctl update
sudo supervisorctl start talent-bridge
```

---

## 🔐 Security Hardening

### 1. Password Hashing
```python
from werkzeug.security import generate_password_hash, check_password_hash

# Hash password on registration
hashed = generate_password_hash('user_password')

# Verify on login
if check_password_hash(hashed, 'user_password'):
    print("Password correct")
```

### 2. CORS Configuration
```python
from flask_cors import CORS

CORS(app, resources={
    r"/api/*": {
        "origins": ["https://yourdomain.com"],
        "methods": ["GET", "POST", "PUT", "DELETE"],
        "headers": ["Content-Type"]
    }
})
```

### 3. Rate Limiting
```python
from flask_limiter import Limiter

limiter = Limiter(app, key_func=lambda: request.remote_addr)

@app.route('/api/jobs')
@limiter.limit("100 per hour")
def get_jobs():
    return jsonify(jobs)
```

### 4. Input Validation
```python
from flask import request

@app.route('/api/accounts', methods=['POST'])
def create_account():
    data = request.json
    
    # Validate email
    if not '@' in data.get('email', ''):
        return {'error': 'Invalid email'}, 400
    
    # Validate password length
    if len(data.get('password', '')) < 8:
        return {'error': 'Password too short'}, 400
    
    # ... more validation
```

---

## 📊 Monitoring & Logging

### 1. Application Logging
```python
import logging

logging.basicConfig(
    filename='app.log',
    level=logging.INFO,
    format='%(asctime)s %(levelname)s: %(message)s'
)

app.logger.info('Application started')
app.logger.error('An error occurred', exc_info=True)
```

### 2. Error Tracking (Sentry)
```python
import sentry_sdk
from sentry_sdk.integrations.flask import FlaskIntegration

sentry_sdk.init(
    dsn="your-sentry-url",
    integrations=[FlaskIntegration()],
    traces_sample_rate=0.1
)
```

### 3. Monitoring Tools
- **Newrelic**: Application performance monitoring
- **DataDog**: Infrastructure monitoring
- **Grafana**: Dashboards and alerting
- **ELK Stack**: Log aggregation

---

## 🗄️ Database Migration

### From JSON to PostgreSQL

```python
import json
import psycopg2

# Load JSON data
with open('backend/data/accounts.json') as f:
    accounts = json.load(f)

# Connect to PostgreSQL
conn = psycopg2.connect("dbname=talent_bridge user=postgres password=password")
cur = conn.cursor()

# Create table
cur.execute('''
    CREATE TABLE accounts (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50),
        name VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
''')

# Insert data
for account in accounts:
    cur.execute(
        'INSERT INTO accounts (email, password, role, name) VALUES (%s, %s, %s, %s)',
        (account['email'], account['password'], account['role'], account['name'])
    )

conn.commit()
cur.close()
conn.close()
```

---

## 🧪 Post-Deployment Testing

1. **Health Check**
   ```bash
   curl https://yourdomain.com/health
   ```

2. **API Testing**
   ```bash
   curl https://yourdomain.com/api/jobs
   curl https://yourdomain.com/api/accounts
   ```

3. **Frontend Testing**
   - Visit https://yourdomain.com in browser
   - Test login functionality
   - Test job search
   - Test application submission

4. **Performance Testing**
   ```bash
   ab -n 1000 -c 10 https://yourdomain.com/
   ```

5. **Security Testing**
   - Test HTTPS/SSL
   - Check security headers
   - Verify CORS configuration
   - Test input validation

---

## 🆘 Troubleshooting

### 502 Bad Gateway
```bash
# Check Gunicorn is running
ps aux | grep gunicorn

# Check logs
sudo tail -f /var/log/talent-bridge/gunicorn.log

# Restart Gunicorn
sudo supervisorctl restart talent-bridge
```

### Static Files Not Loading
```bash
# Verify Nginx configuration
sudo nginx -t

# Check file permissions
ls -la /var/www/talent-bridge/frontend/

# Restart Nginx
sudo systemctl restart nginx
```

### Database Connection Error
```bash
# Check database is running
psql -U postgres -h localhost

# Verify connection string
echo $DATABASE_URL
```

---

## 📈 Scaling Strategy

### Horizontal Scaling
1. Load balancer (AWS ELB, DigitalOcean, Nginx)
2. Multiple Gunicorn instances
3. Shared database (PostgreSQL)
4. Cache layer (Redis)

### Vertical Scaling
1. Increase server resources
2. Optimize database queries
3. Implement caching
4. Compress assets

---

## ✅ Production Checklist

- [ ] Environment variables configured
- [ ] HTTPS/SSL certificate installed
- [ ] Database migrated and backed up
- [ ] Password hashing implemented
- [ ] CORS configured
- [ ] Rate limiting enabled
- [ ] Input validation added
- [ ] Error logging configured
- [ ] Monitoring set up
- [ ] Backups automated
- [ ] Security headers added
- [ ] Performance optimized
- [ ] Tests passing
- [ ] Documentation updated

---

**Version:** 1.0.0  
**Last Updated:** February 18, 2026

