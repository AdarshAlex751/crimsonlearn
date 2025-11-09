# quiz.py
import os
import json
import re
from dotenv import load_dotenv
from google import generativeai as genai

# Load .env
load_dotenv()
GEMINI_KEY = os.getenv("GEMINI_API_KEY")

genai.configure(api_key=GEMINI_KEY)
model = genai.GenerativeModel(model_name="gemini-2.0-flash")

def generate_quiz(text: str, num_questions: int = 5):
    """
    Generate multiple-choice quiz questions using Gemini API.
    Returns a list of dicts [{question, options, answer}, ...]
    """
    prompt = f"""Create {num_questions} multiple choice questions from the notes below. 
Return ONLY valid JSON in this format:
[
  {{"question": "...", "options": ["A","B","C","D"], "answer": "A"}}
]
Notes:
{text[:4000]}
"""
    try:
        result = model.generate_content(prompt)
        response_text = result.text.strip()

        # Strip code block formatting
        if response_text.startswith("```json"):
            response_text = response_text[len("```json"):].strip()
        if response_text.endswith("```"):
            response_text = response_text[:-3].strip()

        # Extract JSON array
        json_match = re.search(r'\[.*\]', response_text, re.DOTALL)
        if json_match:
            return json.loads(json_match.group(0))
        return []

    except Exception as e:
        print("Gemini error:", e)
        return []
