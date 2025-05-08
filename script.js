/*
  This file handles all UI interactions:
  - Sends ingredient data and selected category to the backend for analysis
  - Displays the analysis result
  - Manages the custom category dropdown
  - Grows/shrinks the textarea
*/
import { Search } from "./search.js";

const ingredientsField = document.getElementById('ingredients');

const analyzeButton = document.getElementById('analyzeButton');
const buttonText = document.getElementById('analyzeButtonText');
const restartIcon = document.getElementById('restartIcon');
const toggle = document.getElementById('dropdown-toggle');
const menu = document.getElementById('dropdown-menu');
const hiddenInput = document.getElementById('productType');



const Status = {
  NOT_STARTED: 'NOT_STARTED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED'
};


let currentStatus = Status.NOT_STARTED;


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
  if (currentStatus==Status.COMPLETED) {
    resetForm();
    return;
  }

  currentStatus = Status.IN_PROGRESS;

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
    const newSearch = new Search(productName, category, content, responseData)
    addToHistoryList(newSearch);
    
    output.innerHTML = newSearch.responseToHTML() || 'No response';



    resetIngredientsField();
    
    } catch (error) {
      // Show error message if something goes wrong
      console.error('Error:', error);                        
      output.textContent = 'Something went wrong. Please try again.'; 
    } finally {
      // Reset button
      currentStatus = Status.COMPLETED;
      analyzeButton.disabled = false;
      analyzeButton.classList.remove('analyzing');
      analyzeButton.classList.add('reset');
      buttonText.textContent = 'Analyze Another Product';
      restartIcon.style.display = 'inline-block';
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

  currentStatus = Status.NOT_STARTED;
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

function addToHistoryList(search) {
  const list = document.getElementById("history");
  const newItem = document.createElement("button");
  newItem.className = "history-item";
  newItem.type = "button";

  newItem.onclick = () => handleClick(search);


  newItem.innerHTML = search.summaryToHTML();

  list.insertBefore(newItem, list.firstChild);
}

function handleClick(search) {
  if(currentStatus == Status.IN_PROGRESS){ 
    return;}
  else{
  const hiddenInput = document.getElementById('productType');
  const dropdownToggle = document.getElementById('dropdown-toggle');
  const dropdownItems = document.querySelectorAll('#dropdown-menu li');

  hiddenInput.value = search.category;

  const selectedItem = [...dropdownItems].find(
    item => item.dataset.value === search.category
  );

  dropdownToggle.textContent = selectedItem.querySelector('strong').textContent;

  dropdownItems.forEach(li => li.classList.remove('active'));
  selectedItem.classList.add('active');

  const ingredientsInput = document.getElementById('ingredients');
  const productNameInput = document.getElementById('productName');
  const output = document.getElementById('output');

  if (ingredientsInput) ingredientsInput.value = search.input;
  if (productNameInput) productNameInput.value = search.productName;
  if (output) output.innerHTML = search.responseToHTML();
  
  }
}

