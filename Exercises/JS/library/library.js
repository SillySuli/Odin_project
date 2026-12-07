let myLibrary= [];
const bookIds= [];

const openBtn = document.getElementById("openBtn");
const dialog = document.getElementById("book-dialog");

openBtn.addEventListener("click", () =>{
    dialog.showModal();
});

const form = document.getElementById("book-form");
form.addEventListener("submit", (e) => {

    e.preventDefault();
    const formData = new FormData(form);
    addBookToLibrary(formData.get('title'),
    formData.get('author'),
    formData.get('pages')
    );

    dialog.close();

});

function book( title, author, pages){
    if(!new.target){
        throw Error("Must add an 'new' before this book instance");
    };
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = false;
    
    this.info = function(){
        let status = this.read? "has been read": "not read yet";
        return "${this.title} by ${this.author}, ${this.pages} pages, ${status}."
    };

    this.toggleRead = function(){
        this.read = (!this.read) ? true : false;
    }
}

book.prototype.getId = function(){
    return this.id;
}

function updateTable(){

    const table = document.getElementById("lib_books");
    table.replaceChildren();

    for (const entries of myLibrary){
        const row = table.insertRow(-1);

        row.insertCell(0).textContent = entries.book.title;
        row.insertCell(1).textContent = entries.book.author;
        row.insertCell(2).textContent = entries.book.pages;
        row.insertCell(3).textContent = (entries.book.read) ? "read" : "pending";

        const button = document.createElement("button");
        button.type = "button";
        button.style.backgroundColor = "red";
        button.style.border = "none";
        button.style.padding = "6px";

        button.addEventListener("mouseover", function(){
            button.style.backgroundColor = "pink";
        });

        button.addEventListener("mouseout", function(){
            button.style.backgroundColor = "red";
        });

        const img = document.createElement("img");
        img.src = "media/bin.svg";
        img.height = 24;
        img.width = 24;
        button.append(img);
        row.insertCell(4).appendChild(button);

        button.addEventListener("click", function(){
            myLibrary = myLibrary.filter( 
            item => item.book_id !== entries.book_id);
            updateTable();
        });

        const toggleBtn= document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.style.backgroundColor = "yellow";
        toggleBtn.style.border = "none";
        toggleBtn.style.padding = "6px";

        toggleBtn.addEventListener("mouseover", function(){
            toggleBtn.style.backgroundColor = "green";
        });

        toggleBtn.addEventListener("mouseout", function(){
            toggleBtn.style.backgroundColor = "yellow";
        });

        const tgimg = document.createElement("img");
        tgimg.src = "media/switch.svg";
        tgimg.height = 24;
        tgimg.width = 24;
        toggleBtn.append(tgimg);
        row.insertCell(5).appendChild(toggleBtn);

        toggleBtn.addEventListener("click", () => {
                entries.book.toggleRead();
                updateTable();
            });
    }
}

function addBookToLibrary(title, author, pages){
    let id = crypto.randomUUID();
    while (bookIds.includes(id)){
        id = crypto.randomUUID();
    }
    const b = new book(title, author, pages);
    myLibrary.push({book_id: id, book: b});

    updateTable();
}

