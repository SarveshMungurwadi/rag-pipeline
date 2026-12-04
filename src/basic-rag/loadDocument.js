
import { readFile } from "node:fs/promises";
async function loadDocument(filePath) {
    return await readFile(filePath, "utf-8");

}


export { loadDocument };