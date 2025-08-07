import { useState, useEffect } from "react";
import { useUserStore } from "../store/userStore";
import { Link, useNavigate } from "react-router-dom";
import api from "../utils/api"; 

function Report() {
  const [borrowedBooks, setBorrowedBooks] = useState([]);

  useEffect(() => {
    const synchronizeBorrowsAndBooks = async () => {
      try {
        // Step 1: Fetch borrow records
        const borrowResponse = await api.get("/borrow-records");
        if (borrowResponse.status === 200) {
          const borrows = borrowResponse.data;

          // Step 2: Fetch books based on borrow records
          const bookPromises = borrows.map(async (borrow) => {
            const bookResponse = await api.get(`/books/${borrow.book_id}`); // Assuming each borrow has a bookId
            if (bookResponse.status === 200) {
              return {
                title: bookResponse.data.title,
                dueDate: borrow.due_date, // Assuming due_date is in the borrow record
              };
            } else {
              console.error(`Failed to fetch book ${borrow.book_id}:`, bookResponse.status);
            }
          });

          // Wait for all book fetches to complete
          const booksWithDueDates = await Promise.all(bookPromises);
          // Filter out any undefined results
          const filteredBooks = booksWithDueDates.filter(Boolean);

          // Step 3: Set the state to render the combined data
          setBorrowedBooks(filteredBooks);
        } else {
          console.error("Failed to fetch borrow records:", borrowResponse.status);
        }
      } catch (err) {
        console.error("Error synchronizing:", err);
      }
    };

    // Call the function to start the synchronization
    synchronizeBorrowsAndBooks();
  }, []); // Empty dependency array to run only on mount

  return (
    <div className="lg:p-1 sm:px-6">
       {borrowedBooks.map((book, index) => (
      <div className="bg-white p-6 rounded-lg mt-4 shadow-lg w-[60%] max-w-md">
        <h2 className="text-xl font-bold">Borrowed Books</h2>
        <ul>
         
            <li key={index} className="py-2">
              <strong>Title:</strong> {book.title} <br />
              <strong>Due Date:</strong> {new Date(book.dueDate).toLocaleDateString()}
            </li>
          
        </ul>
        <div className="flex justify-end gap-2">
          <button type="button" className="w-20 hover:bg-gray-50 text-black border-1 border-black/5 py-2 rounded-md cursor-pointer" onClick={() => setShowModal(false)}>Cancel</button>
          <button type="submit" className="w-30 bg-black hover:bg-black/75 active:bg-black/40 text-white py-2 rounded-md cursor-pointer">Create Book</button>
        </div>
      </div>
      ))}
    </div>
  );
}

export default Report;