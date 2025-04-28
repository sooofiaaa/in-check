export class HistoryManager {
    
    constructor(){
       this.list = []; 
    }

    addProduct(productName, rating){
        this.list.push({productName, rating})
        console.log(productName + rating)
    }

    getHistory(){
        return this.list;
    }
  }