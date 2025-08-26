from flask import Flask, request, jsonify, send_from_directory
import sqlite3, json

app = Flask(__name__)

def init_db():
    conn = sqlite3.connect("shopping.db")
    c = conn.cursor()
    c.execute('''CREATE TABLE IF NOT EXISTS lists
                 (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT, data TEXT, timestamp DATETIME DEFAULT CURRENT_TIMESTAMP)''')
    conn.commit()
    conn.close()

init_db()

@app.route("/")
def index():
    return send_from_directory(".", "index.html")

@app.route("/script.js")
def js():
    return send_from_directory(".", "script.js")

@app.route("/style.css")
def css():
    return send_from_directory(".", "style.css")

@app.route("/save", methods=["POST"])
def save():
    data = request.json
    username = data["username"]
    content = json.dumps(data["data"])
    conn = sqlite3.connect("shopping.db")
    c = conn.cursor()
    c.execute("INSERT INTO lists (username, data) VALUES (?, ?)", (username, content))
    conn.commit()
    conn.close()
    return jsonify({"status":"ok"})

@app.route("/get-saved")
def get_saved():
    username = request.args.get("username")
    conn = sqlite3.connect("shopping.db")
    c = conn.cursor()
    c.execute("SELECT id, data, timestamp FROM lists WHERE username=? ORDER BY timestamp", (username,))
    rows = c.fetchall()
    result = [{"id":r[0], "data":json.loads(r[1]), "timestamp":r[2]} for r in rows]
    conn.close()
    return jsonify(result)

@app.route("/clear-saved", methods=["POST"])
def clear_saved():
    username = request.json["username"]
    conn = sqlite3.connect("shopping.db")
    c = conn.cursor()
    c.execute("DELETE FROM lists WHERE username=?", (username,))
    conn.commit()
    conn.close()
    return jsonify({"status":"cleared"})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=True)
