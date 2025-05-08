const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

require('dotenv').config(); 



const { OpenAI } = require('openai'); // GPT-client
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, '../frontend')));

const fs = require('fs');
const prompt = fs.readFileSync(path.join(__dirname, 'prompt.txt'), 'utf-8');

// GPT-client
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });

app.use(cors());
app.use(bodyParser.json());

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
  
  
app.listen(port, () => {
    console.log(`🚀 Server is on http://localhost:${port}`);
  });
  