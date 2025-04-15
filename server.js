const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config(); 

const { OpenAI } = require('openai'); // GPT-client


const app = express();
const port = process.env.PORT || 3000;

// GPT-client
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });

app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => {
    res.send('In-check server is up and running');
});

app.post('/analyze', async (req, res) => {
    const { content } = req.body;

    if (!content) {
        return res.status(400).json({ error: 'no ingredient list received' });
    }

    try {
        const completion = await openai.chat.completions.create({
        model: 'gpt-4', 
        messages: [
            { role: 'system', content: 'you are an expert on ingredients in cosmetic products, and what fits what types of skin and what is toxic or allergenic.' },
            { role: 'user', content: `Analyze following content:\n${content}` }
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
  