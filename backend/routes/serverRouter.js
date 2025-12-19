
const express = require('express');
const askToAi = require('../controller/askToAi.js');

const app = express();

const router = express.Router();

// router.post('/chat', async (req, res) => {
//   try {
//     const { prompt } = req.body;
//     const completion = await openai.chat.completions.create({
//       model: "deepseek-ai/deepseek-v3",
//       messages: [{ role: "user", content: prompt }],
//     });
//     res.json({ text: completion.choices[0].message.content });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

router.post('/ask', askToAi);

module.exports = router