# sqlite_api - Django + React Project

## Project Kya Hai?
Ye project SQLite database ko Django REST API + React Frontend ke saath chalata hai.
Pehle ye sirf mobile / OneCompiler pe chalta tha, ab ye Web Server (Render / Railway) pe bhi chalega.

GitHub: https://github.com/kv4513699-bit/sqlite_api
Author: Kapil - Bhopal, Madhya Pradesh
Tested On: Termux (Android) + GitHub

## Requirement
- Backend: Django 6.1.3 + Django REST Framework
- Frontend: React 18 (CDN - No Build) + Bootstrap 5.3.3
- Database: SQLite3
- Server: Django Port 8000, Frontend Port 5173
- Deploy: Procfile + requirements.txt

## Project Folder
sqlite_api/
- manage.py, requirements.txt, runtime.txt, Procfile
- backend/ settings.py - CORS, ALLOWED_HOSTS, STATIC
- api/ models.py, views.py, serializers.py, urls.py
- frontend/ index.html, package.json, src/App.jsx

## Kaise Chalaye?
Backend:
nohup python -u manage.py runserver 0.0.0.0:8000 --noreload > django.log 2>&1 &
curl http://127.0.0.1:8000/api/employees/

Frontend:
cd ~/sqlite_api/frontend
python -m http.server 5173 &
Browser: http://127.0.0.1:5173

API Test:
curl -X POST http://127.0.0.1:8000/api/employees/ -H "Content-Type: application/json" -d '{"name":"Amit","email":"amit@gmail.com","city":"Bhopal"}'
curl "http://127.0.0.1:8000/api/search/?q=Amit"

## Errors + Fix
1. Failed to connect 127.0.0.1:8000 - Server band tha. Fix: nohup + --noreload se chalao.
2. Exit 247 - Django reloader nohup se lad raha tha. Fix: --noreload lagao.
3. ENOENT package.json - Galat folder me the. Fix: cd frontend me jake chalao.
4. vite: Permission denied - Termux me .bin permission nahi milta. Fix: node node_modules/vite/bin/vite.js build
5. npm install Killed - RAM full. Fix: --no-audit --no-fund, ya CDN wala React use karo.
6. Cannot find module vite.js - Install adhoora hua. Fix: rm -rf node_modules, CDN wala frontend banao.
7. db.sqlite3 / django.log / .env GitHub pe chale gaye - Fix: .gitignore me add karke git rm --cached karo.

## Final Result
Backend Working, Frontend Working, GitHub Push Done, Deploy Ready.
