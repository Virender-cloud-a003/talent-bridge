"""
TalentBridge - Flask Backend Server
Main application file for the job portal API and static file serving
"""

from flask import Flask, jsonify, request, send_from_directory, abort
from pathlib import Path
import json
import os

# Configuration
BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
FRONTEND_DIR = BASE_DIR.parent / "frontend"

# Create data directory if it doesn't exist
DATA_DIR.mkdir(exist_ok=True)

# Utility functions
def read_json(name):
    """Read JSON file from data directory"""
    path = DATA_DIR / name
    if not path.exists():
        return []
    with open(path, 'r', encoding='utf-8') as f:
        return json.load(f)

def write_json(name, obj):
    """Write JSON file to data directory"""
    path = DATA_DIR / name
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(obj, f, indent=2, ensure_ascii=False)

# Initialize Flask app
app = Flask(__name__, static_folder=None)
app.config['JSON_SORT_KEYS'] = False

# ===== ROUTES =====

@app.route('/')
def root():
    """Serve the main HTML file"""
    return send_from_directory(FRONTEND_DIR, 'index.html')

@app.route('/<path:filename>')
def static_files(filename):
    """Serve static files (CSS, JS, images, assets)"""
    # Try to serve from frontend directory
    file_path = FRONTEND_DIR / filename
    if file_path.exists() and file_path.is_file():
        return send_from_directory(FRONTEND_DIR, filename)
    
    # Try subdirectories
    for subdir in ['css', 'js', 'assets']:
        full_path = FRONTEND_DIR / subdir / filename
        if full_path.exists() and full_path.is_file():
            return send_from_directory(FRONTEND_DIR / subdir, filename)
    
    abort(404)

# ===== API ENDPOINTS =====

@app.route('/api/jobs', methods=['GET', 'POST'])
def jobs():
    """Get all jobs or create a new job"""
    name = 'jobs.json'
    if request.method == 'GET':
        return jsonify(read_json(name))
    
    # POST - Create new job
    data = request.get_json()
    items = read_json(name)
    
    # Generate ID if not provided
    if 'id' not in data:
        data['id'] = f"j{len(items) + 1}"
    
    items.append(data)
    write_json(name, items)
    return jsonify(data), 201

@app.route('/api/jobs/<job_id>', methods=['GET', 'PUT', 'DELETE'])
def job_detail(job_id):
    """Get, update, or delete a specific job"""
    name = 'jobs.json'
    items = read_json(name)
    
    if request.method == 'GET':
        job = next((j for j in items if j.get('id') == job_id), None)
        if not job:
            abort(404)
        return jsonify(job)
    
    elif request.method == 'PUT':
        job = next((j for j in items if j.get('id') == job_id), None)
        if not job:
            abort(404)
        job.update(request.get_json())
        write_json(name, items)
        return jsonify(job)
    
    elif request.method == 'DELETE':
        items = [j for j in items if j.get('id') != job_id]
        write_json(name, items)
        return '', 204

@app.route('/api/accounts', methods=['GET', 'POST'])
def accounts():
    """Get all accounts or create a new account"""
    name = 'accounts.json'
    if request.method == 'GET':
        return jsonify(read_json(name))
    
    # POST - Create new account
    data = request.get_json()
    items = read_json(name)
    
    # Check if email already exists
    if any(a.get('email') == data.get('email') for a in items):
        return jsonify({'error': 'Email already registered'}), 409
    
    items.append(data)
    write_json(name, items)
    return jsonify(data), 201

@app.route('/api/accounts/<email>', methods=['GET', 'PUT'])
def account_detail(email):
    """Get or update a specific account"""
    name = 'accounts.json'
    items = read_json(name)
    
    if request.method == 'GET':
        account = next((a for a in items if a.get('email') == email), None)
        if not account:
            abort(404)
        return jsonify(account)
    
    elif request.method == 'PUT':
        account = next((a for a in items if a.get('email') == email), None)
        if not account:
            abort(404)
        account.update(request.get_json())
        write_json(name, items)
        return jsonify(account)

@app.route('/api/applications', methods=['GET', 'POST'])
def applications():
    """Get all applications or create a new application"""
    name = 'applications.json'
    if request.method == 'GET':
        return jsonify(read_json(name))
    
    # POST - Create new application
    data = request.get_json()
    items = read_json(name)
    
    # Generate ID if not provided
    if 'id' not in data:
        data['id'] = f"app{len(items) + 1}"
    
    items.append(data)
    write_json(name, items)
    return jsonify(data), 201

@app.route('/api/applications/<app_id>', methods=['GET', 'PUT', 'DELETE'])
def application_detail(app_id):
    """Get, update, or delete a specific application"""
    name = 'applications.json'
    items = read_json(name)
    
    if request.method == 'GET':
        app = next((a for a in items if a.get('id') == app_id), None)
        if not app:
            abort(404)
        return jsonify(app)
    
    elif request.method == 'PUT':
        app = next((a for a in items if a.get('id') == app_id), None)
        if not app:
            abort(404)
        app.update(request.get_json())
        write_json(name, items)
        return jsonify(app)
    
    elif request.method == 'DELETE':
        items = [a for a in items if a.get('id') != app_id]
        write_json(name, items)
        return '', 204

# ===== ERROR HANDLERS =====

@app.errorhandler(404)
def not_found(e):
    """Handle 404 errors"""
    return jsonify({'error': 'Not found'}), 404

@app.errorhandler(500)
def server_error(e):
    """Handle 500 errors"""
    return jsonify({'error': 'Internal server error'}), 500

# ===== MAIN =====

if __name__ == '__main__':
    print("=" * 60)
    print("TalentBridge - Job Portal Server")
    print("=" * 60)
    print(f"Frontend: {FRONTEND_DIR}")
    print(f"Data: {DATA_DIR}")
    print("\nServer running on: http://localhost:5000")
    print("=" * 60)
    
    app.run(host='0.0.0.0', port=5000, debug=True)
