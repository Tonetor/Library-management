import { useEffect, useState } from "react";
import api from "../utils/api"; 
import { useUserStore } from "../store/userStore";   

function Borrow(){
    const [borrowedBooks, setBorrowedBooks] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(true);
    const [booklist, setBooks] = useState([]);
    const [memberlist, setMembers] = useState([]);
    const [error, setError] = useState("");
     const userStore = useUserStore((state) => state);
    const [formData, setFormData] = useState({
    book_id: "",
    member_id: "",
    due_date: "",
    // Other fields as needed
});
    
useEffect(() => {
   setLoading(true);
    const synchronizeBorrowsAndBooks = async () => {
      try {
        // Step 1: Fetch borrow records
        const borrowResponse = await api.get("/borrow-records");
        if (borrowResponse.status === 200) {
          const borrows = borrowResponse.data;
            console.log("borrowsResponse:", borrows);
          // Step 2: Fetch books based on borrow records
          const bookPromises = borrows.map(async (borrow) => {

            const bookResponse = await api.get(`/books/${borrow.book_id}`); // Assuming each borrow has a bookId
            
            if (bookResponse.status === 200) {
                const memberResponse = await api.get(`/members/${borrow.member_id}`); // Assuming user_id is in borrow record
                
              const member_name = memberResponse.status === 200 ? memberResponse.data.name : null;

              return {
                ...bookResponse.data,
                
                dueDate: borrow.due_date,
                borrowDate: borrow.borrow_date,
                returnDate: borrow.return_date,
                member_id: borrow.member_id,
                member_name,
                
              };
            
            } else {
              console.error(`Failed to fetch book ${borrow.book_id}:`, bookResponse.status);
            }
             console.log("returnDate:", returnDate);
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
      finally{
        setLoading(false);
      }
    };


    const fetchBook = async () => {

    try{
    const books = await api.get("/books");
    
    if (books.status === 200) {
      setBooks(books.data);
      console.log(books.data);
    }
    else{
      console.error("Failed to fetch books:", books.status);
    }
  }
  catch(err){
    console.error("Error fetching books:", err);
  }
};

const fetchMembers = async () => {

    try{
    const members = await api.get("/members");
    
    if (members.status === 200) {
      setMembers(members.data);
      console.log(members.data);
    }
    else{
      console.error("Failed to fetch books:", members.status);
    }
  }
  catch(err){
    console.error("Error fetching books:", err);
  }
};

      fetchMembers();
      fetchBook();
    // Call the function to start the synchronization
    synchronizeBorrowsAndBooks();
  }, []); // Empty dependency array to run only on mount
 
  const today = new Date().toISOString().split('T')[0];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError(""); // Clear error when user types
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    // userStore.bookPost();
    const responses = await userStore.borrowPost({
       book_id: Number(formData.book_id),
       member_id: Number(formData.password),
       due_date: formData.due_date,
     });
   console.log("input datas are", responses.data);
    if (responses?.success) {
      setShowModal(false);
      setFormData({
        book_id: "",
        member_id: "",
        due_date: "",
      });
       await synchronizeBorrowsAndBooks();
       console.log("checchchchchchch");
    } 
  };



//   const deleteBook = async (id) => {
//   try {
//     // Replace with your API endpoint
//     const response = await api.delete(`/books/${id}`);
    
//     if (response.status === 200) {
//       // Update state to reflect the deletion
//       setGenres(genres.filter(genre => genre.id !== id));
//       console.log("Book deleted successfully");
      
//     } else {
//       console.error("Failed to delete book:", response.data);
//     }
//   } catch (error) {
//     console.error("Error deleting book:", error);
//   }
// };

// // Assuming selectedBook is set when the user selects a book to edit
// const handleUpdateBook = async () => {
//     const updatedData = {
//         title: formData.title,
//         author: formData.author,
//         available_copies: Number(formData.available_copies),
//         genre_id: Number(formData.genre_id),
//         published_year: Number(formData.published_year),
//     };

//     try {
//         // Use the selectedBook.id to update the correct book
//         console.log("Updating book:", selectedBook.id, updatedData);
//         const response = await api.patch(`/books/${selectedBook.id}`, updatedData);
//         console.log("Response from update:", response);
        
//         if (response.status === 201) {
//             const { data: updatedBooks } = await api.get("/books");
//             setBooks(updatedBooks); // Update your books state
            
//             setShowEdit(false); // Close the modal
//             setFormData({ title: "", author: "", available_copies: "", genre_id: "", published_year: "" }); // Reset form
//         } else {
//             setError("Failed to update book.");
//         }
//     } catch (error) {
//         console.error("Error updating book:", error);
//         const msg =
//             error.response?.data?.message ||
//             error.response?.data?.error ||
//             "An unexpected error occurred";
//         setError(msg);
//     }
// };



  return (
     <div className="lg:p-1 sm:px-6">
        
        
        <div className="flex justify-between">
            
            <div className="">
                <div className="font-bold text-4xl">Borrow & Return</div>
                <div className="text-gray-500">Manage book borrowing and return operations</div>
            </div>

            <div className="flex gap-3">
            <div className="rounded-md flex h-10 border-1 bg-black p-3 hover:bg-black/70 text-white cursor-pointer " onClick={() => setShowModal(true)}>
                    <div className="font-medium text-sm flex items-center gap-3 ">
                        <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" className="w-4 h-4" stroke="currentColor" class="size-5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
                        </svg></span>
                        <span>Borrow Book</span>
                    </div>
                </div>

                <div className="rounded-md flex h-10 border-1 border-gray-200 bg-white p-3 hover:bg-gray-200/70 text-black cursor-pointer " >
                    <div className="font-medium text-sm flex items-center gap-3 ">
                        <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" className="w-4 h-4" stroke="currentColor" class="size-5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
                        </svg></span>
                        <span>Return Book</span>
                    </div>
                </div>
            </div>
        </div>

        {loading === true ?(
          <div className="fixed w-[80%] h-[80%] flex justify-center items-center bg-black/10">
        <div className="text-2xl font-bold">Loading...</div>
        </div>
        ):(<div></div>)// You can replace with a spinner or other indicator
    }


            
{borrowedBooks.map((book, index) => (
            <div key={index} className="bg-white rounded-lg border-gray-300 border-1 p-6 mt-5">
                
                <div className="flex justify-between">
                    <div>
                    <div className="text-lg font-medium flex items-center gap-3"><span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-5">
  <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
</svg></span><span>{book.title}</span></div>
                    <div className="text-sm text-gray-500 flex items-center gap-3">
                        <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg></span>
                        <span>{book.author}</span>
                        </div>
                    </div>


                  {book.returnDate === null ? ( 
                        <div className="bg-gray-100 flex items-center text-black h-6 px-3 py-1 rounded-3xl text-[12px] font-bold tracking-wider">
                       Reurned 
                        </div>
                    ): today > book.dueDate && book.returnDate != null ? (
                      <div className="bg-red-500 flex items-center text-white h-6 px-3 py-1 rounded-3xl text-[12px] font-bold tracking-wider">
                        OVERDUE
                        </div>
                    ):(<div className="bg-black flex items-center text-white  h-6 px-3 py-1 rounded-3xl text-[12px] font-bold tracking-wider">
                        ACTIVE
                        </div>)}


                    
                </div>

                <div className="flex text-sm mt-5 gap-[25%]">
                        <div className="flex gap-3 items-center">
                            <div><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                                </svg></div>
                            <div className="flex flex-col">
                            <span className="text-gray-700 font-medium">Borrowed:</span> 
                            <span className="text-gray-500">{book.borrowDate}</span>
                            </div>
                        </div>

                        <div className="flex gap-3 items-center">
                            <div><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                                </svg></div>
                            <div className="flex flex-col">
                            <span className="text-gray-700 font-medium">Due:</span> 
                            <span className="text-gray-500">{book.dueDate}</span>
                    
                            </div>
                        </div>

                        {book.returnDate !== null ? ( 
                            <div className="flex gap-3 items-center">
                            <div><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                                </svg></div>
                            <div className="flex flex-col">
                            <span className="text-gray-700 font-medium">Returned:</span> 
                            <span className="text-gray-500">{book.returnDate}</span>
                            
                            
                            </div>
                        </div>
                    ):(<div></div>)} 


                    </div>

                    {book.returnDate != null ? ( 
                        <div className="mt-4 rounded-md flex justify-center items-center font-medium text-sm w-40 h-10 border-1 bg-black p-3 hover:bg-black/70 text-white cursor-pointer ">
                
                        <span>Mark as Returned</span>

                </div>
                    ):(<div></div>)}
                    

            </div>
))}

      
    

         {showModal && (
        <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-10 bg-black/80" onClick={() => setShowModal(false)}>
          <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Borrow Book</h2>
              <button className="text-red-500 hover:text-gray-700 cursor-pointer text-xl font-medium mt-0" onClick={() => setShowModal(false)} type="button">x</button>
            </div>
            <p className="text-gray-500 mb-4">Select a book and member to create a new borrow record.</p>
           
            <form onSubmit={handleSubmit}>
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
                    {error}
                  </div>
                )}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Book</label>
                <select 
                  name="book_title"
                  id="book_title"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                  value={formData.book_id}
                  onChange={handleChange}
                >
                  <option value="">Choose book to borrow</option>
                  {booklist.map((book) => (
                    <option key={book.id} value={book.id}>{book.title}</option>
                  ))}
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Member</label>
                <select 
                  name="memberId"
                  id="memberId"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                  value={formData.member_id}
                  onChange={handleChange}
                >
                  <option value="">Choose a member</option>
                  {memberlist.map((members) => (
                    <option key={members.id} value={members.id}>{members.id}_{members.name}</option>
                  ))}
                </select>
              </div>
             

              <div className="flex gap-3 justify-around p-2">
                <div className="flex gap-3">
                            <div><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                                </svg></div>
                            <div className="flex flex-col gap-1">
                            <span className="text-gray-700 font-medium">Borrow Day:</span> 
                            <span className="text-black font-medium">{today}</span> 
                            </div>
                 </div>

                 <div className="flex gap-3">
                            <div><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                                </svg></div>
                            <div className="flex flex-col gap-1">
                            <label className="text-gray-700 font-medium">Due Day:</label> 
                            <input 
                            name="due_date"
                            id="due_date"
                            type="date"
                            value={formData.due_date}
                            onChange={handleChange}/>
                            </div>
                 </div>
              </div>
              
              <div className="flex justify-end gap-2">
                <button type="button" className="w-20 hover:bg-gray-50 text-black border-1 border-black/5 py-2 rounded-md cursor-pointer" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="w-30 bg-black hover:bg-black/75 active:bg-black/40 text-white py-2 rounded-md cursor-pointer">Create Book</button>
              </div>
            </form>
          </div>
        </div>
      )} 
     

       {/* {showDetail && selectedBook && (
      //           <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-10 bg-black/80" onClick={() => setShowDetail(false)}>
      //               <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-md" onClick={e => e.stopPropagation()}>
      //                   <div className="flex justify-between items-center">
      //                       <h2 className="text-xl font-bold">{selectedBook.title}</h2>
      //                       <button className="text-red-500 hover:text-gray-700 cursor-pointer text-xl font-medium mt-0" onClick={() => setShowDetail(false)} type="button">x</button>
      //                   </div>
      //                   <p className="text-gray-500 mb-4">Book Details</p>
      //                   <div className="mt-4 flex flex-col gap-3 text-xl">
      //                       <div className="grid grid-cols-2 ">
      //                           <div className="col-span w-[30%}">Author:</div>
      //                           <div className="col-span w-[70%} text-gray-500">{selectedBook.author}</div>
      //                       </div>
      //                       <div className="grid grid-cols-2 ">
      //                           <div className="col-span w-[30%}">Genre:</div>
      //                           <div className="col-span w-[70%} text-gray-500">{selectedBook.genre.name}</div>
      //                       </div>
      //                       <div className="grid grid-cols-2 ">
      //                           <div className="col-span w-[30%}">Published:</div>
      //                           <div className="col-span w-[70%} text-gray-500">{selectedBook.published_year}</div>
      //                       </div>
      //                       <div className="grid grid-cols-2 ">
      //                           <div className="col-span w-[30%}">Available:</div>
      //                           <div className="bg-black flex items-center w-30 justify-center text-white h-6 px-1 py-1 rounded-3xl text-[12px] font-bold">
      //                                   {selectedBook.available_copies}
      //                               </div>
                               
      //                       </div>
      //                       <div className="grid grid-cols-2">
      //                           <div className="col-span w-[30%}">Status:</div>
      //                           {selectedBook.available_copies === 0 ? (
      //                               <div className="bg-red-500 flex justify-center flex-wrap w-30 items-center text-white h-6 px-2 py-1 rounded-3xl text-[12px] font-bold tracking-wider">
      //                                   Out of Stock
      //                               </div>
      //                           ) : (
      //                               <div className="bg-black flex justify-center flex-wrap w-30 items-center text-white h-6 px-3 py-1 rounded-3xl text-[12px] font-bold tracking-wider">
      //                                   Available
      //                               </div>
      //                           )}
      //                       </div>
      //                   </div>
      //               </div>
      //           </div>
      //       )} */}


            {/* {showDelete && selectedBook &&(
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
      } */}

      {/* {showEdite && selectedBook && (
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
)} */} 
 </div>


      


           
  );
}

export default Borrow