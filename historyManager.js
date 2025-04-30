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
  }