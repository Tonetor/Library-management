import { Outlet } from 'react-router-dom';
import Navigation from './Navigation'; // Adjust the import path as needed

function Layout() {
  return (
    <div className="min-h-screen overflow-hidden flex bg-[#F9FAFB]">
      <Navigation />
      <main className="w-[80%] ml-[20%] mt-16 scrollbar overflow-y-auto h-[calc(100vh-64px)]  p-5">
       
        <Outlet /> {/* This is where the routed components will be rendered */}
    
      </main>
    </div>
  );
}

export default Layout;