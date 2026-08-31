import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Courses from './pages/Courses';
import Gallery from './pages/Gallery';
import Contact from './pages/Contacts';
import Register from './pages/Register';
import TrackBookings from './pages/TrackBookings';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Navbar and Footer stay outside Routes so they appear on every page */}
      <Navbar />
      
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/register" element={<Register />} />
          <Route path="/track-bookings" element={<TrackBookings />} />
        </Routes>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;