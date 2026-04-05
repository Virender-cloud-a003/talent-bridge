from flask import Flask, jsonify, request, send_from_directory, abort
from pathlib import Path
import json

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
DATA_DIR.mkdir(exist_ok=True)

def read_json(name):
    path = DATA_DIR / name
    if not path.exists():
        return []
    with open(path, 'r', encoding='utf-8') as f:
        return json.load(f)

def write_json(name, obj):
    path = DATA_DIR / name
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(obj, f, indent=2, ensure_ascii=False)

app = Flask(__name__, static_folder=None)


@app.route('/')
def root():
    return send_from_directory(BASE_DIR.parent / 'html', 'index.html')


@app.route('/<path:filename>')
def static_files(filename):
    # Serve files from html/, css/, js/ directories
    if (BASE_DIR.parent / 'html' / filename).exists():
        return send_from_directory(BASE_DIR.parent / 'html', filename)
    if (BASE_DIR.parent / 'css' / filename).exists():
        return send_from_directory(BASE_DIR.parent / 'css', filename)
    if (BASE_DIR.parent / 'js' / filename).exists():
        return send_from_directory(BASE_DIR.parent / 'js', filename)
    abort(404)


@app.route('/api/jobs', methods=['GET', 'POST'])
def jobs():
    name = 'jobs.json'
    if request.method == 'GET':
        return jsonify(read_json(name))
    data = request.get_json()
    items = read_json(name)
    items.append(data)
    write_json(name, items)
    return jsonify(data), 201


@app.route('/api/accounts', methods=['GET', 'POST'])
def accounts():
    name = 'accounts.json'
    if request.method == 'GET':
        return jsonify(read_json(name))
    data = request.get_json()
    items = read_json(name)
    items.append(data)
    write_json(name, items)
    return jsonify(data), 201


@app.route('/api/applications', methods=['GET', 'POST'])
def applications():
    name = 'applications.json'
    if request.method == 'GET':
        return jsonify(read_json(name))
    data = request.get_json()
    items = read_json(name)
    items.append(data)
    write_json(name, items)
    return jsonify(data), 201


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
