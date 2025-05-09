/*
  This file handles all UI interactions:
  - Sends input to the backend for analysis
  - Shows the result and adds it to history
  - Manages the custom category dropdown
  - Handles error messages
  - Handles auto-expanding textarea
*/

import { Search } from "./search.js";

// Page elements
const analyzeButton = document.getElementById('analyzeButton');
const buttonText = document.getElementById('analyzeButtonText');
const restartIcon = document.getElementById('restartIcon');
const toggle = document.getElementById('dropdown-toggle');
const menu = document.getElementById('dropdown-menu');
const productNameInput = document.getElementById('productName');
const productTypeInput = document.getElementById('productType');
const ingredientsInput = document.getElementById('ingredients');
const output = document.getElementById('output');


const Status = {
  NOT_STARTED: 'NOT_STARTED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED'
};

let currentStatus = Status.NOT_STARTED; //keeps track off current status

// Error messages
const productNameError = document.getElementById('productNameError');
const productTypeError = document.getElementById('productTypeError');
const ingredientsError = document.getElementById('ingredientsError');

// Clear error messages on input
document.getElementById('productName').addEventListener('input', () => {
  if (document.getElementById('productName').value.trim()) {
    productNameError.textContent = '';
    productNameError.classList.remove('visible');
  }
});

ingredientsInput.addEventListener('input', () => {
  if (ingredientsInput.value.trim()) {
    ingredientsError.textContent = '';
    ingredientsError.classList.remove('visible');
  }
});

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
  if (currentStatus==Status.COMPLETED) {
    resetForm();
    return;
  }

  currentStatus = Status.IN_PROGRESS;

  const productName = productNameInput.value.trim();
  const productType = productTypeInput.value;
  const ingredients = ingredientsInput.value.trim();

  let hasError = false;

  if (!productName) {
    productNameError.textContent = 'Please enter a product name';
    productNameError.classList.add('visible');
    hasError = true;
  }
  
  if (!productType) {
    productTypeError.textContent = 'Please select a product type';
    productTypeError.classList.add('visible');
    hasError = true;
  }
  
  if (!ingredients) {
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
    const response = await fetch('/analyze', {
      method: 'POST',
      headers: {'Content-Type': 'application/json' },
      body: JSON.stringify({ content: ingredients, category: productType })
    });

    const data = await response.json();

    console.log(data.analysis)
    const responseData = JSON.parse(data.analysis);
    const newSearch = new Search(productName, productType, ingredients, responseData);
    addToHistoryList(newSearch);
    
    output.innerHTML = newSearch.responseToHTML() || 'No response';

    currentStatus = Status.COMPLETED;
    analyzeButton.disabled = false;
    analyzeButton.classList.remove('analyzing');
    analyzeButton.classList.add('reset');
    buttonText.textContent = 'Analyze Another Product';
    restartIcon.style.display = 'inline-block';
    analyzeButton.classList.add('reset', 'float-pulse');

    resetIngredientsField();

    productNameInput.disabled = true;
    productTypeInput.disabled = true;
    ingredientsInput.disabled = true;
    toggle.style.pointerEvents = 'none';

    } catch (error) {
      // Show error message if something goes wrong
      console.error('Error:', error);                        
      output.textContent = 'Something went wrong. Please try again.'; 
      analyzeButton.disabled = false;
      analyzeButton.classList.remove('analyzing');
      analyzeButton.classList.add('reset');
      buttonText.textContent = 'Analyze Another Product';
      restartIcon.style.display = 'inline-block';
    }
});

// Reset form and button
function resetForm() {
  productNameInput.disabled = false;
  productTypeInput.disabled = false;
  ingredientsInput.disabled = false;
  toggle.style.pointerEvents = 'auto';

  productNameInput.value = '';
  productTypeInput.value = '';
  ingredientsInput.value = '';
  output.textContent = '';
  ingredientsInput.style.height = '80px';

  toggle.textContent = 'Select a category';
  toggle.style.color = '#9ca3af';

  currentStatus = Status.NOT_STARTED;

  analyzeButton.classList.remove('reset');
  buttonText.textContent = 'Analyze Ingredients';
  restartIcon.style.display = 'none';
  analyzeButton.classList.remove('reset', 'float-pulse');
  analyzeButton.disabled = false;
}

// Dropdown toggle and selection
toggle.addEventListener('click', () => {
  menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
});

menu.querySelectorAll('li').forEach((item) => {
  item.addEventListener('click', () => {
    const value = item.getAttribute('data-value');
    const label = item.querySelector('strong').textContent;
    productTypeInput.value = value;
    toggle.textContent = label;
    toggle.style.color = '#111827';
    menu.style.display = 'none';
  });
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.dropdown')) {
    menu.style.display = 'none';
  }
});

// Auto-grow the ingredients text field while typing
ingredientsInput.addEventListener('input', () => {
  ingredientsInput.style.height = 'auto';
  ingredientsInput.style.height = Math.min(ingredientsInput.scrollHeight) + 'px';
});

// Reset ingredients text field height
function resetIngredientsField() {
  ingredientsInput.style.height = '80px';
}

// Add result to history (Product name and rating is shown)
function addToHistoryList(search) {
  const list = document.getElementById("history");
  const newItem = document.createElement("button");
  newItem.className = "history-item";
  newItem.type = "button";
  newItem.onclick = () => handleClick(search);
  newItem.innerHTML = search.summaryToHTML();
  list.insertBefore(newItem, list.firstChild);
}

// Load previous result from history
function handleClick(search) {
  //User should not be able to check out history while analysis is in progress
  if(currentStatus == Status.IN_PROGRESS){ 
    return;
  }
  const hiddenInput = document.getElementById('productType');
  const dropdownToggle = document.getElementById('dropdown-toggle');
  const dropdownItems = document.querySelectorAll('#dropdown-menu li');

  hiddenInput.value = search.category;

  const selectedItem = [...dropdownItems].find(
    item => item.dataset.value === search.category
  );

  toggle.textContent = selectedItem.querySelector('strong').textContent;

  dropdownItems.forEach(li => li.classList.remove('active'));
  selectedItem.classList.add('active');

  if (ingredientsInput) ingredientsInput.value = search.ingredientList;
  if (productNameInput) productNameInput.value = search.productName;
  if (output) output.innerHTML = search.responseToHTML();

}


