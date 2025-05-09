/*
  This file defines the Search class:
  - Represents a single product analysis (input + GPT result)
  - Formats the result as HTML for display in the interface
*/

export class Search{

  /**Each search will have a:
  - productName (written by user) 
  - category (type of product chosen by user)
  - ingredientList (ingredient list submitted by user) 
  - data (response given by GPT)
  */
constructor(productName, category, ingredientList, data){
    this.productName = productName;
    this.category = category;
    this.ingredientList = ingredientList;
    this.data = data;
}

// Converts product summary data into an HTML-formatted string.
// Includes the product name and ratings for toxicity, acne, and allergenicity.
// Output is structured for embedding in HTML.
summaryToHTML(){
    return `
    <strong>${this.productName}</strong><br>
    <p>${this.data.summary.toxicity_rating.score}<br>
    ${this.data.summary.acne_rating.score}<br>
    ${this.data.summary.allergenic_rating.score}</p>
    `;
}

// Converts product all data into an HTML-formatted string.
// Output is structured for embedding in HTML.
responseToHTML(){
    const ingHTML = this.data.ingredients.map(ing => `
      <li>
        <strong>${ing.name}</strong><br>
        <em>${ing.notes}</em>
      </li>
    `).join('');

    return `
      <h2>Ingredient Analysis</h2>
      <ul>${ingHTML}</ul>
      <h3>Overall Ratings</h3>
      <p><strong>${this.data.summary.toxicity_rating.score}</strong> - ${this.data.summary.toxicity_rating.explanation}<br>
      <strong>${this.data.summary.acne_rating.score}</strong> - ${this.data.summary.acne_rating.explanation}<br>
      <strong>${this.data.summary.allergenic_rating.score}</strong> - ${this.data.summary.allergenic_rating.explanation}</p>
    `;
}
}



