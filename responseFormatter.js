export class ResponseFormatter{
    constructor(data) {
        this.data = data;
      }
    
      isValid() {
        return this.data && this.data.ingredients && this.data.summary;
      }
    
      toHTML() {
        if (!this.isValid()) return "<p>Invalid data.</p>";
    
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
          <p>${this.data.summary.toxicity_rating}<br>
          ${this.data.summary.acne_rating}<br>
          ${this.data.summary.allergenic_rating}</p>
        `;
      }
}