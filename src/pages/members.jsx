import { useEffect, useState } from "react";
import api from "../utils/api"; 
import { useUserStore } from "../store/userStore"; 
function Members() {
  const [members, setMembers] = useState([]); 
  const [selectedMembers, setSelectedMembers] = useState(null);
  const [showModal, setShowModal] = useState(false); 
  const [showDetail, setShowDetail] = useState(false); 
  const [showDelete, setShowDelete] = useState(false); 
  const [showEdite, setShowEdite] = useState(false); 
  const [error, setError] = useState("");
  // const [selectedBook, setSelectedBook] = useState(null); 
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  // const [error, setError] = useState(""); 
  const [searchQuery, setSearchQuery] = useState(""); // State for search query

  const userStore = useUserStore((state) => state);
  
  const today = new Date().toISOString().split('T')[0];


  const loadMembers = async () => {
      try {
        const response = await api.get("/members");
        if (response.status === 200) {
          setMembers(response.data);

        } else {
          console.error("Unexpected status:", response.status);
        }
      } catch (err) {
        console.error("Failed to load books:", err);
        console.log("tenager");
      }
    };
  useEffect(() => {
    loadMembers();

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
    const responses = await userStore.members({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      join_date: today,
    });
 
    if (responses?.success) {
      setShowModal(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
      });
       await loadMembers();
    } else {
      setError(userStore.error || "An error occurred during registration.");
    }
  };

  const filteredMembers = members.filter(members =>
    members.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    members.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    members.phone.toString().includes(searchQuery)
  );


  const deleteMember = async (id) => {
  try {
    // Replace with your API endpoint
    const response = await api.delete(`/members/${id}`);
    
    if (response.status === 200) {
      // Update state to reflect the deletion
      setGenres(members.filter(genre => members.id !== id));
      console.log("Member deleted successfully");
      
    } else {
      console.error("Failed to delete member:", response.data);
    }
  } catch (error) {
    console.error("Error deleting member:", error);
  }
};

// // Assuming selectedBook is set when the user selects a book to edit
const handleUpdateMember = async (e) => {
    e.preventDefault(); // Prevent default form submission
    setError("");

    const updatedData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
    };

    try {
        const response = await api.patch(`/members/${selectedMembers.id}`, updatedData);
        console.log(updatedData);
        if (response.status === 200) {
            setMembers(members.map(member => 
                member.id === selectedMembers.id ? { ...member, ...updatedData } : member
            ));
            setFormData({ name: "", email: "", phone: "" }); // Reset form
            setShowEdite(false); // Close the modal
        } else {
            setError("Failed to update member.");
        }
    } catch (error) {
        console.error("Error updating member:", error);
        const msg = error.response?.data?.message || "An unexpected error occurred";
        setError(msg);
    }
};

  return (
    <div className="lg:p-1 sm:px-6">
      <div className="flex justify-between">
        <div>
          <div className="font-bold text-4xl">Members</div>
          <div className="text-gray-500">Manage library members</div>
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
        
        {filteredMembers.map((members) => (
          <div key={members.id} className="bg-white rounded-lg border-gray-300 border-1 p-6">
            <div  className="flex justify-between">
              <div>
                <div className="text-lg font-bold">{members.name.toUpperCase()}</div>
                <div className="text-sm text-gray-500">{members.email}</div>
              </div>

              {members.id === 0 ? (
                <div className="bg-gray-100 text-black flex justify-center flex-wrap w-20 items-center h-6 px-2 py-1 rounded-3xl text-[12px] font-bold tracking-wider">
                  {members.id} active
                </div>
              ) : (
                <div className="bg-black flex justify-center flex-wrap w-20 items-center text-white h-6 px-3 py-1 rounded-3xl text-[12px] font-bold tracking-wider">
                  {members.id} active
                </div>
              )}
            </div>

            <div className="flex flex-col text-sm mt-4 gap-2">
              <div className="flex gap-2">
                <span className="text-gray-700 font-medium">Phone:</span> 
                <span className="text-gray-500">{members.phone}</span>
              </div>
              <div className="flex gap-2">
                <span className="text-gray-700 font-medium">Joined:</span> 
                <span className="text-gray-500">{members.join_date}</span>
              </div>
              <div className="flex gap-2">
                <span className="text-gray-700 font-medium">Active Borrows:</span> 
                <span className="text-gray-500">{members.name}</span>
              </div>
            </div>

            <div className="flex justify-end gap-2"> 
                            <button className="border-gray-200 border-1 rounded py-2 px-2.5 cursor-pointer hover:bg-gray-100" 
                            onClick={() =>{
                                setShowDetail(true);
                                setSelectedMembers(members);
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
                                setSelectedMembers(members);
                            }                            
                            }>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4">
                    <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                    </svg>
                    </button>

                    <button className="border-gray-200 border-1 rounded py-2 px-2.5 cursor-pointer hover:bg-gray-100" 
                    onClick={() =>{
                                setShowDelete(true);
                                setSelectedMembers(members);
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
              <h2 className="text-xl font-bold">Add New Member</h2>
              <button className="text-red-500 hover:text-gray-700 cursor-pointer text-xl font-medium mt-0" onClick={() => setShowModal(false)} type="button">x</button>
            </div>
            <p className="text-gray-500 mb-4">Enter the details for the new member.</p>
           
            <form onSubmit={handleSubmit}>
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
                  {error}
                </div>
              )}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input 
                  name="name"
                  id="name"
                  type="text" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                  placeholder="Enter full Name" 
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input 
                  name="email"
                  id="email"
                  type="email" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                  placeholder="Enter Email Address"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input 
                  name="phone"
                  id="phone"
                  type="tel"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />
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

        {showDetail && selectedMembers && (
                <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-10 bg-black/80" onClick={() => setShowDetail(false)}>
                    <div className="bg-white p-6 rounded-lg shadow-lg w-[50%] max-w-md" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold">{selectedMembers.name.toUpperCase([0])}</h2>
                            <button className="text-red-500 hover:text-gray-700 cursor-pointer text-xl font-medium mt-0" onClick={() => setShowDetail(false)} type="button">x</button>
                        </div>
                        <p className="text-gray-700 mb-4">Member Details</p>
                        <div className="mt-4 flex flex-col gap-3 text-lg">
                            <div className="grid grid-cols-2 ">
                                <div className="col-span w-[30%}">Name:</div>
                                <div className="col-span w-[70%} text-gray-500">{selectedMembers.name}</div>
                            </div>
                            <div className="grid grid-cols-2 ">
                                <div className="col-span w-[30%}">Email:</div>
                                <div className="col-span w-[70%} items-center flex text-gray-500">
                                <spa>{selectedMembers.email}</spa></div>
                            </div>
                            <div className="grid grid-cols-2 ">
                                <div className="col-span w-[30%}">Phone:</div>
                                <div className="col-span w-[70%} text-gray-500">{selectedMembers.phone}</div>
                            </div>
                            <div className="grid grid-cols-2 ">
                                <div className="col-span w-[30%}">Active Borrows:</div>

                                {selectedMembers.id === 0 ? (
                                    <div className="bg-gray-100 text-black flex justify-center flex-wrap w-20 items-center h-6 px-2 py-1 rounded-3xl text-[12px] font-bold tracking-wider">
                                      {selectedMembers.id} active
                                    </div>
                                  ) : (
                                    <div className="bg-black flex justify-center flex-wrap w-20 items-center text-white h-6 px-3 py-1 rounded-3xl text-[12px] font-bold tracking-wider">
                                      {selectedMembers.id} active
                                    </div>
                                  )}
                            </div>
                        </div>
                    </div>
                </div>
            )}


            {showDelete && selectedMembers &&(
        <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-10 bg-black/80" onClick={() => setShowDelete(false)}>
          <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between itmes-center">
              <h2 className="text-xl font-bold ">Delete Member</h2>
              <button
                className="text-red-500 hover:text-gray-700 cursor-pointer text-xl font-medium mt-0"
                onClick={() => setShowDelete(false)}
                type="button"
              >
                x
              </button>
            </div>
            
            <p className="text-gray-500 mb-4">Are you sure you want to delete "{selectedMembers.name}"? This action cannot be undone.</p>
        
            <div className="flex justify-end gap-2">
              <button type="button" className="w-20 hover:bg-gray-50 text-black border-1 border-black/5 py-2 rounded-md cursor-pointer" onClick={() => setShowDelete(false)}>Cancel</button>
              <button 
              type="submit" 
              className="w-35 bg-red-500 hover:bg-red-500/75 active:bg-red-500/50 text-white py-2 rounded-md cursor-pointer"
              onClick={async () => { // Declare async here
            // Call the delete function
            await deleteMember(selectedMembers.id); // Ensure this is awaited
            setShowDelete(false);
            await loadMembers(); // Call the geren function
        }}>Delete</button>
              </div>
              </div>
              </div>
        )
      } 

      {showEdite && selectedMembers && (
    <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-10 bg-black/80" onClick={() => setShowEdite(false)}>
        <div key={selectedMembers.id} className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">Edit Members</h2>
                <button className="text-red-500 hover:text-gray-700 cursor-pointer text-xl font-medium mt-0" onClick={() => setShowEdite(false)} type="button">x</button>
            </div>
            <p className="text-gray-500 mb-4">Edit the details for the book.</p>
           
            <form onSubmit={handleUpdateMember}>
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
                  {error}
                </div>
              )}

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input 
                  name="name"
                  id="name"
                  type="text" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                  placeholder="Enter full Name" 
                  value={formData.name || selectedMembers.name}
                  onChange={handleChange}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input 
                  name="email"
                  id="email"
                  type="email" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                  placeholder="Enter Email Address"
                  value={formData.email || selectedMembers.email}
                  onChange={handleChange}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input 
                  name="phone"
                  id="phone"
                  type="tel"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                  placeholder="Enter phone number"
                  value={formData.phone || selectedMembers.phone}
                  onChange={handleChange}
                />
              </div>
                <div className="flex justify-end gap-2">
                    <button type="button" className="w-20 hover:bg-gray-50 text-black border-1 border-black/5 py-2 rounded-md cursor-pointer" onClick={() => setShowEdite(false)}>Cancel</button>
                    <button type="submit" className="w-30 bg-black hover:bg-black/75 active:bg-black/40 text-white py-2 rounded-md cursor-pointer">Update Member</button>
                </div>
            </form>
        </div>
    </div>
)} 
                </div>
)
}
export default Members