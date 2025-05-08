/*
  This file sets up the backend server and handles GPT-based analysis:
  - Loads and shows the frontend
  - Reads the custom prompt from prompt.txt
  - Sends user input to GPT and returns the response
*/

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

require('dotenv').config(); 

const { OpenAI } = require('openai'); // GPT-client
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// Show the frontend in browser
app.use(express.static(path.join(__dirname, '../frontend')));

const fs = require('fs');

// Load prompt from prompt.txt
const prompt = fs.readFileSync(path.join(__dirname, 'prompt.txt'), 'utf-8');

// Initialize OpenAI client with API key from .env
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

app.use(cors());
app.use(bodyParser.json());

/*
  Handle incoming input:
  - Expects content (ingredient list) and category (product type)
  - Sends formatted prompt to GPT
  - Returns the analysis as JSON
*/
app.post('/analyze', async (req, res) => {
    const { content, category } = req.body;
    console.log("req.body:", req.body);

    if (!content) {
        return res.status(400).json({ error: 'no ingredient list received' });
    }

    try {
        const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo', 
        messages: [
            { role: 'system', content: prompt },
            { role: 'user', content: `Analyze this ${category} with this content:\n${content}` }
        ]
        });

        const answer = completion.choices[0].message.content;
        res.json({ analysis: answer });

    } catch (error) {
        console.error('error when calling GPT', error);
        res.status(500).json({ error: "content couldn't be analyzed"});
    }
});
  
// Start the server
app.listen(port, () => {
    console.log(`🚀 Server is on http://localhost:${port}`);
});
  