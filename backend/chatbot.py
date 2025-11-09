# chatbot.py
import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()
GEMINI_KEY = os.getenv("GEMINI_API_KEY")

genai.configure(api_key=GEMINI_KEY)
model = genai.GenerativeModel("gemini-2.0-flash")

def ask_question(notes: str, question: str) -> str:
    """
    Uses Gemini to answer a question based on provided notes.
    """
    prompt = f"""
    You are an AI tutor. Use the notes below to answer clearly and concisely.
    Notes:
    {notes}

    Question:
    {question}
    """

    try:
        response = model.generate_content(prompt)
        return response.text.strip() if response and response.text else "No answer found."
    except Exception as e:
        return f"Error: {e}"
