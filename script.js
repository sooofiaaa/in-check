/*
  This file handles all UI interactions:
  - Sends ingredient data and selected category to the backend for analysis
  - Displays the analysis result
  - Manages the custom category dropdown
  - Grows/shrinks the textarea
*/

import { Search } from "./search.js";

const ingredientsField = document.getElementById('ingredients');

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
    const newSearch = new Search(productName, category, content, responseData)
    addToHistoryList(newSearch);
    
    output.innerHTML = newSearch.responseToHTML() || 'No response';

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
