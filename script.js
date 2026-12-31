// function Book(title, author, pages, read) {
//     this.title = title;
//     this.author = author;
//     this.pages = pages;
//     this.read = read;

//     this.info = function() {
//         if (this.read == true) {
//             console.log(`${this.title} by ${this.author}, ${this.pages}, has read`)
//         } else {
//             console.log(`${this.title} by ${this.author}, ${this.pages}, not read yet`)
//         }
//     }
// }

const bookDisplay = document.querySelector(".book-display");

const myLibrary = [];

function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);
    myLibrary.push(book);
}

function displayBook() {
    
    myLibrary.forEach((book) => {
        const card = document.createElement("article");
        card.classList.add("book-card")

        const title = document.createElement("h2")
        title.textContent = book.title;

        const details = document.createElement("p");
        details.textContent = `written by ${book.author}`;
        
        const pages = document.createElement("p");
        pages.textContent = `contains ${book.pages} pages`;

        const read = document.createElement("div");
        if (book.read == "read") {
            read.textContent = `You've read this`;
        } else {
            read.textContent = `Not Read Yet`;
        }

        card.append(title, details, pages, read);
        bookDisplay.append(card);
    });
}

addBookToLibrary("The Hobbit", "J. R. R. Tolkien", 300, "read")
addBookToLibrary("Sohpie's World", "Jostein Gaarder", 544, "read")
addBookToLibrary("Man's Search for Meaning", "Frankl Viktor", 184, "read")

displayBook();