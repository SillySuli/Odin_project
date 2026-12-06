const myLibrary= [];
const bookIds= [];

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

    this.toggleRead = function(){
        this.read = (this.read) ? true : false;
    }
}

book.prototype.getId = function(){
    return this.id;
}

function addBookToLibrary(title, author, pages){
    const id = crypto.randomUUID;
    while (bookIds.includes(id)){
        id = crypto.randomUUID;
    }
    const book = book(title, author, pages, id);
    myLibrary.push(book);
}
