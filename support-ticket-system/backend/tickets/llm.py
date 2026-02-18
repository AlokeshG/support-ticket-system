import os
import openai

openai.api_key = os.getenv("OPENAI_API_KEY")

PROMPT = """
You are a support classifier.

Return JSON only:
{
  "category": one of ["billing","technical","account","general"],
  "priority": one of ["low","medium","high","critical"]
}
"""

def classify_ticket(description):
    try:
        response = openai.ChatCompletion.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": PROMPT},
                {"role": "user", "content": description}
            ],
            temperature=0
        )

        content = response.choices[0].message["content"]
        return eval(content)  # In production use json.loads safely

    except Exception:
        return None