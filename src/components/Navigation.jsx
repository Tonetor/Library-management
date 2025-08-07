import { Link, useLocation } from "react-router-dom";
import Cookies from 'js-cookie';
import { useState, useEffect } from "react";
import { useUserStore } from "../store/userStore";



function Navigation() {
   const location = useLocation();
   const [profiles, setProfile] = useState(null);
   const userStore = useUserStore((state) => state);
   
  useEffect(() => {
    
             const fetchUsers = async () => {
                 const result = await userStore.users(); // Call the fetch function
                 if (!result.success) {
                     console.error("Failed to fetch users:", userStore.error);
                 }
                 
             };
             fetchUsers();
            
             const fetchProfile = () => {
            try {
                const storedUser = Cookies.get('user') ? JSON.parse(Cookies.get('user')) : null;
                if (!storedUser) {
                    console.log("No user data found in cookies");
                    return;
                }
                setProfile(storedUser); // Set profile data
                console.log("Profile fetched from cookies:", storedUser);
            } catch (error) {
                console.log("Error parsing user data from cookies:", error);
            }
        };
                fetchProfile();
             
         }, []);
    
        const email = profiles ? profiles.email : ''; // Safely access email

        // console.log("Users:", userStore.usersList);
        
   if (Array.isArray(userStore.usersList)) {
        // Find the user with the matching email
        const matchingUsers = userStore.usersList.filter(user => user.email === email);

        if (matchingUsers.length > 0) {
        
            Cookies.set('profile', JSON.stringify(matchingUsers[0]), { expires: 7 });
            
        } else {
            console.error("No matching user found for email:", email);
        }
    } else {
        console.error("usersList is not an array");
    }
  
    const profile = Cookies.get('profile') ? JSON.parse(Cookies.get('profile')) : null;
    

    const [showModal, setShowModal] = useState(false);

const handleLogout = () => {
    // Clear user session data
    localStorage.removeItem('token'); // Adjust based on your storage method
    // Optionally clear cookies
    Cookies.remove('user');
    Cookies.remove('profile'); // If you're using js-cookie for cookies

    // Redirect to login page
    window.location.href = '/'; // Adjust the path as needed
};

  return (
    <div className="min-h-screen overflow-hidden flex bg-[#F9FAFB]">
     <div className="grid grid-cols-[20%_80%] w-full h-16 fixed">
      
      
      <div className="bg-white font-bold text-[21px] border-1 border-black/6 flex justify-center items-center">Library Manager</div>
      <div className="bg-white border-1 border-black/6 flex justify-end px-5 items-center">
       {profile && (
                        <div className="text-gray-500 p-2 text-sm">Welcome, {profile.username}</div>
                    )}
                    <div>
                        <div
                            className="flex justify-center items-center p-1 rounded-full w-8 h-8 bg-gray-100 text-lg border border-gray-100 font-medium cursor-pointer active:border-black focus:outline-none focus:ring-2 focus:ring-offset-2"
                            onClick={() => setShowModal(!showModal)}
                        >
                            {profile?.username?.toUpperCase().charAt(0)}
                        </div>

                        {showModal && (
                            <div className="fixed top-0 left-0 w-full h-full py-10 z-60" onClick={() => setShowModal(false)}>
                                <div className="absolute right-0 mt-2 px-2 mr-5 bg-white shadow-lg rounded-md">
                                    <div className="flex flex-col w-55 gap-2 mb-2">
                                        <div className="px-2">
                                            <h3 className="text-sm font-semibold">{profile.username}</h3>
                                            <p className="text-xs text-gray-500">{profile.role}</p>
                                        </div>
                                        <div className="bg-gray-400/5 h-0.5 w-full"></div>
                                        <div className="p-2  hover:bg-gray-100 cursor-pointer">
                                            <Link to="/profile" className="flex gap-2 items-center">
                                                <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                          </svg>
                          </span>
                                                <span>Profile</span>
                                            </Link>
                                        </div>
                                        <div className="bg-gray-400/5 h-0.5 w-full"></div>
                                        <button
                                            className="w-full text-left p-2 cursor-pointer hover:bg-gray-100 active:bg-gray-400/10"
                                            onClick={handleLogout}
                                        >
                                            Logout
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
        </div> 
      </div>
     </div>

     <nav className="w-[20%] bg-white h-full mt-16 fixed border-1  border-black/6 flex flex-col p-5 text-xl">
     <div className="text-[16px]">
            <Link to="/dashboard" className={`p-2 rounded ${location.pathname === '/dashboard' ? 'bg-blue-200/60 text-blue-800' : 'hover:bg-gray-50/20 hover:text-black'} cursor-pointer flex gap-3`}
                        aria-current={location.pathname === '/dashboard' ? 'page' : undefined}><span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5">
  <path stroke-linecap="round" stroke-linejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
</svg>
</span> <span>Dashboard</span></Link>
            <Link to="/books" className={`p-2 mt-1 rounded ${location.pathname === '/books' ? 'bg-blue-200/60 text-blue-800' : 'hover:bg-gray-50/20 hover:text-black'} cursor-pointer flex gap-3`}
                        aria-current={location.pathname === '/books' ? 'page' : undefined}><span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5">
  <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
</svg>
</span><span>Books</span></Link>
            <Link to="/borrow" className={`p-2 mt-1  rounded ${location.pathname === '/borrow' ? 'bg-blue-200/60 text-blue-800' : 'hover:bg-gray-50/20 hover:text-black'} cursor-pointer flex gap-3`}
                        aria-current={location.pathname === '/borrow' ? 'page' : undefined}><span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5">
  <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
</svg>
</span><span>Borrow/Return</span></Link>
            <Link to="/members" className={`p-2 mt-1 rounded ${location.pathname === '/members' ? 'bg-blue-200/60 text-blue-800' : 'hover:bg-gray-50/20 hover:text-black'} cursor-pointer flex gap-3`}
                        aria-current={location.pathname === '/members' ? 'page' : undefined}><span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
</svg>
</span><span>Members</span>
</Link>
     <div key={profile?.id}>
        {profile?.role === "admin" ? (
            <div>
            <Link to="/staff" className={`p-2 mt-1 rounded ${location.pathname === '/staff' ? 'bg-blue-200/60 text-blue-800' : 'hover:bg-gray-50/20 hover:text-black'} cursor-pointer flex gap-3`}
                        aria-current={location.pathname === '/staff' ? 'page' : undefined}><span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5">
  <path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
</svg>
</span><span>Staff</span></Link>

         

            <Link to="/report" className={`p-2 mt-1 rounded ${location.pathname === '/report' ? 'bg-blue-200/60 text-blue-800' : 'hover:bg-gray-50/20 hover:text-black'} cursor-pointer flex gap-3`}
                        aria-current={location.pathname === '/report' ? 'page' : undefined}><span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chart-bar-icon lucide-chart-bar">
  <path d="M21 21h-16a2 2 0 0 1 -2-2V3"/> 
  <path d="M8 14v3"/> 
  <path d="M13 7v10"/>
  <path d="M18 10v6"/>  
</svg></span>
<span>Reports</span></Link>
   
       
        
      
            <Link to="/geren" className={`p-2 mt-1   ${location.pathname === '/geren' ? 'bg-blue-200/60 text-blue-800' : 'hover:bg-gray-50/20 hover:text-black'} cursor-pointer flex gap-2`}
                        aria-current={location.pathname === '/geren' ? 'page' : undefined}><span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5">
  <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z" />
  <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6Z" />
</svg>
</span><span>Genres</span></Link>
</div>
        ):(<div></div>)}</div></div>
         
     </nav>
     </div>


  );
}

export default Navigation;
