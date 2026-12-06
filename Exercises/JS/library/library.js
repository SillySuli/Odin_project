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

function updateTable(){

    const table = document.querySelector("table");

    for (const book of myLibrary){
        const row = table.insertRow(-1);

        row.insertCell(0).textContent = book.title;
        row.insertCell(1).textContent = book.author;
        row.insertCell(2).textContent = book.pages;
        row.insertCell(3).textContent = (book.read) ? "Yes" : "No";
    }
}

function addBookToLibrary(title, author, pages){
    let id = crypto.randomUUID();
    while (bookIds.includes(id)){
        id = crypto.randomUUID();
    }
    const b = new book(title, author, pages, id);
    myLibrary.push(b);

    updateTable();
}

addBookToLibrary("Nothing", "Nothing", 12);
