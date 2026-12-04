
import { loadDocument } from "./loadDocument.js";
import { chunkDocument } from "./chunkDocument.js";
import { creaateEmbeddings } from "./createEmbeddings.js";
import { storeEmbeddings } from "./storeEmbeddings.js";


const filePath = "./src/docs/sam.txt";
const data = await loadDocument(filePath)
const chunk = chunkDocument(data)
const embeddings = await creaateEmbeddings(chunk);

console.log("Embeddings:", embeddings);

await storeEmbeddings(filePath, chunk, embeddings)


