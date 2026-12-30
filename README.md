
# Flask SQLite REST API

A RESTful Employee Management API built using Python Flask and SQLite.

## Technologies
- Python 3
- Flask
- SQLite
- REST API
- cURL

## Features
- GET: Retrieve employees
- POST: Create employee
- PUT: Replace employee data
- PATCH: Partially update employee
- DELETE: Remove employee

## Installation

```bash
pip install flask
python app.py
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API status |
| GET | /employees | Get all employees |
| POST | /employees | Create employee |
| GET | /employees/1 | Get employee |
| PUT | /employees/1 | Replace employee |
| PATCH | /employees/1 | Update employee |
| DELETE | /employees/1 | Delete employee |

## Example POST Request

```bash
curl -X POST http://127.0.0.1:5000/employees \
-H "Content-Type: application/json" \
-d '{"name":"Amit","email":"amit@gmail.com","city":"Bhopal"}'
```

## Run Server

```bash
python app.py
```

Server: http://127.0.0.1:5000
