const addBookSection = document.querySelector(".add-book-section");
const toggleFormBtn = document.querySelector(".toggle-btn");
const typeSelect = document.querySelector('#type');
const ebookDetails = document.querySelector('#ebook-details');
const bookForm = document.querySelector('#book-form');
const bookList = document.querySelector('#book-list')
let books = [];

document.addEventListener("DOMContentLoaded", () => {
    loadBooks();
    displayBooks();
})

toggleFormBtn.addEventListener('click', () => {
    if (addBookSection.style.display === 'none') {
        addBookSection.style.display = 'block';
        toggleFormBtn.textContent = "Hide Form";
    } else {
        addBookSection.style.display = 'none';
        toggleFormBtn.textContent = "Add New Book";
    }
});

typeSelect.addEventListener('change', () => {
    if (typeSelect.value === 'E-Book') {
        ebookDetails.style.display = 'block';
    } else {
        ebookDetails.style.display = 'none';
    }
});

bookForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const book = new Book(title, author);
    books.push(book);
    saveBooks();
    displayBooks();
    console.log(book);
});

class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
        this.id = Date.now();
        this.type = 'physical';
        this.borrower = null;
    }

    getHTML() {
        const bookCard = document.createElement('div');
        bookCard.classList.add('book-card');
        bookCard.setAttribute("data-id", this.id);
        bookCard.innerHTML = `
      <h3 class="book-title">${this.title}</h3>
      <div class="book-meta">${this.author}</div>
      <div class="book-meta">Status: ${this.borrower ? `Borrowed by ${this.borrower}` : 'Available'}</div>
      <div class="book-actions">
        <button class="btn btn-borrow">${this.borrower ? 'Return' : 'Borrow'}</button>
        <button class="btn btn-remove">Remove</button>
      </div>
    `;
        return bookCard;
    }

    borrow(name) {
        this.borrower = name;
    }

    returnBook() {
        this.borrower = null;
    }
}

function displayBooks() {
    bookList.innerHTML = "";
    if (books.length === 0) {
        bookList.innerHTML = 'No Books Found';
    } else {
        books.forEach(book => {
            const bookCard = book.getHTML();
            bookList.append(bookCard);
            const borrowBtn = bookCard.querySelector('.btn-borrow');
            borrowBtn.addEventListener('click', () => {
                if (book.borrower) {
                    book.returnBook();
                    saveBooks();
                    displayBooks();
                } else {
                    const bookBorrower = prompt('Enter your name:');
                    if (bookBorrower) {
                        book.borrow(bookBorrower);
                        saveBooks();
                        displayBooks();
                    }
                }
            });
        });
        document.querySelectorAll(".btn-remove").forEach(btn => btn.addEventListener("click", (e) => {
            const conform = confirm("Are you sure you want to remove this book")
            if (conform) {
                const returnId = Number(e.target.closest(".book-card").getAttribute("data-id"))
                books = books.filter((b) => b.id !== returnId)
                saveBooks();
                displayBooks();
            }
        }))
    }
};

function saveBooks() {
    localStorage.setItem("booksArray", JSON.stringify(books));
}

function loadBooks() {
    const storedBooks = localStorage.getItem("booksArray");
    if (storedBooks) {
        books = JSON.parse(storedBooks).map(book => {
            const newBook = new Book(book.title, book.author);
            newBook.id = book.id;
            newBook.type = book.type;
            newBook.borrower = book.borrower;
            return newBook;
        });
    }
}