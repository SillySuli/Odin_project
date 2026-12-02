function book( title, author, pages){
    if(!new.target){
        throw Error("Must add an 'new' before this book instance");
    };
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = false;
    
    this.info = function(){
        return "${this.title} by ${this.author}, ${this.pages} pages, not read yet."
    }
}
