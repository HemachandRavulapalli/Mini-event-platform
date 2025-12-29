require('dotenv').config();

async function testRawConnection() {
    console.log("Testing RAW REST API Connection (fetch)...");
    const key = process.env.GEMINI_API_KEY;
    const model = "gemini-1.5-flash";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{ parts: [{ text: "Hello" }] }]
            })
        });

        const data = await response.json();

        if (!response.ok) {
            console.log("❌ RAW REST FAILED");
            console.log("Status:", response.status);
            console.log("Error:", JSON.stringify(data.error, null, 2));
        } else {
            console.log("✅ RAW REST SUCCESS!");
            console.log("Response:", data.candidates[0].content.parts[0].text);
        }

    } catch (error) {
        console.log("❌ RAW REST EXCEPTION");
        console.log("Message:", error.message);
    }
}

testRawConnection();
