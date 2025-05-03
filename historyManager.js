export class HistoryManager {
    
    constructor(){
       this.list = []; 
    }

    addProduct(productName, rating){
        this.list.push({productName, rating})
    }

    getHistory(){
        return this.list;
    }

    getLatestProductName(){
        const latest = this.list[this.list.length - 1];
        return latest ? latest.productName : null;
    }

    getLatestProductRating(){
        const latest = this.list[this.list.length - 1];
        return latest ? latest.rating : null;
    }

  }