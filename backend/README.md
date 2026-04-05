Flask backend scaffold

Run (recommended in virtualenv):

1. Install dependencies

   pip install -r requirements.txt

2. Start server

   python app.py

This serves the frontend from html/, css/, and js/ and exposes simple JSON endpoints:

- GET /api/jobs
- POST /api/jobs
- GET /api/accounts
- POST /api/accounts
- GET /api/applications
- POST /api/applications

Data is stored in backend/data/*.json files.
