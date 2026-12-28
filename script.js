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

const book = document.querySelector(".book-container");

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