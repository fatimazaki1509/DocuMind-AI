![React](https://img.shields.io/badge/React-18-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-green)
![Python](https://img.shields.io/badge/Python-3.10-yellow)
![FAISS](https://img.shields.io/badge/FAISS-VectorDB-orange)
![Vercel](https://img.shields.io/badge/Vercel-Deployed-black)
![Railway](https://img.shields.io/badge/Railway-Backend-purple)
# DocuMind AI

An AI-powered document intelligence platform that enables users to upload PDF documents and ask natural language questions using Semantic Search, Vector Embeddings, FAISS, and Large Language Models.

---

## Live Demo

### Frontend
https://docu-mind-ai-sandy.vercel.app

### Backend API
https://documind-ai-production-ffad.up.railway.app

### API Documentation
https://documind-ai-production-ffad.up.railway.app/docs

---

## Project Overview

DocuMind AI is an intelligent PDF Question-Answering system that allows users to interact with documents conversationally.

Instead of manually reading lengthy PDFs, users can upload a document and ask questions in plain English. The system retrieves the most relevant content using semantic similarity search and generates contextual answers using an LLM.

This project implements a Retrieval-Augmented Generation (RAG) pipeline using:

- PDF Processing
- Text Chunking
- Sentence Transformers
- FAISS Vector Search
- Semantic Retrieval
- Large Language Models

---

## Problem Statement

Reading large PDF documents and extracting useful information manually is time-consuming.

Traditional keyword search often fails to understand context and meaning.

DocuMind AI solves this problem by:

- Understanding document semantics
- Retrieving contextually relevant content
- Generating accurate answers
- Providing a conversational document experience

---

## Features

### PDF Upload & Processing

- Upload PDF documents
- Automatic text extraction
- Page counting
- Chunk generation

### Semantic Search

- Context-aware retrieval
- Embedding-based search
- FAISS vector indexing

### AI Question Answering

- Natural language querying
- Context-based answer generation
- Retrieval-Augmented Generation (RAG)

### Modern User Interface

- Responsive design
- Dark theme UI
- Real-time interactions
- Smooth user experience

### Cloud Deployment

- Frontend deployed on Vercel
- Backend deployed on Railway
- Public API access

---

## Tech Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- Lucide React Icons

### Backend

- FastAPI
- Python

### AI & NLP

- Sentence Transformers
- FAISS
- Groq LLM API

### PDF Processing

- PyMuPDF
- PDF Parsing Utilities

### Deployment

- Vercel
- Railway

### Version Control

- Git
- GitHub

---

## System Architecture

```text
                 +----------------+
                 |     User       |
                 +--------+-------+
                          |
                          v
                 +----------------+
                 | React Frontend |
                 |    (Vercel)    |
                 +--------+-------+
                          |
                          v
                 +----------------+
                 | FastAPI Backend|
                 |   (Railway)    |
                 +--------+-------+
                          |
          +---------------+---------------+
          |                               |
          v                               v
+-------------------+      +-----------------------+
| SentenceTransformer|      |      Groq LLM        |
|    Embeddings      |      |    Answer Generation |
+---------+----------+      +-----------+-----------+
          |                             ^
          v                             |
+-------------------+                   |
|  FAISS Vector DB  |-------------------+
+-------------------+
          ^
          |
+-------------------+
| Uploaded PDF File |
+-------------------+
```

---

## Workflow

```text
PDF Upload
    │
    ▼
Text Extraction
    │
    ▼
Chunk Creation
    │
    ▼
Embedding Generation
    │
    ▼
FAISS Index Creation
    │
    ▼
Question Asked
    │
    ▼
Question Embedding
    │
    ▼
Semantic Retrieval
    │
    ▼
Relevant Chunks
    │
    ▼
LLM Processing
    │
    ▼
Final Answer
```

---

## Project Structure

```text
DocuMind-AI
│
├── backend
│   ├── main.py
│   ├── embeddings.py
│   ├── retrieval.py
│   ├── ollama.py
│   ├── pdf_reader.py
│   ├── requirements.txt
│   └── uploads/
│
├── frontend
│   ├── src
│   ├── public
│   ├── package.json
│   └── vite.config.js
│
├── screenshots
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/fatimazaki150/DocuMind-AI.git

cd DocuMind-AI
```

---

## Backend Setup

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt
```

Run Backend

```bash
uvicorn main:app --reload
```

Backend URL

```text
http://127.0.0.1:8000
```

---

## Frontend Setup

```bash
cd frontend

npm install
```

Run Frontend

```bash
npm run dev
```

Frontend URL

```text
http://localhost:5173
```

---

## API Endpoints

### Upload PDF

```http
POST /upload
```

Uploads and processes a PDF document.

---

### Ask Question

```http
GET /ask?question=<query>
```

Returns AI-generated answers based on document content.

---

## Deployment

### Frontend Deployment

Platform:

- Vercel

Live URL:

```text
https://docu-mind-ai-sandy.vercel.app
```

---

### Backend Deployment

Platform:

- Railway

Live URL:

```text
https://documind-ai-production-ffad.up.railway.app
```

---

## Challenges Faced

During development, several real-world software engineering challenges were encountered:

### Frontend Challenges

- API integration issues
- State management
- Deployment configuration
- Production debugging

### Backend Challenges

- PDF processing optimization
- FAISS index handling
- Embedding generation
- File storage management

### Deployment Challenges

- Railway deployment
- Vercel deployment
- Environment variables
- CORS configuration
- Production debugging

These challenges provided valuable experience in building and deploying full-stack AI applications.

---

## Future Improvements

Planned enhancements include:

- Multi-PDF Support
- Authentication & Authorization
- User Accounts
- Chat History
- Source Citations
- PDF Summarization
- Export Answers
- Multi-language Support
- Cloud Database Integration
- Advanced RAG Pipeline

---

## Screenshots

### AI Answer Generation
![AI Answer](screenshots/documind-answer.png)

### Library Management
![Library](screenshots/documind-library.png)

### Query History
![History](screenshots/documind-history.png)

### Settings
![Settings](screenshots/documind-settings.png)

---

## Learning Outcomes

This project helped strengthen practical skills in:

- Full Stack Development
- FastAPI
- React.js
- API Integration
- Vector Databases
- Semantic Search
- Retrieval-Augmented Generation
- Deployment & DevOps
- Production Debugging
- Software Architecture

---

## Author

### FATIMA ZAKI

GitHub:
https://github.com/fatimazaki1509

LinkedIn:
https://www.linkedin.com/in/fatima-zaki/

---

## Acknowledgements

This project was built as part of my journey in Artificial Intelligence, Natural Language Processing, and Full Stack Development.

Special thanks to the open-source communities behind:

- FastAPI
- React
- Sentence Transformers
- FAISS
- Groq
- Railway
- Vercel

---

If you found this project useful, feel free to star the repository.
