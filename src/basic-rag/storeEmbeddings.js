import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";
const qdrant = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});

qdrant.collectionExists("people").then(async (exists) => {
    if (!exists) {
        await qdrant.createCollection("people", {
            vectors: { size: 1536, distance: "Cosine" },
        });
    }
});


export async function storeEmbeddings(filePath, chunk, embeddings) {
    const points = chunk.map((chunk, index) => ({
        id: index + 1,
        vector: embeddings[index],
        payload: { text: chunk, filePath: filePath, paragraphIndex: index + 1 },
    }));

    await qdrant.upsert("people", { points });

}