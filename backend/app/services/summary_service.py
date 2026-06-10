from app.services.gemini_service import model


def generate_summary(content):

    try:

        prompt = f"""
        Summarize the following document
        in 5 to 6 lines.

        Document:
        {content}
        """

        response = model.generate_content(
            prompt
        )

        return response.text

    except Exception:

        return (
            content[:300] + "..."
        )