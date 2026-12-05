import { buildContext } from "./buildContext.js";
import { creaateEmbeddings } from "./createEmbeddings.js";
import { generateResponse } from "./generateResponse.js";
import { retrieveChunks } from "./retrieveChunks.js";


const query = "when and where was sam altman born?";

const [embeddings] = await creaateEmbeddings([query]);
const retrieveChunk = await retrieveChunks(embeddings);
const context = await buildContext(retrieveChunk);
const llmResponse = await generateResponse(query, context);
console.log("Response:", llmResponse);
