import faiss
import numpy as np
from sentence_transformers import SentenceTransformer

model = SentenceTransformer(
    "all-MiniLM-L6-v2"
)

dimension = 384

index = faiss.IndexFlatL2(dimension)

document_store = []


def add_document(document_id, text):

    embedding = model.encode([text])

    index.add(
        np.array(embedding).astype("float32")
    )

    document_store.append(
        {
            "document_id": document_id,
            "text": text
        }
    )

    print("DOCUMENT STORE SIZE =", len(document_store))


def search_documents(query, top_k=3):

    print("DOCUMENT STORE SIZE =", len(document_store))

    if len(document_store) == 0:
        return []

    query_embedding = model.encode(
        [query]
    )

    distances, indices = index.search(
        np.array(query_embedding).astype(
            "float32"
        ),
        1
    )

    print("INDICES =", indices)

    results = []

    for idx in indices[0]:

        if idx >= 0 and idx < len(document_store):

            results.append(
                document_store[idx]
            )

    return results