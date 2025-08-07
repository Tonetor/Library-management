import { useState } from "react";
import {useUserStore} from "../store/userStore";
import { useNavigate } from "react-router-dom";
function Login() {
  const [formData, setFormData] = useState({
     email: "",
     password: "",
   });
   const userStore = useUserStore((state) => state);
  // // const [isLoading, setIsLoading] = useState(false);
   const navigate = useNavigate();

   const handleChange = (e) => {
     setFormData({
       ...formData,
       [e.target.name]: e.target.value,
     });
  };

   const handleSubmit = async (e) => {
     e.preventDefault();
     const user = await userStore.login({
       email: formData.email,
       password: formData.password,
     });
     // console.log("User:", user);
    if (user?.success) {
      navigate("/dashboard");
       
     }
     
    };

  return (
     <div className="min-h-screen flex items-center  justify-center sm:px-6 lg:px-8">
      <div className="max-w-md w-[100%] h-auto bg-white shadow-sm rounded shadow-black/10">

       <div className="flex justify-center mt-5 mb-4"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-book-open h-12 w-12 text-blue-600"><path d="M12 7v14"></path><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"></path>
       </svg>
       </div>
       {/* {JSON.stringify(userStore?.isAuthenticated)}
      

       {userStore?.user} */}

       <div className="flex justify-center mt-5 mb-4">
        <div className="flex text-center flex-col">
        <h1 className='font-bold text-[25px] mb-1.5'>Library Manager System</h1>
        <p className='text-gray-500 text-[15px]'>Sign in to your account to continue</p>
       </div>
       </div>
      
      {userStore?.error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
            {userStore?.error}
          </div>
        )}

        <form className='mb-10' onSubmit={handleSubmit}>
      
            <div className="mb-5">
              <label htmlFor="email" className="font-medium p-5">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                
                className="appearance-none rounded relative block w-[90%] mx-5 my-2 px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md  focus:border-black focus:z-10 sm:text-sm"
                placeholder="example@email.com"
                value={formData.email}
                onChange={handleChange}
                 />

       <div className="mt-5 mb-4">
              <label htmlFor="password" className="font-medium p-5">
                Password   
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                
                className="appearance-none rounded relative block w-[90%] mx-5 my-2 px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md  focus:border-black focus:z-10 sm:text-sm"
                placeholder="Enter your user Name"
                value={formData.password}
                onChange={handleChange}
                 />
            </div>
          </div>

            <div className='flex justify-center mt-7'>
            <button
              type="submit"
              disabled={userStore?.loading}
              className="group relative w-[90%] flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-black hover:bg-gray-800 cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {userStore?.loading ? "Signing in..." : "Sign in"}
             
            </button>
            </div>
        </form>
      </div>
    </div>
    
  )
}

export default Login