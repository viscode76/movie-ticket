
import Navbar from './components/Navbar';
import { Routes, Route, useLocation } from "react-router-dom"
import Home from './pages/Home';
import Movies from './pages/Movies';
import MoviesDetails from "./pages/MoviesDetails"
import SeatLayout from './pages/SeatLayout';
import MyBooking from './pages/MyBooking';
import Favorite from './pages/Favorite';
import Footer from './components/Footer';
import { Toaster } from "react-hot-toast"
import Layout from './pages/admin/Layout';
import Dashboard from './pages/admin/Dashboard';
import AddShows from './pages/admin/AddShows';
import ListShows from './pages/admin/ListShows';
import ListBookings from './pages/admin/ListBookings';

const App = () => {

  //check if the route starts with admin or not
  const isAdminRoute = useLocation().pathname.startsWith("/admin")
  return (
    <div>

      <Toaster />

      {/* ager admin nahi to normal navbar dikhaoo */}
      {/* if we are not in admin route then only show this navbar */}

      {
        !isAdminRoute && <Navbar />
      }

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/movies' element={<Movies />} />
        <Route path='/movies/:id' element={<MoviesDetails />} />
        <Route path='/movies/:id/:date' element={<SeatLayout />} />
        <Route path='/my-bookings' element={<MyBooking />} />
        <Route path='/favorite' element={<Favorite />} />

        {/* for the admin */}
        {/* by puting start after the route this layout is applied to all the admin route */}
        <Route path='/admin/*' element={<Layout />}>

          {/* it will open the default dashboard page */}
          <Route index element={<Dashboard />} />
          <Route path='add-shows' element={<AddShows />} />
          <Route path='list-shows' element={<ListShows />} />
          <Route path='list-bookings' element={<ListBookings />} />

        </Route>


      </Routes>

      {/* footer will not show in admin route */}
      {
        !isAdminRoute && <Footer />
      }
    </div>
  )
}

export default App