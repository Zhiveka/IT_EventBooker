import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from '../pages/LoginPage';
import Dashboard from '../pages/Dashboard';
import MyBookings from '../pages/MyBookings';
import Navbar from '../components/Navbar'; 
import AdminPage from '../pages/AdminPage';

const AppRouter = () => {
  return (
    <BrowserRouter>
      {/* We wrap everything in a div just to be safe */}
      <div className="App">
        <Navbar /> 
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/admin" element ={<AdminPage/>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default AppRouter;