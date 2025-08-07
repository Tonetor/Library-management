import { useState } from "react";
import { useUserStore } from "../store/userStore";
import { useEffect } from "react";

function Staff() {
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    role: "",
    password: "",
    confirmPassword: "",
  });

  
     // console.log("User:", user);
     const userStore = useUserStore((state) => state);
     const [searchQuery, setSearchQuery] = useState("");
     const [error, setError] = useState("");
   


   useEffect(() => {
           const fetchUsers = async () => {
               const result = await userStore.users(); // Call the fetch function
               if (!result.success) {
                   console.error("Failed to fetch users:", userStore.error);
               }
              
           };
           fetchUsers();
       }, []);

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
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      // setIsLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long");
      // setIsLoading(false);
      return;
    }
    

    const user = await userStore.staffRegistration({
      username: formData.username,
      email: formData.email,
      role: formData.role,
      password: formData.password,
    });

    

  if (user?.success) {
    setShowModal(false);
    setFormData({
  username: "",
  email: "",
  role: "",
  password: "",
  confirmPassword: "",
});

    }
    else {
      setError(userStore.error || "An error occurred during registration.");
    }

   

  };

const filteredUsers = userStore.usersList?.filter(user =>
    user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.role.toLowerCase().includes(searchQuery.toLowerCase())
  );
  return (
    <div className="lg:p-1 sm:px-6 mb-2">
      <div className="flex justify-between">
        <div className="">
          <div className="font-bold text-4xl">Staff Management</div>
          <div className="text-gray-500">Manage library staff and administrators (Admin Only)

Add Staff
</div>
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
            <span>Add Staff</span>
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
             alue={searchQuery}
          onChange={handleSearchChange}
          />
          </div>
        </div>



             <div className="grid grid-cols-3 gap-6 mt-5">
                     {filteredUsers && filteredUsers.map((user) => (
            <div className="bg-white rounded-lg border-gray-300 border-1 p-6">
                <div className="flex justify-end">
            

                    <div key={user.id}>
                      {user.role === "admin" ? (
                        <div className="bg-red-500 flex items-center text-white h-6 px-3 py-1 rounded-3xl text-[12px] font-bold tracking-wider">
                          {user.role}
                        </div>
                      ) : (
                        <div className="bg-black flex items-center text-white h-6 px-3 py-1 rounded-3xl text-[12px] font-bold tracking-wider">
                          {user.role}
                        </div>
                      )}
                    </div>
                </div>

                <div className="flex flex-col text-sm mt-4 gap-2">
                        <div>
                            <span className="text-gray-700">User Name:</span> 
                            <span className="text-gray-500"> {user.username}</span>
                        </div>
                        <div>
                            <span className="text-gray-700">Role:</span> 
                            <span className="text-gray-500"> {user.role}</span>
                        </div>
                        <div>
                            <span className="text-gray-700">Email:</span> 
                            <span className="text-gray-500"> {user.email}</span>
                        </div>
                    </div>

                

            </div>))}</div>


      {showModal && (
        <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-10 bg-black/80" onClick={() => setShowModal(false)}>
          <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between itmes-center">
              <h2 className="text-xl font-bold ">Add New Staff Member</h2>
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
                <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                <input 
                name="username"
                id="username"
                type="text" 
                className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                placeholder="Enter username" 
                value={formData.username}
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
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleChange}/>
              </div>
       
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                <select
                name="role"
                id="role" 
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                value={formData.role}
                onChange={handleChange}>
                <option value="librarian" className="bg-white text-black active:bg-black active:text-white hover:bg-gray-100 cursor-pointer m-1 selected">Librarian</option>
                <option value="admin" className="bg-white text-black active:bg-black active:text-white hover:bg-gray-100 cursor-pointer m-1">Administrator</option>
                
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input 
                name="password"
                id="password"
                type="password" 
                className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}/>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                <input 
                name="confirmPassword"
                id="confirmPassword"
                type="password" 
                className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                placeholder="Confirm password" 
                value={formData.confirmPassword}
                onChange={handleChange}/>
              </div>
              <div className="flex justify-end gap-2">
              <button type="button" className="w-20 hover:bg-gray-50 text-black border-1 border-black/5 py-2 rounded-md cursor-pointer" onClick={() => setShowModal(false)}>Cancel</button>
              <button type="submit" className="w-30 bg-black hover:bg-black/75 active:bg-black/40 text-white py-2 rounded-md cursor-pointer">Creat Member</button>
              </div>
              
            </form>
          </div>
        </div>
      )}
            </div>
)
}
export default Staff