import logo from "./logo.svg";
import "./App.css";
import { useEffect, useState } from "react";

function App() {
  const [books, setBooks] = useState([]);
  const [searchedBooks, setSearchedBooks] = useState([]);
  const [bookName, setBookName] = useState("");

  useEffect(
    function () {
      setSearchedBooks(books);
    },
    [books],
  );

  function addBook() {
    setBooks(books.concat([bookName]));
    setBookName("");
  }

  function deleteBook(index) {
    const booksList = books.filter(function (book, i) {
      return i != index;
    });

    setBooks(booksList);
  }

  function searchBooks(event) {
    setSearchedBooks(
      books.filter(function (book, index) {
        return book.includes(event.target.value);
      }),
    );
  }

  return (
    <div className="App">
      <input
        type="text"
        onInput={function (event) {
          setBookName(event.target.value);
        }}
        value={bookName}
        placeholder="add books..."
      />
      <button onClick={addBook}>Add Book</button>
      <br></br>
      <input type="text" onInput={searchBooks} placeholder="search books..." />
      <ul>
        {searchedBooks.map(function (book, index) {
          return (
            <li>
              {book}
              <button
                onClick={function () {
                  deleteBook(index);
                }}
              >
                delete
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;
