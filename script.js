/*
  This file handles all UI interactions:
  - Sends ingredient data and selected category to the backend for analysis
  - Displays the analysis result
  - Manages the custom category dropdown
  - Grows/shrinks the textarea
*/

import { HistoryManager } from "./historyManager.js";
import { ResponseFormatter } from "./responseFormatter.js";

const history = new HistoryManager();
const ingredientsField = document.getElementById('ingredients');
const analyzeButton = document.getElementById('analyzeButton');
const buttonText = document.getElementById('analyzeButtonText');
const restartIcon = document.getElementById('restartIcon');
const toggle = document.getElementById('dropdown-toggle');
const menu = document.getElementById('dropdown-menu');
const hiddenInput = document.getElementById('productType');

let analysisCompleted = false;

// References to error message containers
const productNameError = document.getElementById('productNameError');
const productTypeError = document.getElementById('productTypeError');
const ingredientsError = document.getElementById('ingredientsError');

// Remove product name error as soon as user types
document.getElementById('productName').addEventListener('input', () => {
  if (document.getElementById('productName').value.trim()) {
    productNameError.textContent = '';
    productNameError.classList.remove('visible');
  }
});

// Remove ingredients error as soon as user types
ingredientsField.addEventListener('input', () => {
  if (ingredientsField.value.trim()) {
    ingredientsError.textContent = '';
    ingredientsError.classList.remove('visible');
  }
});

// Remove category error when a category is selected
menu.querySelectorAll('li').forEach((item) => {
  item.addEventListener('click', () => {
    productTypeError.textContent = '';
    productTypeError.classList.remove('visible');
  });
});

// Clear all error messages
function clearErrors() {
  productNameError.textContent = '';
  productTypeError.textContent = '';
  ingredientsError.textContent = '';
}

// Handle analyze button click
analyzeButton.addEventListener('click', async () => {
  if (analysisCompleted) {
    resetForm();
    return;
  }

  const content = ingredientsField.value.trim();
  const productName = document.getElementById('productName').value.trim();
  const category = document.getElementById('productType').value;
  const output = document.getElementById('output');

  let hasError = false;

  if (!productName) {
    productNameError.textContent = 'Please enter a product name';
    productNameError.classList.add('visible');
    hasError = true;
  }
  
  if (!category) {
    productTypeError.textContent = 'Please select a product type';
    productTypeError.classList.add('visible');
    hasError = true;
  }
  
  if (!content) {
    ingredientsError.textContent = 'Please enter the ingredients list';
    ingredientsError.classList.add('visible');
    hasError = true;
  }
  
  if (hasError) return;
    
  // Show loading message while waiting for the response
  analyzeButton.disabled = true;
  analyzeButton.classList.add('analyzing');
  buttonText.textContent = 'Analyzing Ingredients...';
  restartIcon.style.display = 'none';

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

    analysisCompleted = true;
    analyzeButton.disabled = false;
    analyzeButton.classList.remove('analyzing');
    analyzeButton.classList.add('reset');
    buttonText.textContent = 'Analyze Another Product';
    restartIcon.style.display = 'inline-block';

    resetIngredientsField();
    
    } catch (error) {
      // Show error message if something goes wrong
      console.error('Error:', error);                        
      output.textContent = 'Something went wrong. Please try again.'; 
    } finally {
      // Reset button
      analyzeButton.disabled = false;
      analyzeButton.classList.remove('analyzing');
      buttonText.textContent = 'Analyze Ingredients';
      restartIcon.style.display = 'none';
    }
});

function resetForm() {
  document.getElementById('productName').value = '';
  document.getElementById('productType').value = '';
  ingredientsField.value = '';
  document.getElementById('output').textContent = '';
  ingredientsField.style.height = '80px';

  if (toggle) {
    toggle.textContent = 'Select a category';
    toggle.style.color = '#9ca3af';
  }

  analysisCompleted = false;
  analyzeButton.classList.remove('reset');
  buttonText.textContent = 'Analyze Ingredients';
  restartIcon.style.display = 'none';
  analyzeButton.disabled = false;
}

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