require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

async function testConnection() {
    console.log("Testing Gemini API Connection...");
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
        console.error("❌ No GEMINI_API_KEY found.");
        return;
    }

    const genAI = new GoogleGenerativeAI(key);
    const modelsToTry = ["gemini-1.5-flash", "gemini-pro", "gemini-1.0-pro", "gemini-1.5-pro-latest"];

    console.log(`Key found. Testing ${modelsToTry.length} models...\n`);

    for (const modelName of modelsToTry) {
        process.stdout.write(`Trying ${modelName}... `);
        try {
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("Hi");
            console.log(`✅ SUCCESS!`);
            console.log(`Response: ${result.response.text().trim()}\n`);
            console.log(`!!! USE THIS MODEL NAME: ${modelName} !!!`);
            return;
        } catch (error) {
            console.log(`❌ FAILED`);
            // console.log(`   ${error.message.split('trace')[0].substr(0, 100)}...`); 
        }
    }
    console.log("\n❌ All models failed.");
}

testConnection();
