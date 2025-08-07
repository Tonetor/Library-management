import { useEffect, useState } from "react";
import api from "../utils/api"; 
import { useUserStore } from "../store/userStore"; 

function Books() {
  const [books, setBooks] = useState([]); 
  const [showModal, setShowModal] = useState(false); 
  const [showDetail, setShowDetail] = useState(false); 
  const [showDelete, setShowDelete] = useState(false); 
  const [showEdite, setShowEdite] = useState(false); 
  const [selectedBook, setSelectedBook] = useState(null); 
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    available_copies: "",
    published_year: "",
    genre_id: "", 
  });
  const [error, setError] = useState(""); 
  const [searchQuery, setSearchQuery] = useState(""); // State for search query

  const userStore = useUserStore((state) => state);

  const loadBooks = async () => {
      try {
        const response = await api.get("/books");
        if (response.status === 200) {
          setBooks(response.data);
        } else {
          console.error("Unexpected status:", response.status);
        }
      } catch (err) {
        console.error("Failed to load books:", err);
      }
    };

  useEffect(() => {
    loadBooks();

    const fetchGeners = async () => {
        const result = await userStore.gerens(); // Call the fetch function
        if (!result.success) {
            console.error("Failed to fetch geners:", userStore.error);
        }        
    };

    
    fetchGeners();
  }, []); // Added userStore as a dependency
 
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError(""); // Clear error when user types
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value); // Update search query
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    // userStore.bookPost();
    const responses = await userStore.bookPost({
      title: formData.title,
      author: formData.author,
      available_copies: formData.available_copies,
      genre_id: Number(formData.genre_id),
      published_year: formData.published_year,
    });
 
    if (responses?.success) {
      setShowModal(false);
      setFormData({
        title: "",
        author: "",
        available_copies: "",
        published_year: "",
        genre_id: "",
      });
       await loadBooks();
    } else {
      setError(userStore.error || "An error occurred during registration.");
    }
  };

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.genre.name.toLowerCase().includes(searchQuery.toLowerCase())
  );


  const deleteBook = async (id) => {
  try {
    // Replace with your API endpoint
    const response = await api.delete(`/books/${id}`);
    
    if (response.status === 200) {
      // Update state to reflect the deletion
      setGenres(genres.filter(genre => genre.id !== id));
      console.log("Book deleted successfully");
      
    } else {
      console.error("Failed to delete book:", response.data);
    }
  } catch (error) {
    console.error("Error deleting book:", error);
  }
};

