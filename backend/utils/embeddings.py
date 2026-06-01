import faiss
import numpy as np
from sentence_transformers import SentenceTransformer


# model = SentenceTransformer("all-MiniLM-L6-v2")
model = None

def get_model():
    global model

    if model is None:
        model = SentenceTransformer("all-MiniLM-L6-v2")

    return model



def chunk_text(text, chunk_size=700, overlap=150):
    chunks = []

    start = 0

    while start < len(text):
        end = start + chunk_size

        chunk = text[start:end]

        chunks.append(chunk)

        start += chunk_size - overlap

    return chunks



def create_embeddings(chunks):
    embeddings = get_model().encode(chunks).astype("float32")
    return embeddings


def create_faiss_index(embeddings):
    dimension = embeddings.shape[1]

    index = faiss.IndexFlatL2(dimension)

    index.add(embeddings)

    return index


def save_faiss_index(index):
    faiss.write_index(index, "faiss_index/index.bin")


def load_faiss_index():
    return faiss.read_index("faiss_index/index.bin")


def query_embeddings(question):
    return get_model().encode([question]).astype("float32")