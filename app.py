from flask import Flask, render_template, request, jsonify
import secrets
import string
from pathlib import Path

WORDLIST_PATH = Path(__file__).parent / "wordlist.txt"

with open(WORDLIST_PATH, "r", encoding="utf-8") as file:
    WORD_LIST = [
        line.split()[1]
        for line in file
        if line.strip()
    ]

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

def generate_passphrase(word_count):
    if type(word_count) is not int or not 3 <= word_count <= 6:
        return None

    words = [
        secrets.choice(WORD_LIST)
        for _ in range(word_count)
    ]

    return "-".join(words)

@app.route("/generate-password", methods=["POST"])
def generate_password_route():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Invalid request data"}), 400

    required_fields = {"length", "uppercase", "lowercase", "numbers", "symbols"}

    if not required_fields.issubset(data):
        return jsonify({"error": "Missing required fields"}), 400

    length = data["length"]
    use_uppercase = data["uppercase"]
    use_lowercase = data["lowercase"]
    use_numbers = data["numbers"]
    use_symbols = data["symbols"]

    if type(length) is not int or not 8 <= length <= 64:
        return jsonify({"error": "Password length must be between 8 and 64"}), 400

    if any(type(value) is not bool for value in (
    use_uppercase,
    use_lowercase,
    use_numbers,
    use_symbols
)):
        return jsonify({"error": "Invalid character selection"}), 400

    if not any((use_uppercase, use_lowercase, use_numbers, use_symbols)):
        return jsonify({"error": "Select at least one character type"}), 400

    password = generate_password(
        length,
        use_uppercase,
        use_lowercase,
        use_numbers,
        use_symbols
    )

    if password is None:
        return jsonify({"error": "Password generation failed"}), 400
    
    return jsonify({"password": password})

@app.route("/generate-passphrase", methods=["POST"])
def generate_passphrase_route():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid request data"}), 400

    word_count = data.get("word_count")

    if type(word_count) is not int or not 3 <= word_count <= 6:
        return jsonify({"error": "Word count must be between 3 and 6"}), 400

    passphrase = generate_passphrase(word_count)

    if passphrase is None:
        return jsonify({"error": "Passphrase generation failed"}), 400

    return jsonify({"passphrase": passphrase})

if __name__ == "__main__":
    app.run(debug=True)