// Assuming selectedBook is set when the user selects a book to edit
const handleUpdateBook = async () => {
    const updatedData = {
        title: formData.title,
        author: formData.author,
        available_copies: Number(formData.available_copies),
        genre_id: Number(formData.genre_id),
        published_year: Number(formData.published_year),
    };

    try {
        // Use the selectedBook.id to update the correct book
        console.log("Updating book:", selectedBook.id, updatedData);
        const response = await api.patch(`/books/${selectedBook.id}`, updatedData);
        console.log("Response from update:", response);
        
        if (response.status === 201) {
            const { data: updatedBooks } = await api.get("/books");
            setBooks(updatedBooks); // Update your books state
            
            setShowEdit(false); // Close the modal
            setFormData({ title: "", author: "", available_copies: "", genre_id: "", published_year: "" }); // Reset form
        } else {
            setError("Failed to update book.");
        }
    } catch (error) {
        console.error("Error updating book:", error);
        const msg =
            error.response?.data?.message ||
            error.response?.data?.error ||
            "An unexpected error occurred";
        setError(msg);
    }
};

  return (
    <div className="lg:p-1 sm:px-6">
      <div className="flex justify-between">
        <div>
          <div className="font-bold text-4xl">Books</div>
          <div className="text-gray-500">Manage your library's book collection</div>
        </div>
        <div className="rounded-md flex h-10 border-1 bg-black p-3 hover:bg-black/70 text-white cursor-pointer" onClick={() => setShowModal(true)}>
          <div className="font-medium text-sm flex items-center gap-3 ">
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" className="w-4 h-4" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </span>
            <span>Add Book</span>
          </div>
        </div>
      </div>

      <div className="relative mt-5">
        <input
          type="text"
          placeholder="Search book by title, author, or genre..."
          className="w-full pl-10 pr-4 py-2 border bg-white rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2"
          value={searchQuery}
          onChange={handleSearchChange}
        />
      </div>

      <div className="grid grid-cols-3 gap-6 mt-5">
        {filteredBooks.map((book) => (
          <div key={book.id} className="bg-white rounded-lg border-gray-300 border-1 p-6">
            <div className="flex justify-between">
              <div>
                <div className="text-lg">{book.title}</div>
                <div className="text-sm text-gray-500">{book.author}</div>
              </div>

              {book.available_copies === 0 ? (
                <div className="bg-red-500 flex justify-center flex-wrap w-30 items-center text-white h-6 px-2 py-1 rounded-3xl text-[12px] font-bold tracking-wider">
                  Out of Stock
                </div>
              ) : (
                <div className="bg-black flex justify-center flex-wrap w-30 items-center text-white h-6 px-3 py-1 rounded-3xl text-[12px] font-bold tracking-wider">
                  Available
                </div>
              )}
            </div>

            <div className="flex flex-col text-sm mt-4 gap-2">
              <div>
                <span className="text-gray-700">Genre:</span> 
                <span className="text-gray-500"> {book.genre.name}</span>
              </div>
              <div>
                <span className="text-gray-700">Published:</span> 
                <span className="text-gray-500"> {book.published_year}</span>
              </div>
              <div>
                <span className="text-gray-700">Available Copies:</span> 
                <span className="text-gray-500"> {book.available_copies}:id_{book.id}</span>
              </div>
            </div>

            <div className="flex justify-end gap-2"> 
                            <button className="border-gray-200 border-1 rounded py-2 px-2.5 cursor-pointer hover:bg-gray-100" 
                            onClick={() =>{
                                setShowDetail(true);
                                setSelectedBook(book);
                            }                            
                            }>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4">
  <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
  <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
</svg>

                    </button>

                    <button className="border-gray-200 border-1 rounded py-2 px-2.5 cursor-pointer hover:bg-gray-100" 
                            onClick={() =>{
                                setShowEdite(true);
                                setSelectedBook(book);
                            }                            
                            }>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4">
                    <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                    </svg>
                    </button>

                    <button className="border-gray-200 border-1 rounded py-2 px-2.5 cursor-pointer hover:bg-gray-100" 
                    onClick={() =>{
                                setShowDelete(true);
                                setSelectedBook(book);
                            }}>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4">
                    <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                    </svg>
                    </button>
                            
                          </div>
          </div>
        ))}

        {showModal && (
        <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-10 bg-black/80" onClick={() => setShowModal(false)}>
          <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Add New Book</h2>
              <button className="text-red-500 hover:text-gray-700 cursor-pointer text-xl font-medium mt-0" onClick={() => setShowModal(false)} type="button">x</button>
            </div>
            <p className="text-gray-500 mb-4">Enter the details for the new book.</p>
           
            <form onSubmit={handleSubmit}>
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
                  {error}
                </div>
              )}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                <input 
                  name="title"
                  id="title"
                  type="text" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                  placeholder="Enter title" 
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Author</label>
                <input 
                  name="author"
                  id="author"
                  type="text" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                  placeholder="Enter author name"
                  value={formData.author}
                  onChange={handleChange}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Published Year</label>
                <input 
                  name="published_year"
                  id="published_year"
                  type="number"
                  max="2025"
                  min="1700" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                  placeholder="Enter published year"
                  value={formData.published_year}
                  onChange={handleChange}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Available Copies</label>
                <input 
                  name="available_copies"
                  id="available_copies"
                  type="number" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                  placeholder="Enter available copies" 
                  value={formData.available_copies}
                  onChange={handleChange}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Genre</label>
                <select 
                  name="genre_id"
                  id="genre_id"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                  value={formData.genre_id}
                  onChange={handleChange}
                >
                  <option value="">Select Genre</option>
                  {userStore.genresList && userStore.genresList.map((genre) => (
                    <option key={genre.id} value={genre.id}>{genre.name}</option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" className="w-20 hover:bg-gray-50 text-black border-1 border-black/5 py-2 rounded-md cursor-pointer" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="w-30 bg-black hover:bg-black/75 active:bg-black/40 text-white py-2 rounded-md cursor-pointer">Create Book</button>
              </div>
            </form>
          </div>
        </div>
      )} 
      </div>

        {showDetail && selectedBook && (
                <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-10 bg-black/80" onClick={() => setShowDetail(false)}>
                    <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-md" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold">{selectedBook.title}</h2>
                            <button className="text-red-500 hover:text-gray-700 cursor-pointer text-xl font-medium mt-0" onClick={() => setShowDetail(false)} type="button">x</button>
                        </div>
                        <p className="text-gray-500 mb-4">Book Details</p>
                        <div className="mt-4 flex flex-col gap-3 text-xl">
                            <div className="grid grid-cols-2 ">
                                <div className="col-span w-[30%}">Author:</div>
                                <div className="col-span w-[70%} text-gray-500">{selectedBook.author}</div>
                            </div>
                            <div className="grid grid-cols-2 ">
                                <div className="col-span w-[30%}">Genre:</div>
                                <div className="col-span w-[70%} text-gray-500">{selectedBook.genre.name}</div>
                            </div>
                            <div className="grid grid-cols-2 ">
                                <div className="col-span w-[30%}">Published:</div>
                                <div className="col-span w-[70%} text-gray-500">{selectedBook.published_year}</div>
                            </div>
                            <div className="grid grid-cols-2 ">
                                <div className="col-span w-[30%}">Available:</div>
                                <div className="bg-black flex items-center w-30 justify-center text-white h-6 px-1 py-1 rounded-3xl text-[12px] font-bold">
                                        {selectedBook.available_copies}
                                    </div>
                               
                            </div>
                            <div className="grid grid-cols-2">
                                <div className="col-span w-[30%}">Status:</div>
                                {selectedBook.available_copies === 0 ? (
                                    <div className="bg-red-500 flex justify-center flex-wrap w-30 items-center text-white h-6 px-2 py-1 rounded-3xl text-[12px] font-bold tracking-wider">
                                        Out of Stock
                                    </div>
                                ) : (
                                    <div className="bg-black flex justify-center flex-wrap w-30 items-center text-white h-6 px-3 py-1 rounded-3xl text-[12px] font-bold tracking-wider">
                                        Available
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}


            {showDelete && selectedBook &&(
        <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-10 bg-black/80" onClick={() => setShowDelete(false)}>
          <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between itmes-center">
              <h2 className="text-xl font-bold ">Delete Genre</h2>
              <button
                className="text-red-500 hover:text-gray-700 cursor-pointer text-xl font-medium mt-0"
                onClick={() => setShowDelete(false)}
                type="button"
              >
                x
              </button>
            </div>
            
            <p className="text-gray-500 mb-4">Are you sure you want to delete "{selectedBook.title}"? This action cannot be undone.</p>
        
            <div className="flex justify-end gap-2">
              <button type="button" className="w-20 hover:bg-gray-50 text-black border-1 border-black/5 py-2 rounded-md cursor-pointer" onClick={() => setShowDelete(false)}>Cancel</button>
              <button 
              type="submit" 
              className="w-35 bg-red-500 hover:bg-red-500/75 active:bg-red-500/50 text-white py-2 rounded-md cursor-pointer"
              onClick={async () => { // Declare async here
            // Call the delete function
            await deleteBook(selectedBook.id); // Ensure this is awaited
            setShowDelete(false);
            await loadBooks(); // Call the geren function
        }}>Delete</button>
              </div>
              </div>
              </div>
        )
      }

      {showEdite && selectedBook && (
    <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-10 bg-black/80" onClick={() => setShowEdite(false)}>
        <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">Edit Book</h2>
                <button className="text-red-500 hover:text-gray-700 cursor-pointer text-xl font-medium mt-0" onClick={() => setShowEdite(false)} type="button">x</button>
            </div>
            <p className="text-gray-500 mb-4">Edit the details for the book.</p>
           
            <form onSubmit={handleUpdateBook}>
                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
                        {error}
                    </div>
                )}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                    <input 
                        name="title"
                        id="title"
                        type="text" 
                        className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                        value={formData.title || selectedBook.title} // Set value from selectedBook
                        onChange={handleChange}
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Author</label>
                    <input 
                        name="author"
                        id="author"
                        type="text" 
                        className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                        value={formData.author || selectedBook.author} // Set value from selectedBook
                        onChange={handleChange}
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Published Year</label>
                    <input 
                        name="published_year"
                        id="published_year"
                        type="number"
                        max="2025"
                        min="1700" 
                        className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                        value={formData.published_year || selectedBook.published_year} // Set value from selectedBook
                        onChange={handleChange}
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Available Copies</label>
                    <input 
                        name="available_copies"
                        id="available_copies"
                        type="number" 
                        className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                        value={formData.available_copies || selectedBook.available_copies} // Set value from selectedBook
                        onChange={handleChange}
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Genre</label>
                    <select 
                        name="genre_id"
                        id="genre_id"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                        value={formData.genre_id || selectedBook.genre_id} // Set value from selectedBook
                        onChange={handleChange}
                    >
                        <option value="">Select Genre</option>
                        {userStore.genresList && userStore.genresList.map((genre) => (
                            <option key={genre.id} value={genre.id}>{genre.name}</option>
                        ))}
                    </select>
                </div>
                <div className="flex justify-end gap-2">
                    <button type="button" className="w-20 hover:bg-gray-50 text-black border-1 border-black/5 py-2 rounded-md cursor-pointer" onClick={() => setShowEdite(false)}>Cancel</button>
                    <button type="submit" className="w-30 bg-black hover:bg-black/75 active:bg-black/40 text-white py-2 rounded-md cursor-pointer">Update Book</button>
                </div>
            </form>
        </div>
    </div>
)}
                </div> 


      


           
  );
}

export default Books;