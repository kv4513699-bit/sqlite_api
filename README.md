# SQLite API - React + Flask + SQLite | Full CRUD
React frontend se JSON bhej ke SQLite me data Save / Update / Delete karne wala project.
## Tech Stack
- Frontend: React + Bootstrap
- Backend: Python Flask
- Database: SQLite
## Features
- POST - New Employee Add karo
- GET - Saare Employees dekho
- PUT - Update / Edit karo
- DELETE - Delete karo
## Backend Run Karo (Termux)
pip install flask flask-cors
python app.py
Server: http://127.0.0.1:8000
## API Test
curl http://127.0.0.1:8000/employees
curl -X POST http://127.0.0.1:8000/employees -H "Content-Type: application/json" -d '{"name":"Amit","email":"amit@gmail.com","city":"Bhopal"}'
curl -X PUT http://127.0.0.1:8000/employees/1 -H "Content-Type: application/json" -d '{"name":"Amit Updated","email":"amit@gmail.com","city":"Bhopal"}'
curl -X DELETE http://127.0.0.1:8000/employees/1
## Author
kv4513699-bit
