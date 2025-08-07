import { Link} from "react-router-dom";
import Cookies from 'js-cookie';
function Dashboard(){
    const profile = Cookies.get('profile') ? JSON.parse(Cookies.get('profile')) : null;
    return(
        <div className="lg:p-1 sm:px-6">
            <div key={profile?.id}>
        {profile?.role === "admin" ? (
            <div className="flex gap-2 items-center">
                
        <div className="font-bold text-3xl">Admin Dashboard</div>
        
        <div className="font-bold text-[12px] h-5 flex gap-1 px-2 rounded-2xl bg-red-600 text-white items-center hover:bg-red-600/60">
            <span><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield w-3 h-3 mr-1">
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg></span>
            <span>ADMINISTRATOR</span></div>
            
        </div>
        ):(
            <div className="flex gap-2 items-center">
                
        <div className="font-bold text-3xl">Librarian Dashboard
</div>
        
        <div className="font-bold text-[12px] h-5 flex gap-1 px-2 rounded-2xl bg-black text-white items-center hover:bg-red-600/60">
            <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                          </svg>
                          </span>
            <span>Librarian</span></div>
            
        </div>
        )}</div>

        <div className="text-gray-600">Full system access - Manage all library operations</div>

<div key={profile?.id}>
        {profile?.role === "admin" ? (
        <div className="my-6 bg-red-50 p-3 rounded h-24 shadow-red-300 shadow-sm w-full grid grid-cols-[5%_95%]">
            
            <div className="flex justify-center items-center"><svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#DC2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield h-8 w-8 text-red-600"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg>
            </div>
          
          
            <div className="py-4">               
                <div className="text-red-900 font-bold tracking-wide">Administrator Access</div>
                <div className="text-red-600">You have full system privileges including delete operations, genre management, and staff administration.</div>
            </div>
            
        </div>
    ):(

        <div className="my-6 bg-green-50 p-3 rounded h-24 shadow-green-300 shadow-sm w-full grid grid-cols-[5%_95%]">
            
            <div className="flex justify-center items-center"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="#266025" class="size-6">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                          </svg>
            </div>
          
          
            <div className="py-4">               
                <div className="text-green-900 font-bold tracking-wide">Librarian Access</div>
                <div className="text-c-600 text-green-700">You have full system privileges including delete operations, genre management, and staff administration.</div>
            </div>
            
        </div>

    )}</div>


        <div className="grid grid-cols-4 gap-6 w-full">
            <div className="rounded w-67 shadow-sm p-5 bg-white">
                <div className="font-medium flex justify-between">
                    <span>Total Books</span>
                    <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" className="w-4.5 h-4.5" viewBox="0 0 24 24" stroke-width="1.25" stroke="currentColor" class="size-4">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" /></svg></span>
                </div>
                <div className="text-2xl font-bold mt-1">1250</div>
                <div className="text-gray-400 text-[12px]">All books in system</div>
            </div>

            <div className="rounded w-67 shadow-sm p-5 bg-white">
                <div className="font-medium flex justify-between">
                    <span>Total Members</span>
                    <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" className="w-4.5 h-4.5" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" /></svg></span>
                </div>
                <div className="text-2xl font-bold mt-1">340</div>
            </div>


            <div className="rounded w-67 shadow-sm p-5 bg-white">
                <div className="font-medium flex justify-between">
                    <span>Active Borrows</span>
                    <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" className="w-4 h-4" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" /></svg></span>
                </div>
                <div className="text-2 xl font-bold mt-1">1250</div>
            </div>

            <div className="rounded w-67 shadow-sm p-5 bg-white">
                <div className="font-medium flex justify-between ">
                    <span>Overdue Books</span>
                    <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" className="w-4 h-4" viewBox="0 0 24 24" stroke-width="1.5" stroke="red" class="size-4">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" /></svg></span>
                </div>
                <div className="text-2xl font-bold mt-1 text-red-600">1250</div>
            </div>

        </div>


        <div className="rounded mt-8 bg-white p-5 shadow-sm w-full">
            <div className="font-bold text-2xl">Quick Action</div>
            <div className="text-gray-500">Administrative and library operations</div>

            <div className="grid grid-cols-4 gap-4 w-full pr-5 py-8">


                <div className="rounded w-67 border-1 border-black/10 p-3 bg-black hover:bg-black/80 cursor-pointer">
                    
                        <Link to="/borrow" className="font-medium text-sm flex gap-1 flex-col items-center text-white"><svg xmlns="http://www.w3.org/2000/svg" fill="none" className="w-4.5 h-4.5" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-6">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" /></svg>
                        <span>Borrow Books</span></Link>
                    
                </div>


                <div className="rounded w-67 border-1 border-black/10 p-3 hover:bg-black/3 cursor-pointer bg-white">
                    <Link to="/borrow" className="font-medium text-sm  flex flex-col items-center gap-1"><svg xmlns="http://www.w3.org/2000/svg" fill="none" className="w-4.5 h-4.5" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-6">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" /></svg>
                        <span>Return Books</span>
                    </Link>
                </div>


                <div className="rounded w-67 border-1 border-black/10 p-3 hover:bg-black/3 cursor-pointer bg-white">
                    <Link to="/members" className="font-medium text-sm  flex flex-col items-center gap-1">
                        <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" className="w-4 h-4" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg></span>
                        <span>Add Member</span>
                    </Link>
                </div>


                <div className="rounded w-67 border-1 border-black/10 p-3 hover:bg-black/3 cursor-pointer bg-white">
                    <Link to="/books" className="font-medium text-sm flex flex-col items-center gap-1">
                        <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" className="w-4 h-4" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentcolor" class="size-6">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg></span>
                        <span>Add Book</span>
                    </Link>
                </div>

            <div key={profile?.id}>
        {profile?.role === "admin" ? (

                <div className="rounded w-67 border-1 bg-red-50 border-red-100 p-3 hover:bg-red-100 cursor-pointer text-red-800 hover:text-black">
                    <Link to="/geners" className="font-medium text-sm flex flex-col items-center gap-1">
                        <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" className="w-4 h-4" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
                        <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg></span>
                        <span>Manage Geners</span>
                    </Link>
                </div>
                ):(<div></div>)}</div>
        

                <div key={profile?.id}>
        {profile?.role === "admin" ? (
                <div className="rounded w-67 border-1 bg-red-50 border-red-100 p-3 hover:bg-red-100 hover:text-black cursor-pointer text-red-800">
                    <Link to="/reports" className="font-medium text-sm flex flex-col items-center gap-1s"><span><svg xmlns="http://www.w3.org/2000/svg" fill="none" className="w-3 h-3" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M21 21h-16a2 2 0 0 1 -2-2V3 M8 14v3 M13 7v10 M18 10v6"/></svg></span>
                    <span>Admin Reports</span></Link>
                </div>
                ):(<div></div>)}</div>
            </div>
        </div>


        <div className="rounded mt-8 bg-white p-5 shadow-sm w-full">
            <div className="font-bold text-2xl">Recent Activity</div>
            <div className="text-gray-500">System-wide borrow and return operations</div>

            <div className="flex flex-col gap-4 mt-5">


                <div className="rounded w-full p-3 bg-blue-50/40">
                    <div className="text-sm flex gap-3 items-center ">
                        <div className="text-blue-800 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-4">
                            <path fill-rule="evenodd" d="M13.2 2.24a.75.75 0 0 0 .04 1.06l2.1 1.95H6.75a.75.75 0 0 0 0 1.5h8.59l-2.1 1.95a.75.75 0 1 0 1.02 1.1l3.5-3.25a.75.75 0 0 0 0-1.1l-3.5-3.25a.75.75 0 0 0-1.06.04Zm-6.4 8a.75.75 0 0 0-1.06-.04l-3.5 3.25a.75.75 0 0 0 0 1.1l3.5 3.25a.75.75 0 1 0 1.02-1.1l-2.1-1.95h8.59a.75.75 0 0 0 0-1.5H4.66l2.1-1.95a.75.75 0 0 0 .04-1.06Z" clip-rule="evenodd" /></svg>
                        </div>
                        <div>
                            <p className="font-medium">Borrowed: The Great Gatsby</p>
                            <p className="text-gray-500 text-[12px]">Member: John Smith • 1/6/2024</p>
                        </div>
                    </div>
                </div>

                <div className="rounded w-full p-3 bg-green-50/40">
                    <div className="text-sm flex gap-3 items-center ">
                        <div className="text-green-800 h-8 w-8 rounded-full bg-green-100 flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-4">
                            <path fill-rule="evenodd" d="M13.2 2.24a.75.75 0 0 0 .04 1.06l2.1 1.95H6.75a.75.75 0 0 0 0 1.5h8.59l-2.1 1.95a.75.75 0 1 0 1.02 1.1l3.5-3.25a.75.75 0 0 0 0-1.1l-3.5-3.25a.75.75 0 0 0-1.06.04Zm-6.4 8a.75.75 0 0 0-1.06-.04l-3.5 3.25a.75.75 0 0 0 0 1.1l3.5 3.25a.75.75 0 1 0 1.02-1.1l-2.1-1.95h8.59a.75.75 0 0 0 0-1.5H4.66l2.1-1.95a.75.75 0 0 0 .04-1.06Z" clip-rule="evenodd" /></svg>
                        </div>
                        <div>
                            <p className="font-medium">Returned: To Kill a Mockingbird</p>
                            <p className="text-gray-500 text-[12px]">Member: Jane Doe • 1/6/2024</p>
                        </div>
                    </div>
                </div>

                <div className="rounded w-full p-3 bg-blue-50/40">
                    <div className="text-sm flex gap-3 items-center ">
                        <div className="text-blue-800 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-4">
                            <path fill-rule="evenodd" d="M13.2 2.24a.75.75 0 0 0 .04 1.06l2.1 1.95H6.75a.75.75 0 0 0 0 1.5h8.59l-2.1 1.95a.75.75 0 1 0 1.02 1.1l3.5-3.25a.75.75 0 0 0 0-1.1l-3.5-3.25a.75.75 0 0 0-1.06.04Zm-6.4 8a.75.75 0 0 0-1.06-.04l-3.5 3.25a.75.75 0 0 0 0 1.1l3.5 3.25a.75.75 0 1 0 1.02-1.1l-2.1-1.95h8.59a.75.75 0 0 0 0-1.5H4.66l2.1-1.95a.75.75 0 0 0 .04-1.06Z" clip-rule="evenodd" /></svg>
                        </div>
                        <div>
                            <p className="font-medium">Borrowed: 1984</p>
                            <p className="text-gray-500 text-[12px]">Member: Bob Johnson • 1/5/2024</p>
                        </div>
                    </div>
                </div>

                <div className="rounded w-full p-3 bg-green-50/40">
                    <div className="text-sm flex gap-3 items-center ">
                        <div className="text-green-800 h-8 w-8 rounded-full bg-green-100 flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-4">
                            <path fill-rule="evenodd" d="M13.2 2.24a.75.75 0 0 0 .04 1.06l2.1 1.95H6.75a.75.75 0 0 0 0 1.5h8.59l-2.1 1.95a.75.75 0 1 0 1.02 1.1l3.5-3.25a.75.75 0 0 0 0-1.1l-3.5-3.25a.75.75 0 0 0-1.06.04Zm-6.4 8a.75.75 0 0 0-1.06-.04l-3.5 3.25a.75.75 0 0 0 0 1.1l3.5 3.25a.75.75 0 1 0 1.02-1.1l-2.1-1.95h8.59a.75.75 0 0 0 0-1.5H4.66l2.1-1.95a.75.75 0 0 0 .04-1.06Z" clip-rule="evenodd" /></svg>
                        </div>
                        <div>
                            <p className="font-medium">Returned: Pride and Prejudice</p>
                            <p className="text-gray-500 text-[12px]">Member: Alice Brown • 1/5/2024</p>
                        </div>
                    </div>
                </div>

                <div className="rounded w-full p-3 bg-blue-50/40">
                    <div className="text-sm flex gap-3 items-center ">
                        <div className="text-blue-800 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-4">
                            <path fill-rule="evenodd" d="M13.2 2.24a.75.75 0 0 0 .04 1.06l2.1 1.95H6.75a.75.75 0 0 0 0 1.5h8.59l-2.1 1.95a.75.75 0 1 0 1.02 1.1l3.5-3.25a.75.75 0 0 0 0-1.1l-3.5-3.25a.75.75 0 0 0-1.06.04Zm-6.4 8a.75.75 0 0 0-1.06-.04l-3.5 3.25a.75.75 0 0 0 0 1.1l3.5 3.25a.75.75 0 1 0 1.02-1.1l-2.1-1.95h8.59a.75.75 0 0 0 0-1.5H4.66l2.1-1.95a.75.75 0 0 0 .04-1.06Z" clip-rule="evenodd" /></svg>
                        </div>
                        <div>
                            <p className="font-medium">Borrowed: The Catcher in the Rye</p>
                            <p className="text-gray-500 text-[12px]">Member: Charlie Wilson • 1/4/2024</p>
                    </div>
                </div>




                
            </div>
        </div>

    </div></div>
        
    )
}
export default Dashboard