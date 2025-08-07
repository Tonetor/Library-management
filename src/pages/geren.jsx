import { useState } from "react";
import { useUserStore } from "../store/userStore";
import { useEffect } from "react";
import api from "../utils/api";

function Geren() {
  const [showModal, setShowModal] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
  });

  
     // console.log("User:", user);
     const userStore = useUserStore((state) => state);
     const [searchQuery, setSearchQuery] = useState("");
     const [error, setError] = useState("");
   


   useEffect(() => {
    const token = localStorage.getItem("token");
  if (token) {
    useUserStore.setState({ isAuthenticated: true });
  }
    const fetchGeners = async () => {
        const result = await userStore.gerens(); // Call the fetch function
        if (!result.success) {
            console.error("Failed to fetch geners:", userStore.error);
        }
        console.log(result);
    };

    fetchGeners();
}, []); // Include userStore in the dependency array

      const handleSearchChange = (e) => {
    setSearchQuery(e.target.value); // Update search query
  };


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

    // Basic validation

    if (formData.name.length < 2) {
      setError("Geren must be at least 2 characters long");
      // setIsLoading(false);
      return;
    }

    if (!userStore.isAuthenticated) {
        setError("You must be logged in to create a genre.");
        return;
    }
    

    const user = await userStore.geren({
      name: formData.name,
    });

  if (user?.success) {
    setShowModal(false);
    setFormData({
  name: "",
});
  await userStore.gerens();

    }
    else {
      setError(userStore.error || "An error occurred during registration.");
    }

  };

 
  

  const deleteGenre = async (id) => {
  try {
    // Replace with your API endpoint
    const response = await api.delete(`/genres/${id}`);
    
    if (response.status === 200) {
      // Update state to reflect the deletion
      setGenres(genres.filter(genre => genre.id !== id));
      console.log("Genre deleted successfully");
      
    } else {
      console.error("Failed to delete genre:", response.data);
    }
  } catch (error) {
    console.error("Error deleting genre:", error);
  }
};

  const handleUpdateGeren = async () => {

    // Assuming selectedGenre contains the genre to update
    const updatedData = {
        name: formData.name, // Use the updated name from formData
    };

    try {
        const response = await api.patch(`/genres/${selectedGenre.id}`, updatedData);
        

        if (response.status === 200) {
            // Update the local store or state with the new genre name
            userStore.setGenresList((prevGenres) =>
                prevGenres.map((genre) =>
                    genre.id === selectedGenre.id ? { ...genre, name: formData.name } : genre
                )
            );
            console.log(genre.name);
            setShowEdit(false); // Close the edit modal
            setFormData({ name: "" }); // Reset form data
            setSelectedGenre(null);
            
            return;
        } else {
            setError("Failed to update genre.");
        }
    } catch (error) {
        console.error("Error updating genre:", error);
        
        const msg =
    err.response?.data?.message ||
    err.response?.data?.error ||
    "An unexpected error occurred";
  setError(msg);
    }
};




