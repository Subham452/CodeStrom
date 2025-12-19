require('dotenv').config();

const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');
const routes = require("./routes/serverRouter.js");

const app = express();
app.use(cors()); // This allows your React app to talk to this server
app.use(express.json());
app.use('/api', routes);

const openai = new OpenAI({
  apiKey: process.env.API_KEY,
  baseURL: "https://integrate.api.nvidia.com/v1",
});



app.listen(5000, () => console.log('Server running on port 5000'));