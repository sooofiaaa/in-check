/*
  This file handles all UI interactions:
  - Sends ingredient data and selected category to the backend for analysis
  - Displays the analysis result
  - Manages the custom category dropdown
  - Grows/shrinks the textarea
*/
import { HistoryManager } from "./historyManager.js";
import { ResponseFormatter } from "./responseFormatter.js";

const ingredientsField = document.getElementById('ingredients');
const history = new HistoryManager();

// Handle Analyze button click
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

    // Get analysis result and show it
    const data = await response.json();

    console.log(data.analysis)
    const responseData = JSON.parse(data.analysis);

    const formattedData= new ResponseFormatter(responseData);
  
    //const analyzedResponse = new ResponseAnalyser(data.analysis);
   history.addProduct(productName, responseData.getRating());
    //console.log(history.getHistory())
    //addToHistoryList();
    
    output.innerHTML = formattedData.toHTML();
    //output.textContent = data.analysis || 'No response';

    resetIngredientsField();
    
    } catch (error) {
    // Show error message if something goes wrong
        console.error('Error:', error);                        
        output.textContent = 'Something went wrong. Please try again.'; 
  }
});

// Dropdown toggle element and menu
const toggle = document.getElementById('dropdown-toggle');
const menu = document.getElementById('dropdown-menu');
const hiddenInput = document.getElementById('productType');

// Toggle dropdown visibility
toggle.addEventListener('click', () => {
  menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
});

// Handle category selection
menu.querySelectorAll('li').forEach((item) => {
  item.addEventListener('click', () => {
    const value = item.getAttribute('data-value');
    const label = item.querySelector('strong').textContent;

    hiddenInput.value = value;
    toggle.textContent = label;
    toggle.style.color = '#111827';
    menu.style.display = 'none';
  });
});

// Hide dropdown when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.dropdown')) {
    menu.style.display = 'none';
  }
});

// Auto-grow the ingredients text field while typing
ingredientsField.addEventListener('input', () => {
  ingredientsField.style.height = 'auto';
  ingredientsField.style.height = Math.min(ingredientsField.scrollHeight) + 'px';
});

// Reset ingredients text field height
function resetIngredientsField() {
  ingredientsField.style.height = '80px';
}

function addToHistoryList() {
  const list = document.getElementById("history");
  const newItem = document.createElement("div");
  newItem.className = "history-item";

  const name = history.getLatestProductName();
  const rating = history.getLatestProductRating();

  newItem.innerHTML = `<strong>${name}</strong><br>Toxicity: ${rating.toxicity} Allergenic: ${rating.allergens} Acne causing: ${rating.acneCausing}`;

  list.insertBefore(newItem, list.firstChild);
}
