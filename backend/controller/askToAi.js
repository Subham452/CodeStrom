
const OpenAI = require('openai');

const openai = new OpenAI({
    apiKey: process.env.API_KEY,
    baseURL: "https://integrate.api.nvidia.com/v1",
});

const languate = 'english';
const systemLang='english';
const userLang='';

const askToAi = async (req, res) => {
    try {
        const { prompt } = req.body;
        const completion = await openai.chat.completions.create({
            model: "deepseek-ai/deepseek-v3.2",
            // messages: [{ "role": "user", "content": "know" }],
            messages: [
                // Add this system instruction
                { 
                    role: "system", 
                    content:   `You are a helpful assistant. Always respond in English, you tasks are simple first detect the language then translate to ${languate} ` 
                },
                { 
                    role: "user", 
                    content: prompt
                }
            ],
            temperature: 1,
            top_p: 0.95,
            max_tokens: 8192,

            stream: false
        })

        const result = completion.choices[0].message.content;
        console.log(result);
        res.status(200).json(
            { text: completion.choices[0].message.content || "-_-" }
        );
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports = askToAi