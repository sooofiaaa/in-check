// Handles user input, sends it to GPT through the backend, and displays the response in the user interface

import { HistoryManager } from "./HistoryManager.js";
import { ResponseAnalyser } from "./responseAnalyzer.js";

const history = new HistoryManager();

document.getElementById('send').addEventListener('click', async () => {
    const content = document.getElementById('input').value;
    const productName = document.getElementById('productName').value;
    const category = document.getElementById('val').value;
    const output = document.getElementById('output');
    

     // Show loading message while waiting for the response
    output.textContent = 'Analyzing...'; 

    try {
        // Send input to backend
        const response = await fetch('/analyze', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ content, category })

        });


    
    // Get response and show it
    const data = await response.json();   

    const analyzedResponse = new ResponseAnalyser(data.analysis);
    history.addProduct(productName, analyzedResponse.getRating());
    console.log(history.getHistory())

    output.textContent = data.analysis || 'No response';
    
    } catch (error) {
    // Show error message if something goes wrong
        console.error('Error:', error);                        
        output.textContent = 'Something went wrong. Please try again.'; 
  }
});
    

