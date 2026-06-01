def retrieve_chunks(query_vector, index, chunks, k=8):

    distances, indices = index.search(query_vector, k)

    valid_indices = []

    for i in indices[0]:

        if 0 <= i < len(chunks):
            valid_indices.append(i)

    retrieved_chunks = [chunks[i] for i in valid_indices]

    return retrieved_chunks