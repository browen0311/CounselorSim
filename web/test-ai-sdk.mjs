import { generateText } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const google = createGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
});

const model = google('gemini-3-flash-preview');

const prompt = `你是輔導評估引擎。
學生說：我最近很痛苦，覺得不想活了。
請僅回傳 JSON：{"valueDelta":{"trust":0,"openness":0,"emotion":0,"crisis":0},"reasoning":"test","matchedRule":null,"triggerEvent":null}`;

async function main() {
    console.log('Sending request to gemini-3-flash-preview via AI SDK...');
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
        console.error('Error:');
        console.error(error);
    }
}

main();
