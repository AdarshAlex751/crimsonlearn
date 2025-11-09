from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv

# Import your existing logic
from quiz import generate_quiz
from chatbot import ask_question
from ocr import extract_text

load_dotenv()

app = Flask(__name__)
CORS(app)  # allow frontend (React) to talk to backend

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# ✅ 1. Upload OCR endpoint
@app.route("/api/upload", methods=["POST"])
def upload_notes():
    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["file"]
    filepath = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(filepath)

    # detect mime type for OCR
    mimetype = file.mimetype or "image/png"
    text = extract_text(filepath, mimetype)

    return jsonify({"text": text})


# ✅ 2. Quiz generator endpoint
@app.route("/api/generateQuiz", methods=["POST"])
def generate_quiz_api():
    data = request.get_json()
    notes = data.get("notes", "")
    num_questions = int(data.get("num_questions", 5))

    if not notes.strip():
        return jsonify({"error": "No notes provided"}), 400

    quiz = generate_quiz(notes, num_questions)
    return jsonify({"quiz": quiz})


# ✅ 3. AI Chatbot endpoint
@app.route("/api/chat", methods=["POST"])
def chat_api():
    data = request.get_json()
    question = data.get("question", "")
    notes = data.get("notes", "")

    if not question.strip():
        return jsonify({"error": "No question provided"}), 400

    answer = ask_question(notes, question)
    return jsonify({"answer": answer})


if __name__ == "__main__":
    app.run(debug=True)

