/*
  This file defines the Search class:
  - Represents a single product analysis (input + GPT result)
  - Formats the result as HTML for display in the interface
*/

export class Search{
constructor(productName, category, input, data){
    this.productName = productName;
    this.category = category;
    this.input = input;
    this.data = data;
}

summaryToHTML(){
    return `
    <strong>${this.productName}</strong><br>
    <p>${this.data.summary.toxicity_rating.score}<br>
    ${this.data.summary.acne_rating.score}<br>
    ${this.data.summary.allergenic_rating.score}</p>
    `;
}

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



