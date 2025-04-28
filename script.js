// Handles user input, sends it to GPT through the backend, and displays the response in the user interface

const ingredientsField = document.getElementById('ingredients');

// Auto-grow the Ingredients textarea while typing
ingredientsField.addEventListener('input', () => {
    ingredientsField.style.height = 'auto';
    ingredientsField.style.height = Math.min(ingredientsField.scrollHeight) + 'px';
});

// Function to reset Ingredients textarea height
function resetIngredientsField() {
    ingredientsField.style.height = '80px';
}

document.getElementById('analyzeButton').addEventListener('click', async () => {
    const content = document.getElementById('ingredients').value;
    const productName = document.getElementById('productName').value;
    const category = document.getElementById('productType').value;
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
    output.textContent = data.analysis || 'No response';

    resetIngredientsField();
    
    } catch (error) {
    // Show error message if something goes wrong
        console.error('Error:', error);                        
        output.textContent = 'Something went wrong. Please try again.'; 
  }
});
    

