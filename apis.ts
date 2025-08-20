export const geminiApiEndpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.EXPO_PUBLIC_GEMINI_API_KEY}`;

export const getGeminiResponse = async (prompt: string) => {
    const response = await fetch(geminiApiEndpoint, {
        method: 'POST',
        body: JSON.stringify({
            contents: [{
                parts: [{ text: prompt }]
            }]
        }),
    });
    const data = await response.json();
    return data;
}