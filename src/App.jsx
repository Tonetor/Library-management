import Navigation from './components/Navigation';
import Login from './pages/login';
import Layout from './components/layout';
import Dashboard from './pages/dashboard';
import Books from './pages/books';
import Borrow from './pages/borrow';
import Members from './pages/members';
import Staff from './pages/staff';
import Report from './pages/report';
import Profile from './pages/profile';
import Geren from './pages/geren';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';



function App() {
  return (
    <Router>
      <Routes>
      
        <Route path="/" element={<Login />} />
        
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/books" element={<Books />} />
          <Route path="/borrow" element={<Borrow />} />
          <Route path="/members" element={<Members/>} />
          <Route path="/staff" element={<Staff/>} />
           <Route path="/report" element={<Report/>} />
           <Route path="/profile" element={<Profile/>} />
           <Route path="/geren" element={<Geren/>} />
           
        </Route>

      </Routes>
    </Router>
  );
}

export default App;