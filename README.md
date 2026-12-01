# Basic RAG Project

## 1. Basic RAG Workflow

- Create a knowledge base using `.txt` files.
- Load the documents.
- Split documents into smaller chunks.
- Generate embeddings for the chunks.
- Store embeddings in a Vector Database.
- Create a user query.
- Generate embeddings for the query.
- Retrieve relevant chunks from the Vector Database.
- Pass the retrieved chunks and query to the LLM.
- Generate the final response.

## 2. Qdrant Demo

### 2.1 Setup Qdrant Cloud
1. Create a Qdrant account.
2. Create a cluster.
3. Obtain the API Key and Cluster URL.

### 2.2 Project Setup
1. Create an empty repository.
2. Initialize the Node.js project using `npm init`.
3. Create a `.env` file.
4. Add `QDRANT_API_KEY` and `QDRANT_HOST` to the `.env` file.
5. Initialize Git using `git init`.
6. Create a `.gitignore` file.

### 2.3 Install Dependencies
1. Install Qdrant client:
   `npm install @qdrant/js-client-rest`
2. Install Node.js types:
   `npm install -D @types/node`
3. Configure Node.js types in `tsconfig.json`.
4. Install dotenv:
   `npm install dotenv`
5. Import dotenv configuration in `indexing.ts`:
   `import "dotenv/config";`

### 2.4 Qdrant Integration
1. Connect to Qdrant Cloud.
2. Create a collection named `items`.
3. Build a points array from the source data.
4. Upsert the points into the collection.
5. Run the indexing code.
6. Verify that the collection is successfully updated in Qdrant Cloud.
