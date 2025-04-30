const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config(); 

const { OpenAI } = require('openai'); // GPT-client
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname)));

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
            { role: 'system', content: 'you are an expert on ingredients in cosmetic products, and what fits what types of skin and what is toxic or allergenic. Your answers should be short and concise but with a list of all ingredients and the necessary information about each ingredient. conclude each analysis with an overall rating of the product on a scale from 1-5 (1 is low and 5 is high) in these categories : toxicity, how acne prone it is and how allergenic it is, the ratings should be written in the format "Toxicity: X/5", "Acne causing: X/5" and "Allergenic: X/5"' },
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
  