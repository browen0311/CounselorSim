import { generateText } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const google = createGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
});

// Use the same model as in evaluate/route.ts
const model = google('gemini-3-flash-preview');

const prompt = fs.readFileSync('C:/AITEST/CounselorSim/last_prompt.txt', 'utf8');

async function main() {
    console.log('Sending REAL prompt to gemini-3-flash-preview...');
    console.log('Prompt length:', prompt.length);

    try {
        const { text } = await generateText({
            model,
            prompt,
            providerOptions: {
                google: {
                    safetySettings: [
                        { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
                        { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
                        { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
                        { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
                    ],
                },
            },
        });

        console.log('Response text:');
        console.log(text);
    } catch (error) {
        console.error('--- Error Detail ---');
        console.error('Name:', error.name);
        console.error('Message:', error.message);
        if (error.statusCode) console.error('Status Code:', error.statusCode);
        if (error.responseBody) console.error('Response Body:', error.responseBody);
        console.error('Full Error:', JSON.stringify(error, null, 2));
    }
}

main();
