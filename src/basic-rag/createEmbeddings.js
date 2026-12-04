import OpenAI from "openai";
import "dotenv/config";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function creaateEmbeddings(chunks) {

    const response = await openai.embeddings.create({
        model: "text-embedding-3-small",
        input: chunks,
        dimensions: 1536,
        encoding_format: "float",
    });


    return response.data.map((item) => item.embedding);

}