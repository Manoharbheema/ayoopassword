from flask import Flask, render_template, request, jsonify
import string
import random

app = Flask(__name__)

def generate_password(length, use_letters=True, use_digits=True, use_symbols=True):
    characters = ""
    if use_letters:
        characters += string.ascii_letters
    if use_digits:
        characters += string.digits
    if use_symbols:
        characters += string.punctuation

    if not characters:
        return "Error: No character set selected!"

    password = ''.join(random.choice(characters) for _ in range(length))
    return password

@app.route('/', methods=['GET', 'POST'])
def index():
    password = None
    error = None
    if request.method == 'POST':
        try:
            length = int(request.form.get('length', 0))
            if length <= 0:
                error = "Password length must be a positive integer."
            else:
                use_letters = request.form.get('use_letters') is not None
                use_digits = request.form.get('use_digits') is not None
                use_symbols = request.form.get('use_symbols') is not None

                password = generate_password(length, use_letters, use_digits, use_symbols)
                if password.startswith("Error:"):
                    error = password
                    password = None
        except ValueError:
            error = "Invalid input for password length."

        if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
            return jsonify({'password': password, 'error': error})

    return render_template('index.html', password=password, error=error)

if __name__ == '__main__':
    app.run(debug=True)
