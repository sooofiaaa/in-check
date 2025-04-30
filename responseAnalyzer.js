export class ResponseAnalyser{
    constructor(analysis){
        this.text = analysis;
        this.rating = this._extractRating(analysis)
    }

    _extractRating(){
        const toxicityMatch = this.text.match(/Toxicity:\s?(\d\/\d)/i);
        const allergenicMatch = this.text.match(/Allergenic:\s?(\d\/\d)/i);
        const acneMatch = this.text.match(/Acne causing:\s?(\d\/\d)/i);
    
        return {
          toxicity: toxicityMatch ? toxicityMatch[1] : "unknown",
          allergens: allergenicMatch ? allergenicMatch[1] : "unknown",
          acneCausing: acneMatch ? acneMatch[1] : "unknown"
        };
      }

    getRating(){
        return this.rating;
    }

    }
