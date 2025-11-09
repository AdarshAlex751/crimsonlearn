# ocr.py
import pytesseract
from PIL import Image
import io

# (Optional: set this only if Tesseract isn’t in PATH)
# pytesseract.pytesseract.tesseract_cmd = r"C:\Program Files\Tesseract-OCR\tesseract.exe"

def extract_text(image_path, mimetype=None):
    from PIL import Image
    import pytesseract

    pytesseract.pytesseract.tesseract_cmd = r"C:\Program Files\Tesseract-OCR\tesseract.exe"

    image = Image.open(image_path)
    text = pytesseract.image_to_string(image)
    return text
