import OpenAI from "openai";
import "dotenv/config";

const client = new OpenAI();

export async function generateResponse(question, context) {
    const response = await client.responses.create({
        model: "gpt-6-luna", // or your preferred model (e.g., gpt-6.2-astra)
        instructions: `You are a helpful AI assistant. Use the provided context to answer the question.
        If the context does not contain the answer, respond with 'I don't know.
        DO NOT EVER ANSWER WITHOUT CONTEXT. DO NOT MAKE UP ANSWERS.
        Write the Answers in English. If the answer is not in English, translate it to English.
        Always give information about the file and the paragraph where the answer lies.`,
        input: `Question: ${question} Context: ${context}`,
    });
    return response.output_text;
}


