from csv import reader
import os
from dotenv import load_dotenv
load_dotenv()
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import shutil


from utils.pdf_reader import extract_text_from_pdf

from utils.embeddings import (
    chunk_text,
    create_embeddings,
    create_faiss_index,
    save_faiss_index,
    load_faiss_index,
    query_embeddings
)

from utils.retrieval import retrieve_chunks

from utils.ollama import generate_answer


app = FastAPI()


# =========================
# CORS
# =========================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://documind-ai-production-ffad.up.railway.app",
        "https://docu-mind-ai-sandy.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================
# GLOBAL STORAGE
# =========================

stored_chunks = []


# =========================
# HOME
# =========================

@app.get("/")
def home():
    return {"message": "DocuMind AI Backend Running"}


# =========================
# UPLOAD PDF
# =========================

@app.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):

    os.makedirs("uploads", exist_ok=True)

    file_path = f"uploads/{file.filename}"

    with open(file_path, "wb") as f:
        f.write(await file.read())

    # read pdf
    text, total_pages = extract_text_from_pdf(file_path)

    # chunking
    chunks = chunk_text(text)

    # embeddings
    embeddings = create_embeddings(chunks)

    # faiss
    index = create_faiss_index(embeddings)

    # save globally
    app.state.chunks = chunks
    app.state.index = index
    app.state.total_pages = total_pages

    return {
        "message": "PDF uploaded and processed successfully!",
        "chunks": len(chunks),
        "pdf_name": file.filename,
        "pages": total_pages
    }

# =========================
# ASK QUESTION
# =========================

@app.get("/ask")
def ask_question(question: str):
    global stored_chunks

    

    question_embedding = query_embeddings(question)

    retrieved_chunks = retrieve_chunks(
        query_vector=question_embedding,
        index=app.state.index,
        chunks=app.state.chunks
    )

    context = "\n\n".join(retrieved_chunks)

    answer = generate_answer(question, context)

    formatted_chunks = []

    for chunk in retrieved_chunks:
      cleaned = chunk[:250] + "..."
      formatted_chunks.append(cleaned)

    return {
    "question": question,
    "answer": answer,
    "chunks_used": formatted_chunks
}