from pypdf import PdfReader
from docx import Document


def extract_text(file_path: str):

    try:

        if file_path.lower().endswith(".txt"):

            print("READING FILE:", file_path)

            with open(file_path, "rb") as file:
                content = file.read()

            text = content.decode(
                "utf-8",
                errors="ignore"
            )

            print("TEXT CONTENT:", text)

            return text

        elif file_path.lower().endswith(".pdf"):

            reader = PdfReader(file_path)

            text = ""

            for page in reader.pages:
                page_text = page.extract_text()

                if page_text:
                    text += page_text

            print("PDF CONTENT:", text)

            return text

        elif file_path.lower().endswith(".docx"):

            doc = Document(file_path)

            text = ""

            for para in doc.paragraphs:
                text += para.text + "\n"

            print("DOCX CONTENT:", text)

            return text

        return ""

    except Exception as e:

        print("EXTRACT ERROR:", str(e))

        return ""