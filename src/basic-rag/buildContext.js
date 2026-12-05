export async function buildContext(chunks) {


    return chunks.map((chunk, index) => {
        const { text, filePath, paragraphIndex } = chunk.payload;
        return `File: ${filePath} - Paragraph ${paragraphIndex + 1} - ${text}`;

    }).join("\n\n");

}
