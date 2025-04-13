const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => {
    res.send('In-check server is up and running');
});

app.post('/analyze', (req, res) => {
    const { content } = req.body;
    console.log('Received content:', content);

    //GPT will be called here later on 
    res.json({ message: "Analyzing product's content" });
});
  
app.listen(port, () => {
    console.log(`🚀 Server is on http://localhost:${port}`);
  });
  