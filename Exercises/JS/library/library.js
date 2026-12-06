
const myLibrary= [];

function book( title, author, pages, id){
    if(!new.target){
        throw Error("Must add an 'new' before this book instance");
    };
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = false;
    this.id = id;
    
    this.info = function(){
        let status = this.read? "has been read": "not read yet";
        return "${this.title} by ${this.author}, ${this.pages} pages, ${status}."
    };
}

book.prototype.getId = function(){
    return this.id;
}

function addBookToLibrary(book){
    myLibrary.push(book);
}
