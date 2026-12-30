

from flask import Flask, request, jsonify
import sqlite3

app = Flask(__name__)
DB = "meri.db"


def get_db():
    conn = sqlite3.connect(DB)
    conn.row_factory = sqlite3.Row
    return conn


@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "Employee API running"})


@app.route("/employees", methods=["GET", "POST"])
def employees():

    if request.method == "GET":
        conn = get_db()
        rows = conn.execute(
            "SELECT * FROM employees"
        ).fetchall()
        conn.close()

        return jsonify([dict(row) for row in rows])

    data = request.get_json(silent=True) or {}

    if not data.get("name"):
        return jsonify({"error": "Name required"}), 400

    conn = get_db()

    try:
        cur = conn.execute(
            "INSERT INTO employees (name,email,city) VALUES (?,?,?)",
            (data.get("name"), data.get("email"), data.get("city"))
        )
        conn.commit()
        new_id = cur.lastrowid
    except sqlite3.IntegrityError:
        conn.close()
        return jsonify({"error": "Duplicate email"}), 409

    conn.close()

    return jsonify({"message": "Created", "id": new_id}), 201


@app.route("/employees/<int:id>", methods=["GET", "PUT", "PATCH", "DELETE"])
def employee_detail(id):

    conn = get_db()

    row = conn.execute(
        "SELECT * FROM employees WHERE id=?", (id,)
    ).fetchone()

    if row is None:
        conn.close()
        return jsonify({"error": "Employee not found"}), 404

    if request.method == "GET":
        result = dict(row)
        conn.close()
        return jsonify(result)

    if request.method == "DELETE":
        conn.execute("DELETE FROM employees WHERE id=?", (id,))
        conn.commit()
        conn.close()
        return jsonify({"message": "Deleted"})

    data = request.get_json(silent=True) or {}
    allowed = {"name", "email", "city"}

    if not data or not set(data).issubset(allowed):
        conn.close()
        return jsonify({"error": "Invalid or empty fields"}), 400

    values = dict(row)

    if request.method == "PUT":
        if not all(key in data for key in allowed):
            conn.close()
            return jsonify({"error": "PUT requires name, email, city"}), 400
        values.update(data)

    if request.method == "PATCH":
        values.update(data)

    try:
        conn.execute(
            "UPDATE employees SET name=?, email=?, city=? WHERE id=?",
            (values["name"], values["email"], values["city"], id)
        )
        conn.commit()
    except sqlite3.IntegrityError:
        conn.close()
        return jsonify({"error": "Duplicate email"}), 409

    conn.close()
    return jsonify({"message": "Updated"})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)