const filteredUsers = userStore.genresList?.filter(gerens =>
    gerens.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    gerens.id.toString().includes(searchQuery)
  );
  return (
    <div className="lg:p-1 sm:px-6 mb-2">
      <div className="flex justify-between">
        <div className="">
          <div className="font-bold text-4xl">Genres </div>
          <div className="text-gray-500">Manage book genres (Admin Only)</div>
        </div>
        <div
          className="rounded-md flex h-10 border-1 bg-black p-3 hover:bg-black/70 text-white cursor-pointer "
          onClick={() => setShowModal(true)}
        >
          <div className="font-medium text-sm flex items-center gap-3 ">
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" className="w-4 h-4" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentcolor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </span>
            <span>Add Genre</span>
          </div>
        </div>
      </div>

      <div class="mt-5 relative z-0">
  <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
    <svg class="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="#000">
      <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd" />
    </svg>
  </div>
            <div><input 
            type="text" 
            placeholder="Search book by username, email, or role..." 
            className="w-full pl-10 pr-4 py-2 border bg-white rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2"
            value={searchQuery}
            onChange={handleSearchChange}
          />
          </div>
        </div>



             <div className="grid grid-cols-3 gap-6 mt-5">
                     {filteredUsers && filteredUsers.map((gener) => (
            <div key={gener.id} className="bg-white rounded-lg border-gray-300 border-1 p-6">
 

                <div className="flex flex-col text-sm mt-4 gap-2">
                        <div className="flex justify-between">
                         <div className="flex flex-col gap-3"> 
                          <span className="text-xl font-medium"> {gener.name}</span>
                         </div>
                          <div className="flex gap-2"> 
                            <button className="border-gray-200 border-1 rounded py-2 px-2.5 cursor-pointer hover:bg-gray-100" 
                            onClick={() => 
                            {setShowEdit(true);
                              setSelectedGenre(gener);
                            }
                            }><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4">
                    <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                    </svg>
                    </button>

                    <button className="border-gray-200 border-1 rounded py-2 px-2.5 cursor-pointer hover:bg-gray-100" 
                    onClick={() => {
                              setShowDelete(true); 
                              setSelectedGenre(gener);}}><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4">
                    <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                    </svg>
                    </button>
                            
                          </div>                            
                        </div>
                        <div><span className="text-gray-500 text-sm">Gerend ID: {gener.id}</span></div>
                       
                    </div>

            </div>
          ))}
            </div>


      {showModal && (
        <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-10 bg-black/80" onClick={() => setShowModal(false)}>
          <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between itmes-center">
              <h2 className="text-xl font-bold ">Add New Geren</h2>
              <button
                className="text-red-500 hover:text-gray-700 cursor-pointer text-xl font-medium mt-0"
                onClick={() => setShowModal(false)}
                type="button"
              >
                x
              </button>
            </div>
            <p className="text-gray-500 mb-4">Enter the details for the new staff member.</p>
           
            <form onSubmit={handleSubmit}>
                {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
              {error}
            </div>
          )}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Geren Name:</label>
                <input 
                name="name"
                id="name"
                type="text" 
                className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                placeholder="Enter geren name" 
                value={formData.name}
                onChange={handleChange} 
                />
              </div>
              
              <div className="flex justify-end gap-2">
              <button type="button" className="w-20 hover:bg-gray-50 text-black border-1 border-black/5 py-2 rounded-md cursor-pointer" onClick={() => setShowModal(false)}>Cancel</button>
              <button type="submit" className="w-30 bg-black hover:bg-black/75 active:bg-black/40 text-white py-2 rounded-md cursor-pointer">Creat Generes</button>
              </div>
              
            </form>
          </div>
        </div>
      )}



      {showEdit && (
        <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-10 bg-black/80" onClick={() => setShowEdit(false)}>
          <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between itmes-center">
              <h2 className="text-xl font-bold ">Edit Genre</h2>
              <button
                className="text-red-500 hover:text-gray-700 cursor-pointer text-xl font-medium mt-0"
                onClick={() => setShowEdit(false)}
                type="button"
              >
                x
              </button>
            </div>
            <p className="text-gray-500 mb-4">Update the genre name below.</p>
           
            <form onSubmit={(e) => { e.preventDefault(); handleUpdateGeren(); updateList;}}>
                {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
              {error}
            </div>
          )}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Geren Name: {selectedGenre.name}</label>
                <input 
                name="name"
                id="name"
                type="text" 
                className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                placeholder="Enter geren name" 
                value={formData.name}
                onChange={handleChange} 
                />
              </div>
              
              <div className="flex justify-end gap-2">
              <button type="button" className="w-20 hover:bg-gray-50 text-black border-1 border-black/5 py-2 rounded-md cursor-pointer" onClick={() => setShowEdit(false)}>Cancel</button>
              <button type="submit" className="w-35 bg-black hover:bg-black/75 active:bg-black/40 text-white py-2 rounded-md cursor-pointer">Update Generes</button>
              </div>
              
            </form>
          </div>
        </div>
      )
      }


      {showDelete && (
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
            
            <p className="text-gray-500 mb-4">Are you sure you want to delete "{selectedGenre.name}"? This action cannot be undone.</p>
        
            <div className="flex justify-end gap-2">
              <button type="button" className="w-20 hover:bg-gray-50 text-black border-1 border-black/5 py-2 rounded-md cursor-pointer" onClick={() => setShowDelete(false)}>Cancel</button>
              <button 
              type="submit" 
              className="w-35 bg-red-500 hover:bg-red-500/75 active:bg-red-500/50 text-white py-2 rounded-md cursor-pointer"
              onClick={async () => { // Declare async here
            // Call the delete function
            await deleteGenre(selectedGenre.id); // Ensure this is awaited
            setShowDelete(false);
            await userStore.gerens(); // Call the geren function
        }}>Delete</button>
              </div>
              </div>
              </div>
        )
      }
            </div>
)
}
export default Geren