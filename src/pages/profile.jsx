import Cookies from 'js-cookie';
function Profile() {
    const profile = Cookies.get('profile') ? JSON.parse(Cookies.get('profile')) : null;
    console.log(profile);
  return (

    <div className="h-screen">
        <div className="mb-4 px-2">
        <h1 className="text-3xl font-bold">Profile</h1>
        <p className="text-gray-500 text-[16px]">View your account information and permissions</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm w-[60%]">
            <div key={profile?.id}>
        {profile?.role === "admin" ? (
            <div className="flex items-center gap-4">
                <div className="rounded-full bg-blue-100 w-16 h-16 flex items-center justify-center">
                <span><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2185C9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield w-9 h-9 mr-1">
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg></span>
            </div>
            <div className="flex flex-col gap-2">
                <p className="text-lg font-bold">{profile.username}</p>
                <div className="flex items-center px-2 justify-center text-sm font-medium rounded-xl bg-red-600 text-white">{profile.role.toUpperCase()}</div>
            </div>
            </div>
        ):(
            <div className="flex items-center gap-4">
                <div className="rounded-full bg-blue-100 w-16 h-16 flex items-center text-blue-700 justify-center">
                <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-7">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                          </svg>
                          </span>
            </div>
            <div className="flex flex-col gap-2">
                <p className="text-lg font-bold">{profile.username}</p>
                <div className="flex items-center justify-center px-2 text-sm font-medium rounded-xl bg-black text-white">{profile.role.toUpperCase()}</div>
            </div>
            </div>
        )}</div>

            <div className="mt-6">
                <h2 className="font-medium text-lg ">Basic Information</h2>

                <div className="mt-4 py-2 px-3 rounded-2xl flex items-center gap-4 bg-gray-50">
                    <div><span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="#7E7E7E" class="size-5">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                          </svg>
                          </span></div>
                    <div className="flex flex-col">
                        <p className="text-gray-700">Username</p>
                        <p className="">{profile.username}</p>
                </div>
            </div>

            <div className="mt-4 py-2 px-3 rounded-2xl flex items-center gap-4 bg-gray-50">
                    <div><span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="#7E7E7E" class="size-5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Zm0 0c0 1.657 1.007 3 2.25 3S21 13.657 21 12a9 9 0 1 0-2.636 6.364M16.5 12V8.25" />
                        </svg></span>
                    </div>
                    <div className="flex flex-col">
                        <p className="text-gray-700">Email Address</p>
                        <p className="">{profile.email}</p>
                </div>
            </div>

            <div className="mt-4 py-2 px-3 rounded-2xl flex items-center gap-4 bg-gray-50">
                    <div><span><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7E7E7E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield w-6 h-6 mr-1">
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg></span></div>
                    <div className="flex flex-col">
                        <p className="text-gray-700">Role</p>
                        <p className="">{profile.role}</p>
                </div>
            </div>
      
      
    </div>
    </div>


    <div className="bg-white mt-5 p-6 rounded-lg shadow-sm w-[60%]">
        <h2 className="font-medium text-xl ">Permissions & Access</h2>
        <p className="text-gray-500 text-[16px]">Your current role permissions</p>
    
    <div key={profile?.id}>
        {profile?.role === "admin" ? (
            <div className="mt-4">

    <div className="py-1 text-green-600 flex items-center gap-2">
                    <div><span><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield w-4 h-4 mr-1">
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg></span></div>
                    <div>
                        <p>Full system administration access</p>
                </div>
            </div>

    <div className="py-1 text-green-600 flex items-center gap-2">
                    <div><span><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield w-4 h-4 mr-1">
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg></span></div>
                    <div>
                        <p>Manage all books, members, and genres</p>
                </div>
            </div>
    
    <div className="py-1 text-green-600 flex items-center gap-2">
                    <div><span><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield w-4 h-4 mr-1">
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg></span></div>
                    <div>
                        <p>Delete records and manage staff</p>
                </div>
            </div>
    
    <div className="py-1 text-green-600 flex items-center gap-2">
                    <div><span><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield w-4 h-4 mr-1">
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg></span></div>
                    <div>
                        <p>Access all reports and analytics</p>
                </div>
            </div>
    </div>
        ):(
            <div className="mt-4">
                <div className="py-1 text-blue-600 flex items-center gap-2">
                    <div><span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-4">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                          </svg>
                          </span></div>
                    <div>
                        <p>Manage books and members</p>
                </div>
            </div>

            <div className="py-1 text-blue-600 flex items-center gap-2">
                    <div><span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-4">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                          </svg>
                          </span></div>
                    <div>
                        <p>Handle borrow/return operations</p>
                </div>
            </div>

            <div className="py-1 text-blue-600 flex items-center gap-2">
                    <div><span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-4">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                          </svg>
                          </span></div>
                    <div>
                        <p>View basic reports</p>
                </div>
            </div>

            <div className="py-1 text-gray-400 flex items-center gap-2">
                    <div><span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-4">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                          </svg>
                          </span></div>
                    <div>
                        <p>Cannot delete records or manage genres</p>
                </div>
            </div>


            </div>
                )}
                </div>       

     </div>
    </div>
  );
}
export default Profile;