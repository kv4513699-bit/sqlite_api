from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
app = Flask(__name__)
CORS(app)
def get_db():
    conn = sqlite3.connect("employees.db")
    conn.row_factory = sqlite3.Row
    return conn
with get_db() as conn:
    conn.execute("CREATE TABLE IF NOT EXISTS employees (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, email TEXT, city TEXT)")
@app.route('/employees', methods=['GET', 'POST'])
def employees():
    conn = get_db()
    if request.method == 'POST':
        data = request.get_json()
        conn.execute("INSERT INTO employees (name, email, city) VALUES (?, ?, ?)", (data['name'], data['email'], data['city']))
        conn.commit()
        conn.close()
        return jsonify({"message": "Save ho gaya"}), 201
    search = request.args.get('search', '')
    if search:
        rows = conn.execute("SELECT * FROM employees WHERE name LIKE ? OR email LIKE ? OR city LIKE ?", ('%'+search+'%', '%'+search+'%', '%'+search+'%')).fetchall()
    else:
        rows = conn.execute("SELECT * FROM employees").fetchall()
    conn.close()
    return jsonify([dict(r) for r in rows])
@app.route('/employees/<int:id>', methods=['PUT', 'DELETE'])
def one_employee(id):
    conn = get_db()
    if request.method == 'PUT':
        data = request.get_json()
        conn.execute("UPDATE employees SET name=?, email=?, city=? WHERE id=?", (data['name'], data['email'], data['city'], id))
        conn.commit()
        conn.close()
        return jsonify({"message": "Update ho gaya"})
    conn.execute("DELETE FROM employees WHERE id=?", (id,))
    conn.commit()
    conn.close()
    return jsonify({"message": "Delete ho gaya"})
if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8000, debug=True)
