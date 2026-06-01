
from multiprocessing import context
import os
from xml.parsers.expat import model
import requests
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

USE_GROQ = os.getenv("USE_GROQ", "false").lower() == "true"

GROQ_API_KEY = os.getenv("GROQ_API_KEY")

# ================= OLLAMA =================

def ask_ollama(prompt):

    response = requests.post(
        "http://localhost:11434/api/generate",
        json={
            "model": "llama3-8b-8192",
            "prompt": prompt,
            "stream": False,
        },
    )

    result = response.json()

    return result["response"]


# ================= GROQ =================

client = Groq(api_key=GROQ_API_KEY)

def ask_groq(question, context):

    completion = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
       messages=[
    {
        "role": "system",
        "content": """
You are DocuMind AI.

You are a resume and document analysis assistant.

Answer ONLY from the provided context.

Rules:
- Never make up information
- Keep answers short and relevant
- Use bullet points whenever possible
- If user asks for skills, return bullet points
- If user asks for projects, return:
  - Project Name
  - Short Description
  - Technologies Used
- If information is not present, say:
  'Information not found in the document.'
- Do NOT behave like general ChatGPT
"""
    },

    {
        "role": "user",
        "content": f"""
Context:
{context}

Question:
{question}
"""
    }
],
        temperature=0.3,
    )

    return completion.choices[0].message.content


# ================= MAIN FUNCTION =================

def generate_answer(question, context):

    if USE_GROQ:
        return ask_groq(question, context)

    return ask_ollama(question, context)
# import requests


# def ask_ollama(question, context):

#     prompt = f"""
# You are an intelligent AI assistant for document question answering. 
# Your job is to answer ONLY from the provided context. 
# IMPORTANT RULES: 
# 1. Give clean and structured answers.
#  2. Use bullet points whenever listing: - skills - projects - technologies - achievements 
#  3. If projects are asked: - include project name - include 1-2 line description - include technologies if available 
#  4. If skills are asked: - group them category-wise - use bullet points 
#  5. Keep answers professional and readable. 
#  6. Do NOT repeat irrelevant text. 
#  7. If answer is not found, say: "The information was not found in the document.
#  Example if uploaded a machine learning large pdf and user asked: what is machine learning? Then Provide a concise and clear answer about machine learning based on the context from the pdf.
#  If asked about a specific project in the pdf, give a structured answer about the project based on the context."

#  RULES:
# - Give clean formatted answers.
# - Use bullet points whenever possible.
# - If projects are asked:
#   - list ALL projects
#   - give short descriptions
#   - mention technologies if available
# - If skills are asked:
#   - give bullet points
#   - categorize if possible
# - Do NOT hallucinate.
# - Do NOT make up information.
# - Keep answers concise but informative.


# Context:
# {context}

# Question:
# {question}

# Answer:
# """

#     response = requests.post(
#         "http://localhost:11434/api/generate",
#         json={
#             "model": "phi",
#             "prompt": prompt,
#             "stream": False,
#             "options": {
#                 "temperature": 0.2,
#                 "top_p": 0.7,
#                 "num_predict": 120
#             }
#         }
#     )

#     result = response.json()

#     return result["response"].strip()
