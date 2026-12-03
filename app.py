from flask import Flask, render_template, request, jsonify
import secrets
import string

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

def generate_password(length, use_uppercase, use_lowercase, use_numbers, use_symbols):
    if type(length) is not int or not 8 <= length <= 64:
        return None
    
    characters = ""
    password = []

    if use_uppercase:
        password.append(secrets.choice(string.ascii_uppercase))
    if use_lowercase:
        password.append(secrets.choice(string.ascii_lowercase))
    if use_numbers:
        password.append(secrets.choice(string.digits))
    if use_symbols:
        password.append(secrets.choice(string.punctuation))

    if use_uppercase:
        characters += string.ascii_uppercase
    if use_lowercase:
        characters += string.ascii_lowercase
    if use_numbers:
        characters += string.digits
    if use_symbols:
        characters += string.punctuation
    if not characters:
        return None

    remaining = length - len(password)

    for i in range(remaining):
        password.append(secrets.choice(characters))
    secrets.SystemRandom().shuffle(password)

    return "".join(password)

@app.route("/generate-password", methods=["POST"])
def generate_password_route():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Invalid request data"}), 400

if __name__ == "__main__":
    app.run(debug=True)