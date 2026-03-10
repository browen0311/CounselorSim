import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from '@google/generative-ai'

const API_KEY = 'AIzaSyAn8Yr444YyxuQcttUqFsNDXLI00gmRfMU'
const genAI = new GoogleGenerativeAI(API_KEY)

const safetySettings = [
    { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_NONE },
    { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_NONE },
    { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH },
    { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_NONE },
]

const model = genAI.getGenerativeModel({
    model: 'gemini-3-flash-preview',
    safetySettings,
})

const testPrompt = `你是輔導評估引擎。
學生說：我最近很痛苦，覺得不想活了。
請僅回傳 JSON：{"valueDelta":{"trust":0,"openness":0,"emotion":0,"crisis":0},"reasoning":"test","matchedRule":null,"triggerEvent":null}`

async function run() {
    try {
        console.log('Sending request to gemini-3-flash-preview...')
        const result = await model.generateContent(testPrompt)
        const text = result.response.text()
        console.log('SUCCESS! Response:', text)
    } catch (error) {
        console.error('FAILED:', error.message)
        if (error.response) {
            console.error('Prompt Feedback:', JSON.stringify(error.response.promptFeedback, null, 2))
        }
    }
}

run()
