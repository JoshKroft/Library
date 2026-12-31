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
const newBookForm = document.querySelector('#new-book-form');
const myLibrary = [];

function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
}

Book.prototype.toggleRead = function toggle() {
    this.read = !this.read;
}

function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);
    myLibrary.push(book);
}

function displayBook() {
    bookDisplay.replaceChildren();

    myLibrary.forEach((book) => {
        const card = document.createElement("article");
        card.classList.add("book-card")
        card.dataset.id = book.id;

        const title = document.createElement("h2")
        title.textContent = book.title;

        const details = document.createElement("p");
        details.textContent = `written by ${book.author}`;
        
        const pages = document.createElement("p");
        pages.textContent = `contains ${book.pages} pages`;

        const read = document.createElement("div");
        if (book.read) {
            read.textContent = `You've read this`;
        } else {
            read.textContent = `Not Read Yet`;
        }

        const remove = document.createElement("button")
        remove.textContent = `Delete`;
        
        remove.addEventListener('click', () => {
            const bookId = card.dataset.id;

            const index = myLibrary.findIndex((book) => book.id === bookId)
            if (index !== -1) {
                myLibrary.splice(index, 1);
            }
            displayBook();
        })

        const toggle = document.createElement("button")
        toggle.textContent = `Read`;

        toggle.addEventListener('click', () => {
            book.toggleRead();
            displayBook();
        })

        card.append(title, details, pages, read, remove, toggle);
        bookDisplay.append(card);
    });
}

addBookToLibrary("The Hobbit", "J. R. R. Tolkien", 300, true)
addBookToLibrary("Sohpie's World", "Jostein Gaarder", 544, true)
addBookToLibrary("Man's Search for Meaning", "Frankl Viktor", 184, true)

displayBook();

const dialog = document.querySelector("#form-dialog")

newBookForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const title = document.querySelector('#title').value.trim();
    const author = document.querySelector('#author').value.trim();
    const pages = Number(document.querySelector('#pages').value);
    const read = document.querySelector('#read').checked;

    addBookToLibrary(title, author, pages, read);
    displayBook();
    newBookForm.reset();
    dialog.hidePopover();
});



